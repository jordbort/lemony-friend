const DEV = process.env.DEV
const BOT_USERNAME = process.env.BOT_USERNAME

const { joinedChatrooms, settings, lemonyFresh, mods, users } = require(`../data`)
const { logMessage, printMemory, pluralize, getContextEmote, getToUser } = require(`../utils`)

const rollFunNumber = require(`./funNumber`)
const printLemon = require(`../graphics/printLemon`)

const { updateEventSubs, apiGetEventSubs } = require(`./twitch`)
const { drawColumnTitles, renderLineHUD, setChannelOnline } = require(`../graphics/hud`)
const { initWebSocket, closeWebSocket, checkWebSockets, getWebSocket } = require(`../events/webSockets`)
const { apiCreateConduit, apiGetConduits, apiUpdateConduit, apiDeleteConduit, apiGetConduitShards } = require(`../events/conduits`)

module.exports = {
    createConduit(props) {
        const { bot, chatroom, args } = props
        const num = !args.length || isNaN(args[0]) ? null : args[0]
        if (num === null) {
            bot.say(chatroom, `shardCount needed`)
            return
        }
        apiCreateConduit(num)
    },
    async getConduit(props) {
        const { bot, chatroom } = props
        if (!settings.conduitId) {
            bot.say(chatroom, `No conduit ID`)
            return
        }
        const data = await apiGetConduits()
        if (data) bot.say(chatroom, `${pluralize(data[0].shard_count, `shard`, `shards`)}`)
    },
    updateConduitShardCount(props) {
        const { bot, chatroom, args } = props
        if (!settings.conduitId) {
            bot.say(chatroom, `No conduit ID`)
            return
        }
        const num = !args.length || isNaN(args[0]) ? null : args[0]
        if (num === null) {
            bot.say(chatroom, `Number needed`)
            return
        }
        apiUpdateConduit(settings.conduitId, num)
    },
    deleteConduit(props) {
        const { bot, chatroom } = props
        if (!settings.conduitId) {
            bot.say(chatroom, `No conduit ID`)
            return
        }
        apiDeleteConduit(settings.conduitId)
    },
    async getConduitShards(props) {
        const { bot, chatroom } = props
        if (!settings.conduitId) {
            bot.say(chatroom, `No conduit ID`)
            return
        }
        const data = await apiGetConduitShards(settings.conduitId)
        checkWebSockets(data)
    },
    logJoinedChatrooms() { if (settings.debug) console.log(joinedChatrooms.length, joinedChatrooms) },
    async getEventSubs(props) {
        const { bot, args, chatroom } = props
        const reply = []
        if (!args.length) {
            for (const channel of joinedChatrooms.map(chatroom => chatroom.substring(1))) {
                if (channel in lemonyFresh) {
                    const twitchData = await apiGetEventSubs(lemonyFresh[channel].id)
                    const enabled = twitchData.data.filter(el => el.status === `enabled`).map(el => el.type)
                    const disabled = twitchData.data.filter(el => el.status !== `enabled`).map(el => el.type)
                    if (settings.debug) {
                        console.log(`${channel} ENABLED:`, enabled)
                        console.log(`${channel} DISABLED:`, disabled)
                    }
                    reply.push(`${channel}:${enabled.length ? ` ${enabled.length} enabled` : ``}${disabled.length ? ` ${disabled.length} disabled` : ``}${!enabled.length && !disabled.length ? ` No EventSubs` : ``}`)
                }
            }
        } else {
            for (const arg of args) {
                if (arg in lemonyFresh) {
                    const twitchData = await apiGetEventSubs(lemonyFresh[arg].id)
                    const enabled = twitchData.data.filter(el => el.status === `enabled`).map(el => el.type)
                    const disabled = twitchData.data.filter(el => el.status !== `enabled`).map(el => el.type)
                    if (settings.debug) {
                        console.log(`${arg} ENABLED:`, enabled)
                        console.log(`${arg} DISABLED:`, disabled)
                    }
                    reply.push(`${arg}:${enabled.length ? ` ${enabled.length} enabled` : ``}${disabled.length ? ` ${disabled.length} disabled` : ``}${!enabled.length && !disabled.length ? ` No EventSubs` : ``}`)
                }
            }
        }
        if (!reply.length) { return }
        bot.say(chatroom, reply.join(`, `))
    },
    connectWebSocket(props) {
        const { bot, args, channel } = props
        if (args.length) {
            if (args[0] === `all`) {
                bot.channels.forEach(chatroom => initWebSocket(bot, chatroom.substring(1)))
            } else {
                for (const arg of args) {
                    const streamer = getToUser(arg)
                    if (streamer in lemonyFresh) { initWebSocket(bot, streamer) }
                }
            }
        } else initWebSocket(bot, channel)
    },
    disconnectWebSocket(props) {
        const { bot, args, channel } = props
        if (args.length) {
            if (args[0] === `all`) {
                bot.channels.forEach(chatroom => closeWebSocket(chatroom.substring(1), true))
            } else {
                for (const arg of args) {
                    const streamer = getToUser(arg)
                    if (streamer in lemonyFresh) { closeWebSocket(streamer, true) }
                }
            }
        } else closeWebSocket(channel, true)
    },
    refreshEventSubs(props) {
        const { bot, args, channel } = props
        if (args.length) {
            if (args[0] === `all`) {
                bot.channels.forEach(chatroom => updateEventSubs(chatroom.substring(1)))
            } else {
                for (const arg of args) {
                    const streamer = getToUser(arg)
                    if (streamer in lemonyFresh) { updateEventSubs(streamer) }
                }
            }
        } else updateEventSubs(channel)
    },
    async shutdown(props) {
        const { bot, chatroom, channel } = props
        await printMemory(bot.channels)

        const byeEmote = getContextEmote(`bye`, channel)
        bot.say(chatroom, `Bye for now! ${byeEmote}`)

        await logMessage([`> Done`])
        process.exit(0)
    },
    async writeMemoryFile(props) { await printMemory(props.bot.channels) },
    kms(props) {
        const message = `Error${props.args.length
            ? ` with value${props.args.length === 1
                ? ``
                : `s`} '${props.args.join(`', '`)}'`
            : ``}`
        throw Error(message)
    },
    logChannelInfo(props) { if (settings.debug) props.toUser in lemonyFresh ? console.log(lemonyFresh[props.toUser]) : console.log(lemonyFresh[props.channel]) },
    logUserInfo(props) { if (settings.debug) props.toUser in users ? console.log(users[props.toUser]) : console.log(users[props.username]) },
    logModInfo(props) { if (settings.debug) props.toUser in mods ? console.log(mods[props.toUser]) : console.log(mods[props.username]) },
    logChannelViewers(props) { if (settings.debug) props.toUser in lemonyFresh ? console.log(lemonyFresh[props.toUser].viewers) : console.log(lemonyFresh[channel].props.viewers) },
    logTags(props) { if (settings.debug) console.log(props.tags) },
    logSettings() { if (settings.debug) console.log(settings) },
    logUsersInChannel(props) {
        const { bot, chatroom, args, channel } = props
        if (/^in$/i.test(args[0]) && args[1]) {
            const arr = args[1] in lemonyFresh
                ? Object.keys(users).filter(username => args[1] in users[username].channels)
                : Object.keys(users).filter(username => !Object.keys(users[username].channels).length)
            if (settings.debug) console.log(arr.length, arr)

            const hypeEmote = getContextEmote(`hype`, channel)
            const positiveEmote = getContextEmote(`positive`, channel)
            const neutralEmote = getContextEmote(`neutral`, channel)
            const negativeEmote = getContextEmote(`negative`, channel)
            const upsetEmote = getContextEmote(`upset`, channel)

            const percentage = Math.round(arr.length / Object.keys(users).length * 10000) / 100
            if (args[1] in lemonyFresh) {
                const reply = `There ${arr.length === 1 ? `is` : `are`} ${pluralize(arr.length, `user`, `users`)} who ${arr.length === 1 ? `has` : `have`} chatted in ${args[1]}'s channel. That's ${percentage}% of them! ${percentage < 50 ? percentage < 25 ? neutralEmote : positiveEmote : hypeEmote}`
                bot.say(chatroom, reply)
            } else if (/^none$/i.test(args[1])) {
                const reply = `There ${arr.length === 1 ? `is` : `are`} ${pluralize(arr.length, `user`, `users`)} who ${arr.length === 1 ? `hasn't` : `haven't`} chatted in any channel. That's ${percentage}% of them! ${percentage < 50 ? percentage < 25 ? neutralEmote : negativeEmote : upsetEmote}`
                bot.say(chatroom, reply)
            }
        }
    },
    yellAcrossChannels(props) { props.bot.channels.forEach(chatroom => props.bot.say(chatroom, `${props.message.substring(11)}`)) },
    streamFriendlyOn(props) {
        const { bot, chatroom } = props
        settings.hideNonDevChannel = true
        settings.highlightBotMessage = false
        settings.logTime = false
        settings.debug = false
        bot.say(chatroom, `/me Settings hideNonDevChannel: ${settings.hideNonDevChannel}, highlightBotMessage: ${settings.highlightBotMessage}, logTime: ${settings.logTime}, debug: ${settings.debug}`)
    },
    streamFriendlyOff(props) {
        const { bot, chatroom } = props
        settings.hideNonDevChannel = false
        settings.highlightBotMessage = true
        settings.logTime = true
        settings.debug = true
        bot.say(chatroom, `/me Settings hideNonDevChannel: ${settings.hideNonDevChannel}, highlightBotMessage: ${settings.highlightBotMessage}, logTime: ${settings.logTime}, debug: ${settings.debug}`)
    },
    testFunNumber(props) { if (!isNaN(props.args[0])) rollFunNumber(props, Number(props.args[0])) },
    checkPoints(props) {
        const { bot, chatroom, channel } = props
        logMessage([`> checkPoints(chatroom: ${chatroom})`])

        users[BOT_USERNAME].channels?.[channel].points || users[BOT_USERNAME].channels?.[channel].points === 0
            ? bot.say(chatroom, `I have ${pluralize(users[BOT_USERNAME].channels[channel].points, `point`, `points`)}!`)
            : bot.say(chatroom, `I don't know how many points I have!`)
    },
    collectUserData() {
        const floatTwo = (num) => Math.round(num * 100) / 100

        const totalUsers = Object.keys(users).length
        const usersNicknames = Object.keys(users).map(user => users[user].nickname)
        const usersLemons = Object.keys(users).map(user => users[user].lemons)
        const usersHangmanWins = Object.keys(users).map(user => users[user].hangmanWins)
        const usersChannels = Object.keys(users).filter(user => ![BOT_USERNAME, DEV].includes(user)).map(user => Object.keys(users[user].channels).length)

        const usersWithNicknames = usersNicknames.filter(el => el).length
        const percentUsersWithNicknames = floatTwo(usersWithNicknames / totalUsers * 100)
        if (settings.debug) console.log(`${percentUsersWithNicknames}% of users have nicknames (${usersWithNicknames} out of ${totalUsers})`)

        const totalUsersLemons = usersLemons.reduce((acc, curr) => acc + curr, 0)
        const averageUsersLemons = floatTwo(totalUsersLemons / totalUsers)
        if (settings.debug) console.log(`The average user has ${averageUsersLemons} lemons - ${totalUsersLemons} total`)

        const usersWithLemons = usersLemons.filter(el => el)
        const averageLemonsOfUsersWithLemons = floatTwo(usersWithLemons.reduce((acc, curr) => acc + curr, 0) / usersWithLemons.length)
        if (settings.debug) console.log(`${floatTwo(usersWithLemons.length / totalUsers * 100)}% of users have 1+ lemons (${usersWithLemons.length}) - the average user with lemons has ${averageLemonsOfUsersWithLemons}`, totalUsersLemons === usersWithLemons.reduce((acc, curr) => acc + curr, 0))

        const totalUsersHangmanWins = usersHangmanWins.reduce((acc, curr) => acc + curr, 0)
        const averageUsersHangmanWins = floatTwo(totalUsersHangmanWins / usersHangmanWins.length)
        if (settings.debug) console.log(`The average user has ${averageUsersHangmanWins} Hangman wins - ${totalUsersHangmanWins} total`)

        const usersWithHangmanWins = usersHangmanWins.filter(el => el)
        const averageHangmanWinsOfUsersWithHangmanWins = floatTwo(usersWithHangmanWins.filter(el => el).reduce((acc, curr) => acc + curr, 0) / usersWithHangmanWins.length)
        if (settings.debug) console.log(`${floatTwo(usersWithHangmanWins.length / totalUsers * 100)}% of users have 1+ Hangman wins (${usersWithHangmanWins.length}) - the average user with Hangman wins has ${averageHangmanWinsOfUsersWithHangmanWins}`, totalUsersHangmanWins === usersWithHangmanWins.reduce((acc, curr) => acc + curr, 0))

        const usersWithChannels = usersChannels.filter(el => el)
        const usersWithNoChannels = usersChannels.filter(el => el === 0)
        const averageChannelsOfUsersWithChannels = floatTwo(usersWithChannels.filter(el => el).reduce((acc, curr) => acc + curr, 0) / usersWithChannels.length)
        if (settings.debug) {
            console.log(`${floatTwo(usersWithNoChannels.length / (totalUsers - 2) * 100)}% of users are in zero channels (${usersWithNoChannels.length}) - ${floatTwo(usersWithChannels.length / (totalUsers - 2) * 100)}% of users are in 1+ channel (${usersWithChannels.length})`)
            console.log(`The average user with channels is in ${averageChannelsOfUsersWithChannels} channels`)
        }
    },
    countEmptyUsers(props) {
        const { bot, chatroom, channel } = props
        const emptyUsers = Object.keys(users).filter(user => !users[user].nickname && !users[user].lemons && !users[user].hangmanWins && !Object.keys(users[user].channels).length)
        const emote = emptyUsers.length ? getContextEmote(`negative`, channel) : getContextEmote(`positive`, channel)
        const reply = `There ${emptyUsers.length === 1 ? `is` : `are`} ${pluralize(emptyUsers.length, `empty user`, `empty users`)}! ${emote}`
        if (emptyUsers.length) { logMessage([`Empty users: ${emptyUsers.join(`, `)}`]) }
        bot.say(chatroom, reply)
    },
    deleteEmptyUsers(props) {
        const { bot, chatroom, channel } = props
        const emptyUsers = Object.keys(users).filter(user => !users[user].nickname && !users[user].lemons && !users[user].hangmanWins && !Object.keys(users[user].channels).length)
        emptyUsers.forEach(username => delete users[username])

        const neutralEmote = getContextEmote(`neutral`, channel)
        const reply = `Deleted ${pluralize(emptyUsers.length, `empty user`, `empty users`)}! ${neutralEmote}`
        bot.say(chatroom, reply)
    },
    setOnline(props) { if (props.toUser in lemonyFresh) setChannelOnline(props.toUser, true) },
    setOffline(props) { if (props.toUser in lemonyFresh) setChannelOnline(props.toUser, false) },
    redrawHUD() {
        process.stdout.write(`\x1b[2J`)
        process.stdout.write(`\x1b[H`)
        printLemon()
        process.stdout.write(`\n`)
        drawColumnTitles()
        for (let i = 0; i < joinedChatrooms.length; i++) { process.stdout.write(`\n`) }
        joinedChatrooms.forEach(chatroom => renderLineHUD(chatroom, getWebSocket(chatroom.substring(1))))
    }
}
