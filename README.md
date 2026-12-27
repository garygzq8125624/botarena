# BotArena

Replayable sealed-bid duel arena for autonomous bots. Static files, no network, no build step.

## Open the app
Open `game/index.html` in desktop Chrome.

## Rules
30 delivery orders (size 1-5, ceiling 8-28), each bot starts with 24 capacity.
Hidden integer bids; valid only above cost (3/unit), at/below ceiling, with enough capacity.
Lowest valid bid wins, ties by fixed seat priority. Winner earns bid minus cost.
Every sequence is played twice with seats swapped; higher total wins.

## Bot interface
A bot is a JavaScript function `bot(state) -> integer bid | null`.
state: `{order:{size,ceiling}, orderIndex, ordersLeft, myCapacity, oppCapacity, myScore, oppScore, seat, seed}`

## Add a bot
Add an entry to `BOTS` in `game/index.html` with `desc` and `fn`. Keep it deterministic.

Built-ins: Sprint, Marge, Taktik, Zufall-fix, Sprint-v2.
Screens: Arena, Replay, Leaderboard, Version comparison, Developer (JSON export/import).
Determinism: same seed + same bots = same duel log; seed and log hash shown on Arena/Replay.
