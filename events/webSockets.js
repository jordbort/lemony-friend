const WebSocket = require(`ws`)

const { logMessage } = require(`../utils`)
const { joinedChatrooms, settings } = require(`../data`)

const { assignToConduit } = require(`./conduits`)
const { renderLineHUD } = require(`../graphics/hud`)
const { updateEventSubs } = require(`../commands/twitch`)
const { handleNotification } = require(`./notifications`)

const webSockets = {}

function initWebSocket(bot, channel) {
    if (!(channel in webSockets)) {
        webSockets[channel] = {
            sessionId: ``,
            arr: [],
            timer: null,
            timedOut: false,
            reportClosure: false
        }
    }
    if (!webSockets[channel].sessionId) {
        openWebSocket(bot, channel)
    }
}

function openWebSocket(bot, channel, path = `wss://eventsub.wss.twitch.tv/ws`) {
    webSockets[channel].arr.push(new WebSocket(path))
    const ws = webSockets[channel].arr[webSockets[channel].arr.length - 1]

    ws.onopen = function () { if (settings.reportWebSocketActivity) logMessage([`> WebSocket connection established for '${channel}'`]) }
    ws.onmessage = function (event) { handleMessage(bot, channel, event) }
    ws.onclose = function (event) { handleClose(bot, channel, event) }
    ws.onerror = function (error) { if (settings.reportWebSocketActivity) logMessage([`> WebSocket error for '${channel}':`, error.message || `(no message)`]) }
}

function getWebSocket(channel) {
    return channel in webSockets
        ? webSockets[channel].arr.length === 1
            ? webSockets[channel].arr[0]._closeFrameSent || webSockets[channel].arr[0]._closeFrameReceived
                ? `closed`
                : `connected`
            : `reconnecting`
        : `none`
}

function handleMessage(bot, channel, event) {
    keepAlive(channel)
    const message = JSON.parse(event.data)
    switch (message.metadata.message_type) {
        case `session_welcome`:
            handleWelcome(channel, message)
            break
        case `session_keepalive`:
            break
        case `notification`:
            handleNotification(bot, message.payload)
            break
        case `session_reconnect`:
            handleReconnect(bot, channel, message)
            break
        case `revocation`:
            handleRevocation(channel, message)
            break
        default:
            logMessage([`* '${channel}' ${message.metadata.message_type} is not a recognized message type`])
            console.log(message)
    }
}

function handleClose(bot, channel, event) {
    const ws = webSockets[channel]
    ws.arr.shift()

    // Reopen unless closed on purpose (unless keepAlive timed out)
    const { code, reason, wasClean } = event
    renderLineHUD(`#${channel}`, ws.arr.length ? getWebSocket(channel) : ws.timedOut ? `timeout` : wasClean ? `closed` : `died`)

    if (settings.reportWebSocketActivity || ws.reportClosure) {
        logMessage([`> WebSocket connection for '${channel}' ${wasClean ? `closed` : `died unexpectedly`} with code ${code}${reason ? `: '${reason}'` : ``}`])
        if (ws.reportClosure) ws.reportClosure = false
    }

    if (ws.timedOut) {
        ws.timedOut = false
        openWebSocket(bot, channel)
    } else if (code !== 1000) {
        openWebSocket(bot, channel)
    }
}

function handleWelcome(channel, event) {
    renderLineHUD(`#${channel}`, `connected`)
    const { id, status } = event.payload.session
    logMessage([`* WELCOME '${channel}' status: ${status}`])

    const ws = webSockets[channel]
    if (ws.sessionId === id) {
        ws.arr[0].close()
    } else {
        ws.sessionId = id
        assignToConduit(`#${channel}`, id)
        updateEventSubs(channel, ws.sessionId)
    }
}

function handleReconnect(bot, channel, event) {
    renderLineHUD(`#${channel}`, `reconnecting`)
    const { status, reconnect_url } = event.payload.session
    logMessage([`* RECONNECT '${channel}' status: ${status}`])
    openWebSocket(bot, channel, reconnect_url)
}

function handleRevocation(channel, event) {
    renderLineHUD(`#${channel}`, `revoked`)
    logMessage([`* REVOKED '${channel}' status: ${event.payload.session.status}`])
    updateEventSubs(channel, webSockets[channel].sessionId)
}

function keepAlive(channel) {
    const ws = webSockets[channel]
    clearTimeout(ws.timer)
    ws.timer = setTimeout(() => {
        logMessage([`* KEEPALIVE message not received for ${channel}, breaking connection...`])
        ws.timedOut = true
        closeWebSocket(channel)
    }, 35000)
}

function closeWebSocket(channel, onPurpose = false) {
    const ws = webSockets[channel]
    clearTimeout(ws.timer)
    ws.sessionId = ``
    if (onPurpose) ws.reportClosure = true
    ws.arr.length
        ? ws.arr[ws.arr.length - 1].close()
        : logMessage([`Warning: No WebSocket to close for '${channel}'`])
}

module.exports = {
    initWebSocket, // is in: handlers.js, dev.js
    closeWebSocket, // is in: handlers.js, dev.js
    getWebSocket, // is in: handlers.js, dev.js
    removeWebSocket(channel) { // is in: handlers.js
        if (channel in webSockets) delete webSockets[channel]
    },
    checkWebSockets(arrShards) { // is in: dev.js
        const channels = joinedChatrooms.map(str => str.substring(1))
        arrShards.forEach(shard => {
            const shardId = Number(shard.id)
            const channel = channels[shardId]
            const ws = webSockets[channel]
            const sessionId = shard.transport.session_id
            channel in webSockets
                ? console.log(
                    shardId,
                    channel,
                    ws.timer?._destroyed ? `INACTIVE` : ws.timer?._destroyed === undefined ? `NONE` : `ACTIVE`,
                    ws.arr.length,
                    ws.arr.map(ws => ws?._closeFrameSent || ws?._closeFrameReceived ? `CLOSED` : `OPEN`),
                    ws.sessionId,
                    ws.sessionId === sessionId || sessionId || `(NO SESSION ID)`
                )
                : channel
                    ? console.log(shardId, `Error: '${channel}' not in webSockets{} - sessionId: ${sessionId || `(none)`}`)
                    : console.log(shardId, `Unassigned shard${sessionId ? ` - sessionId: ${sessionId}` : ``}`)
        })
    },
    sayWebSocketSessionId(props) { // funNumber 30
        const { bot, chatroom, channel } = props
        logMessage([`> sayWebSocketSessionId(channel: '${channel}')`])

        const sessionId = channel in webSockets
            ? webSockets[channel].sessionId
            : ``

        if (sessionId) {
            bot.say(chatroom, sessionId)
        }
    }
}
