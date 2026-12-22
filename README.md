# @lemony_friend 🍋️

Lemony Friend is a Twitch chatbot built for the Lemony Fresh streamers and their community.

## Boring commands 🍋️
- `!docs` - Use this command to get a link to this README.
- `!access` - Use this command to get the link to Lemony Friend's authorization page. After following the prompts, the user should land on a page with a code to copy/paste into chat with the `!authorize` command. Giving access allows Lemony Friend to perform Twitch-related actions on behalf of the user, such as giving shoutouts, starting polls in chat, making announcements, etc.
- `!authorize` - This command can only be used by a streamer or moderator. It should be followed by the code created following the authorization prompts. If it is done successfully, an access token and refresh token are generated for the streamer.
- `!token` - This command can be used to refresh the bot's app access token manually. The main time this needs to be done is when the bot isn't able to access the Twitch API, such as when looking up a user's info. This shouldn't be necessary to use, as lemony_friend will attempt to refresh its token once manually if it fails the first time.

## Commands for lemony_friend info 🍋️
- `!time` - This command can be used to get the current time, optionally in a provided time zone and locale. For example, you can use `!time Australia/Sydney` to get the time in Sydney, and `!time Asia/Seoul ko-KR` to get the current time in Seoul in the Korean date and time format. By default, this command falls back on whichever time zone and locale are specified in Lemony Friend's settings.
- `!color` (or `!colour`) - Use this command to get a user's chat message color.
- `!lastmsg` - This command can be used to get a user's last message in the current channel, or use `!lastmsg <user>` to specify a different user. You can also specify a channel, as in `!lastmsg <user> <channel>`. If the specified user hasn't spoken in the specified channel, it falls back on the current channel. If the specified user isn't known to lemony_friend, it falls back on the user of the command.
- `!msgcount` - This command can be used to get a count of all messages sent by a user across all Lemony Fresh channels. Use `!msgcount <user>` to specify another user.
- `!friend` (or `!friends`) - This command can be used to get a count of all users lemony_friend knows (including itself).
- `!lurk` (or `!away` or `!brb`) - This command marks the user as "away" in the current channel. Use `!lurk <message...>` to set a custom away message. Using `!lurk` (rather than `!away` or `!brb`) does not prompt a reply from lemony_friend, opting for a quieter exit. If a user is mentioned in chat by username or nickname while they are marked as away, lemony_friend will mention that the user is away, along with an optional away message. Upon posting in chat again, lemony_friend marks the user as unaway. (Note: There is a 60-second grace period after being marked as away where the user can send messages or be mentioned before lemony_friend will respond. This is to minimize unwanted messages and smooth the transition away.)
- `!online` (or `!onl`) - This command reports the time that the bot was booted up, as well as what updates have been made since the last reset.

## Mod/VIP commands 🍋️
- `!so` - This command gives a shoutout to another user by looking them up using the [Twitch API](https://dev.twitch.tv/docs/api/). If the streamer or mod using the command has given lemony_friend access to their account with `!access`, it will also attempt to give the Twitch-powered slash command `/shoutout` to the user as well. The latter has a cooldown built into Twitch, so it will not post successfully if too many are done in succession.
- `!raid` - It can be used to post one or both versions of the channel's raid message - one with sub emotes, and one without. This can be updated through the CLI (see below).
- `!announce` - This command can only be used by the streamer or a moderator. It is used to make an announcement the channel. It will be made in the name of the streamer, unless a mod gives `!access` to Lemony Friend. The announcement will be in the primary color of the channel, unless `!announceblue`, `!announcegreen`, `!announceorange`, or `!announcepurple` are used.
- `!setgame` - This command can only be used by the streamer or a moderator. It is used to change the current stream game. The game title must be typed exactly (not case sensitive) for it to be found. Alternately, a Twitch game ID can be used instead of the name, although knowing the correct game ID can be difficult.
- `!settitle` - This command can only be used by the streamer or a moderator. It is used to change the current stream title.
- `!poll` - This command can only be used by the streamer or a moderator. It is used to create a poll for the channel. The syntax for this command is `!poll <seconds> / Title of the poll / Choice 1 / Choice 2` and so on. Spaces before/after the slashes are not required, but the slashes themselves are. "Seconds" is a number between 15 and 1800 (thirty minutes). There must be at least two (or at most, five) choices.
- `!stoppoll` - This command can only be used by the streamer or a moderator. It is used to finish the current poll before the timer runs out, and show the results.
- `!cancelpoll` - This command can only be used by the streamer or a moderator. It is used to get rid of the current poll.
- `!banuser` or `!banusers` - This command can only be used by the streamer or a moderator. It is used to ban one more users (separated by spaces) from the channel.

## Fun commands 🍋️
- `!chant` - Use this command to have lemony_friend chant a phrase in all caps in chat.
- `!cursive` - Use this command with a message to have lemony_friend repeat it in cursive text.
- `!tiny` (or `!small`) - Use this command with a message to have lemony_friend repeat it in superscript text.
- `!bold` (or `!big` or `!huge`) - Use this command with a message to have lemony_friend repeat it in bold text.
- `!yell` - Use this command with a message to send that message across all channels where someone has chatted in the past hour.
- `!define` (or `!definition` or `!meaning`) - This command can be used followed by a word to look up its definition using an API from [API Ninjas](https://api-ninjas.com/).
- `!ud` - This command can be used followed by a word or phrase to look up its definition using the [Unofficial Urban Dictionary API]([https://api-ninjas.com](https://unofficialurbandictionaryapi.com)/).
- `!lemon` (or `!lemons`) - This command can be used to check how many lemons the sender (or another user) has.
- `!lemonboard` (or `!lemonrank`) - This command can be used to check who the top three users are that have the most lemons.
- `![use]lemon[append?]` - This command is a wildcard that can be used. [Use] can be any verb (or verb phrase), and [append?] could be an optional suffix, if "lemon" is meant to be a descriptor, or possibly to pluralize "lemon" to all "lemons". You can also optionally @ a user by their username or known nickname.
- `!lemonify` - This command can be used to transform another user's message into lemons.
- `!countdown` (or `!timer`) - This command can be used to start a countdown timer, or check the remaining duration of the countdown timer already running. You can pass in a number (in seconds) to start a new countdown timer. For example, using `!countdown 300` would start a countdown timer that lasts for five minutes.
- `!insult` - Use this command to generate a random, Mad Libs-style "insult" directed at yourself or another user. You can add your own verbs, nouns, and adjectives to its word bank by using the respective commands.
- `!verbs` (or `!verb` or `!v`) - Use this command to add to the list of verbs Lemony Friend knows.
- `!nouns` (or `!noun` or `!n`) - Use this command to add to the list of nouns Lemony Friend knows.
- `!adjectives` (or `!adjective` or `!adj` or `!a`) - Use this command to add to the list of adjectives Lemony Friend knows.
- `!lemoncommands` (or `!lemcmds`) - This command lists all existing lemon commands. You can optionally add `alphabetical`, `alpha`, or just `a` to list them in alphabetical order.
- `!greet` - This command can be used to greet one or more users. Use `!greet <user>` to greet another user, `!greet <user1> <user2>...` to greet multiple users, or `!greet all` to greet all known users in the current channel who have chatted in the past hour, other than the user of the command.
- `!goodbye` (or `!bye` or `!gn` or `!goodnight`) - This command can be used to say good night to a user leaving chat.
- `!dadjoke` - This command gets a random joke from a [Dad Joke API](https://icanhazdadjoke.com/api).
- `!pokemon` (or `!pkmn`) - This command can be used with the name of a Pokémon to get useful information about it from a [Pokémon API](https://pokeapi.co/).
- `!ability` - This command can be used to get the description of a Pokémon ability from a [Pokémon API](https://pokeapi.co/).
- `!ability` - This command can be used to get the description of a Pokémon move from a [Pokémon API](https://pokeapi.co/).
- `!convert` - This command can be used to convert measurements of temperature, length, weight, and volume from one unit to another. The syntax is `!convert <number> <fromUnit> <toUnit>`. Approximate values are used for imperial versus metric units, so there may be some small inconsistencies. For weight units, there is a distinction between a metric ton, US (short) ton, and UK (long) ton. For volume units, imperial cup measurements are used except when converting to metric, in which case the legal US cup is used. The US fluid ounce is also used, rather than the imperial fluid ounce measurement.

## Count 🍋️
Each channel lemony_friend is in has a generic, unnamed counter, set to zero by default. It has a wide range of use cases, depending on what you'd like to keep count of. Here is a list of commands you can use:
- `!count` - Check the counter's current value.
- `!count +` (or `!count 1`) - Increment the counter's value by 1.
- `!count -` (or `!count -1`) - Decrement the counter's value by 1.
- `!count <number>` - Increment or decrement the counter's value by some number.
- `!count set <number>` - Set the counter's value directly.
- `!count name <...>` - Set the name of the counter to something other than its generic name.
- `!count reset` to set the counter back to zero, and remove its custom name.

## List 🍋️
Each channel lemony_friend is in has a generic, unnamed list, empty by default. Items in the list are stored in a numbered order, but can also be used for unordered items as well. Mods, VIPs, and the channel owner are able to update and re-order the list's contents. Using `!list` can be substituted with the name of the list (still with the exclamation point) and used as a command. Here is a list of commands you can use:
- `!list` - Check the stream's list.
- `!list help` - Return all methods available to the user (mods, VIPs, and channel owners have more options).
- `!list <number>` - Recall a specific item from the list by its number.
- `!list <number1> to <number2>` or `!list <number1>-<number2>` - Recall a range of items from the list. Both numbers must exist within the list.
- `!list random` - Recall an item from the list at random.
- `!list search <query>` or `!list find <query>` - Look for items in the list. The query is not case-sensitive, but will find all occurrences of the query, so longer is better.
- `!list add <...>` - Add an item to the list. Only available to mods, VIPs, and the channel owner.
- `!list edit <number> <...>` - Update the contents of a specific number in the list. Only available to mods, VIPs, and the channel owner.
- `!list delete <number>` - Delete a specific item from the list, shifting the items after it back by one. Only available to mods, VIPs, and the channel owner.
- `!list swap <number1> <number2>` (or - `!list switch <number1> <number2>`) - Have two items trade positions in the list, where `<number1>` and `<number2>` are the current positions of the items to swap. Only available to mods, VIPs, and the channel owner.
- `!list move <number1> <number2>` - Move one item into a new position in the list, where `<number1>` is its current position, and `<number2>` is the new position you'd like it to be in. All items in between those positions will shift their positions accordingly. Only available to mods, VIPs, and the channel owner.
- `!list name <...>` - Give the list's name a descriptive title other than its generic one, or with no name to return the list's name back to its default. Only available to mods, VIPs, and the channel owner. Giving the list a name allows it to be used as an alternative command for `!list`. In case the list name is multiple words long, the alternative command does not use spaces.
- `!list clear` - Delete all the contents of the list (keeps the list's name). Only available to mods, VIPs, and the channel owner.
- `!list reset` - Delete all the contents of the list, and clear the list's name. Only available to mods, VIPs, and the channel owner.

## Games 🍋️
There are a few games that lemony_friend can play in chat, ranging from simple to more complex.

### Rock, Paper, Scissors
- `!rps` - Use this command to challenge lemony_friend to a game of Rock, Paper, Scissors. Your move will be selected at random.
- `!rps rock` or `!rps paper` or `!rps scissors` - Specify your move.

### Hangman
- `!hangman` - This command initiates a game of Hangman and chooses a random word first by using the [Rando API](https://random-word-api.vercel.app/), using [API Ninjas](https://api-ninjas.com/) as a fallback.
- `!play` - Use this command to join an active game of Hangman, even after it has started.
- `!hangman skip` - Skip the current player's turn. Only available to mods and the channel owner.
- `!hangman end` - Stop the game and reveal the answer. Only available to mods and the channel owner.

### Blackjack
- `!blackjack <lemons>` or `!bj <lemons>` - This command starts or joins a game of Blackjack, optionally with a gamble of lemons from the player's stash. Before the game starts, you can raise your bet to a higher amount by using the command again.
- `!blackjack end` or `!bj end` - Stop the game, discard all cards, and return all lemons to the gamblers. Only available to mods and the channel owner.

## Lemon Commands 🍋️
Lemon commands are custom commands that can be made on the fly by anyone, which follow a simple call-and-response pattern.
- `!lemoncommand` (or `!lemcmd`) - This command is used to create custom commands. Use `!lemcmd <commandname> <response...>` to create/edit a command name and reply. You can also use `!lemcmd delete <commandname>` to delete a command, `!lemcmd rename <oldname> <newname>` to change the name of an existing command, and `!lemcmd check <commandname>` to view the contents of a command.

### Lemon Command Variables
There are also variables you can use in commands that will be replaced with arguments:
- `{message}` or `{msg}` is everything typed after the command.
- `{user}` is the display name of the user of the command.
- `{usernn}` is the nickname of the user of the command (falling back on display name if there's no nickname defined).
- `{touser}` is the display name of a specified user (falling back on whatever was input, if that user isn't known, or the user of the command if no input).
- `{tousernn}` is the nickname of a specified user (works like `{touser}`).
- `{streamer}` is the name of whose chatroom the command is used in.
- `{streamernn}` is the nickname of whose chatroom the command is used in (falling back on display name if there's no nickname defined).
- `{viewer}` will choose a random viewer in chat (who is not an ignored bot), even if they haven't spoken yet.
- `{viewernn}` is the nickname of a random viewer, falling back on display name if there's no nickname defined (works like `{viewer}`).
- `{viewer1}` `{viewer2}` `{viewer3}` can be used to choose up to three different random viewers (who are not ignored bots).
- `{viewer1nn}`, `{viewer2nn}`, and `{viewer3nn}` work like `{viewer1}`, `{viewer2}`, and `{viewer3}`, except with nicknames.
- `{number#}` will choose a random number between 1 and `#`, where `#` is an integer supplied by the user. Supplying a 0 or negative number will choose a number between that number and zero. You may also do math using `+` `-` `*` `/` to adjust the number. For example, `{number -9 - 1}` will yield numbers -1 through -9, and `{number 9 * 10}` will yield multiples of 10 from 10 to 90. Spaces are optional between numbers.
- `{random "one" "two" "et cetera"}` can be used to provide a list of words/phrases for lemony_friend to choose from at random. Separate entries are enclosed with double quotes. "Straight" quotes, “curly” quotes, „inverted“ quotes, «guillemets» and 「brackets」 are supported.
- `{noun}` and `{n}` will be replaced with a noun from the insult word bank.
- `{a noun}` and `{a n}` will be replaced with a noun from the insult word bank, preceded by the appropriate article (a/an).
- `{plnoun}` and `{pln}` will be replaced with a noun made plural from the insult word bank.
- `{verb}` and `{v}` will be replaced with a verb from the insult word bank. You can optionally use a hypen to change the ending of the verb. For example, `{verb-ing}` will add an -ing ending, and `{verb-ed}` will add an -ed ending (will not double a final "e").
- `{adjective}` or `{adj}` will be replaced with an adjective from the insult word bank.
- `{1}` through `{9}` take whatever arguments are supplied, in order, falling back on an empty string if not used.
- The 9 types of context emotes can also be used: `{lemon}` (or `{lem}`), `{neutral}` (or `{neu}`), `{positive}` (or `{pos}`), `{negative}` (or `{neg}`), `{hype}` (or `{h}`), `{upset}` (or `{up}`), `{greeting}` (or `{greet}`), `{bye}` (or `{b}`), and `{dumb}` (or `{dum}`)

Example: Using `!lemcmd !diceroll {user} rolled a {number6}!` would create a command called `!diceroll` that simulates the user of the command rolling a six-sided die.

## Command Lemon Interface 🍋️
If lemony_friend is present in your Twitch channel, or you are a moderator of a channel where lemony_friend is present, you are able to use the command `cli` to adjust lemony_friend's settings and data.

### `cli channel`
Use `cli channel` or `cli c` to access settings for the current channel (if you are the channel owner or a moderator of that channel), or your own channel. The current channel has priority, so if you are a moderator of the current channel, but would like to adjust settings for your own channel, you'll have to use this command either in your own channel, or where you are not a moderator but lemony_friend is present.

- `cli channel contextEmotes` or `cli c ce` (emote type, array of strings)

Use this command to update the 9 categories of emotes lemony_friend will draw from at random, defined for each channel. The categories are: `lemonEmotes` (`lem`), `neutralEmotes` (`neu`), `hypeEmotes` (`hype`), `positiveEmotes` (`pos`), `upsetEmotes` (`up`), `negativeEmotes` (`neg`), `greetingEmotes` (`greet`), `byeEmotes` (`bye`), `dumbEmotes` (`dumb`)

- `cli channel hangman` or `cli c h`

Use this command to update Hangman settings specific to a channel. Options include: `totalChances` (`tc`) the number of wrong letter or word guesses until a game over (default 6), and `signupSeconds` (`ss`) the number of seconds in the period where others can say `!play` before the game starts (default 30).

- `cli channel blackjack` or `cli c bj`

Use this command to update Blackjack settings specific to a channel. Options include: `signupSeconds` (`ss`) the number of seconds in the period where others can join the game and/or update their bets before the game starts (default 20), `numberOfDecks` (`nd`) the total number of decks of cards shuffled into the "shoe" (default 1), `hitSoft17` (`hs17`) boolean value for whether the dealer hits on 17 with an ace in their hand (default false), and `messageDelay` (`md`) the delay (in milliseconds) between concurrent messages about the game state (default 2000).

- `cli channel rollFunNumber` or `cli c rfn` (boolean)

By default, lemony_friend posts a random message in chat after another chatter's every Nth message. Use this command to turn on or off this behavior.

- `cli channel anonymousFollows` or `cli c af` (boolean)

By default, lemony_friend thanks users by name for following the channel. Use this command to choose whether followers are thanked anonymously.

- `cli channel sayBanMessage` or `cli c sbm` (boolean)

Use this command to control whether or not lemony_friend will post a message in chat after auto-banning a first-time chatter.

- `cli channel playPCG` or `cli c pcg` (boolean)

Use this command to control whether or not lemony_friend will attempt to catch a Pokémon in a channel where PokemonCommunityGame makes an announcement.

- `cli channel subRaidMessage` or `cli c srm` (string)

Use this command to update lemony_friend's response to the `!raid` command. The "sub" raid message is intended for raid messages which use emotes that require a subscription to the channel.

- `cli channel noSubRaidMessage` or `cli c nsrm` (string)

Use this command to update lemony_friend's response to the `!raid` command. The "no sub" raid message is intended for raid messages which do not use emotes that require a subscription to the channel (accessible to anyone).

- `cli channel timers <timer_name> cooldown` or `cli c t <timer_name> cd`
- `cli channel timers <timer_name> listening` or `cli c t <timer_name> l`

Use this command to adjust the cooldown and "listening" status of timers for bot commands and reply types. Having a cooldown prevents the same command from being responded to multiple times within that time period. Changing the "listening" status of a command or reply type to `false` prevents the bot from acknowledging the message. For example, if you already have a bot in your channel that handles shoutouts, and don't want lemony_friend to give them, you can use `cli channel timer !so listening false` to disable this behavior. Here is a current list of all timers that can be adjusted and/or enabled/disabled: `!so` the command for giving shoutouts, `!raid` the command for saying the raid message(s), `!count` the command for viewing/adjusting the count, `streak` listening for message/emote streaks, `new-chatter` greeting new chatters in a chatroom (does not include spam detection), `greet` saying hi to one user, `mass-greet` saying hi to multiple users, `say-goodnight` saying bye/goodnight to a user, `say-thanks` saying thanks to a user, `say-youre-welcome` saying you're welcome to a user, `say-mood` responding to "how are you" messages.

- `cli channel streakThreshold` or `cli c st` (number)

When enough users (usually 3) say the exact same message in chat within a certain amount of time, lemony_friend will also join in repeating that message, provided it doesn't contain emotes lemony_friend thinks it doesn't have access to. Adjust this number to set how many distinct users have to have said the same message.

- `cli channel streamerEmoteStreakThreshold` or `cli c sest` (number)

When enough users (usually 4) use the same streamer's emotes within a certain amount of time, lemony_friend will find the most-used emote, and paste it the total number of times it was used, provided it has access to that emote. Adjust this number to set how many distinct users have to have used that streamer's emotes.

### `cli users`
Use `cli users` or `cli u` to access settings for a specific user. Using, or not using, an @ when entering the username are both acceptable. In the case of non-English display names, the username must be used, as the display name will not be recognized.

- `cli user <@?username> nickname` or `cli u <@?username> nn` (string)

Use this command to adjust the nickname of a user. This will be used by the bot when addressing the user, or use their display name as a fallback if the nickname is empty.

### `cli settings`
Use `cli settings` or `cli s` to access lemony_friend's settings. These are global (not specific to a certain channel).

- `cli settings autoBan` or `cli s ab` (array of phrases)

Use this command to change lemony_friend's list of phrases from a first-time chatter that will result in an automatic ban. Use `cli settings autoBan add <your phrase>` to add one phrase, `cli settings autoBan delete <banned phrase>` to delete one phrase, or use `cli settings autoBan clear` to empty the entire list. "Add", "delete", and "clear" can also be abbreviated to "a", "d", and "c", respectively. Phrases are implemented in a non-case-sensitive way.

- `cli settings ignoredBots` or `cli s ib` (array of strings)

Use this command to update the list of usernames lemony_friend will ignore in certain situations. These include welcoming back the user if they haven't spoken in a while, being informed a user is marked as "away" when mentioning them, and being targeted with UndertaleBot, as well as other fun number responses.

- `cli settings maxDefinitionLength` or `cli s mdl` (number)

Use this command to set the maximum number of entries lemony_friend will use from the definition of a word using `!define`. It will usually try to keep the definition to one message.
