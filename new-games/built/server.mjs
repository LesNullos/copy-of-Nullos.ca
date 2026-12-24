import { randomInt, randomUUID } from "node:crypto";
import { readFileSync, renameSync, writeFileSync } from "node:fs";
// games/blow-the-shack/rules.ts
var BETS$3 = [
	10,
	20,
	50,
	100
];
/** What 3, 4 or 5 reels in a row pay for a bet of 10, for each way. */
var PAYS = {
	brickPig: [
		7,
		25,
		100
	],
	woodPig: [
		5,
		18,
		60
	],
	strawPig: [
		5,
		12,
		40
	],
	pint: [
		4,
		9,
		25
	],
	brick: [
		3,
		6,
		18
	],
	log: [
		1,
		4,
		10
	],
	hay: [
		1,
		4,
		10
	]
};
/** A win takes one matching symbol from each reel in a row, starting on the left. Every way to do that pays. */
function winsOf(reels, bet) {
	return Object.keys(PAYS).flatMap((symbol) => {
		let ways = 1;
		let count = 0;
		for (const reel of reels) {
			const matches = reel.filter((s) => s === symbol || s === "wild").length;
			if (!matches) break;
			ways *= matches;
			count++;
		}
		return count < 3 ? [] : [{
			symbol,
			count,
			ways,
			won: PAYS[symbol][count - 3] * ways * bet / 10
		}];
	});
}
/** Prizes, times the bet. */
var JACKPOTS = {
	mini: 20,
	minor: 50,
	major: 200,
	grand: 500
};
/** What a hat pays, times the bet, when there's nothing left to build. */
var SPARE_HAT = 7.5;
/** What the houses hide, times the bet, and how likely each is. Only one house at a time can hide a `climb`. */
var HOUSES = [
	[],
	[
		{
			prize: .5,
			weight: 60
		},
		{
			prize: 1,
			weight: 30
		},
		{
			prize: 1.5,
			weight: 10
		}
	],
	[
		{
			prize: 1.5,
			weight: 50
		},
		{
			prize: 2,
			weight: 30
		},
		{
			prize: 3,
			weight: 14
		},
		{
			prize: 5,
			weight: 5
		},
		{
			prize: "mini",
			weight: .8
		},
		{
			prize: "minor",
			weight: .2
		}
	],
	[
		{
			prize: 7.5,
			weight: 60
		},
		{
			prize: 10,
			weight: 20
		},
		{
			prize: 15,
			weight: 7
		},
		{
			prize: 25,
			weight: 3
		},
		{
			prize: 75,
			weight: .5
		},
		{
			prize: "mini",
			weight: 3
		},
		{
			prize: "minor",
			weight: .5
		},
		{
			prize: "climb",
			weight: 6
		}
	]
];
/** The mansion, from the ground up, and how likely the climb is to stop at each floor. */
var FLOORS = [
	{
		prize: 5,
		weight: 2e3
	},
	{
		prize: 7.5,
		weight: 1600
	},
	{
		prize: 10,
		weight: 1400
	},
	{
		prize: 15,
		weight: 1e3
	},
	{
		prize: 20,
		weight: 700
	},
	{
		prize: 30,
		weight: 500
	},
	{
		prize: 50,
		weight: 120
	},
	{
		prize: 75,
		weight: 60
	},
	{
		prize: "mini",
		weight: 500
	},
	{
		prize: "minor",
		weight: 120
	},
	{
		prize: "mansions",
		weight: 450
	},
	{
		prize: "home",
		weight: 700
	},
	{
		prize: "touchUp",
		weight: 980
	},
	{
		prize: 100,
		weight: 28
	},
	{
		prize: 125,
		weight: 14
	},
	{
		prize: 150,
		weight: 8
	},
	{
		prize: "major",
		weight: 5
	},
	{
		prize: 250,
		weight: 3
	},
	{
		prize: 300,
		weight: 2
	},
	{
		prize: 400,
		weight: 1.5
	},
	{
		prize: "grand",
		weight: 1.5
	}
];
var isFeature = (prize) => typeof prize === "string" && !(prize in JACKPOTS);
var worth = (prize) => typeof prize === "number" ? prize : JACKPOTS[prize];
/** What skipping straight to a bonus costs, in bets. */
var BUY = {
	free: 20,
	climb: 22
};
var costOf = (bet, buy) => bet * (buy ? BUY[buy] : 1);
// games/blow-the-shack/server.ts
/** How often each symbol lands. Every `mystery` on the reels turns into the same symbol. Wilds stay off the first and last reels. */
var BASE = {
	wild: 28,
	wolf: 28,
	hat: 106,
	mystery: 50,
	brickPig: 60,
	woodPig: 70,
	strawPig: 80,
	pint: 110,
	brick: 125,
	log: 150,
	hay: 150
};
var FEATURE = {
	...BASE,
	wolf: 0,
	hat: 55
};
var sum = (numbers) => numbers.reduce((a, b) => a + b, 0);
var reelOf = (spot) => spot % 5;
var rowOf = (spot) => Math.floor(spot / 5);
var spotsWith = (reels, symbol) => reels.flatMap((reel, x) => reel.flatMap((s, row) => s === symbol ? [row * 5 + x] : [])).sort((a, b) => a - b);
function pick(from, random) {
	return from[Math.floor(random() * from.length)];
}
function pickWeighted(from, random) {
	let left = random() * sum(from.map((f) => f.weight));
	return from.find((f) => (left -= f.weight) < 0) ?? from[0];
}
function pickSome(from, count, random) {
	const left = [...from];
	return Array.from({ length: Math.min(count, left.length) }, () => left.splice(Math.floor(random() * left.length), 1)[0]);
}
var inner = (weights) => Object.entries(weights).map(([id, weight]) => ({
	id,
	weight
}));
var outer = (weights) => inner(weights).filter((s) => s.id !== "wild");
var baseReels = [outer(BASE), inner(BASE)];
var featureReels = [outer(FEATURE), inner(FEATURE)];
function drawReels([edge, middle], rows, mysteries, random) {
	const mystery = pick(mysteries, random);
	return Array.from({ length: 5 }, (_, x) => Array.from({ length: rows }, () => {
		const { id } = pickWeighted(x === 0 || x === 4 ? edge : middle, random);
		return id === "mystery" ? mystery : id;
	}));
}
/** Free spins that build houses. `spots` are the hats or wolves that started it. */
function playFeature(kind, bet, spots, random) {
	const rows = kind === "home" ? 4 : 3;
	const every = Array.from({ length: rows * 5 }, (_, i) => i);
	const frames = every.map(() => 0);
	if (kind === "free") spots.forEach((spot) => frames[spot] = 1);
	else if (kind === "mansions") spots.forEach((spot) => frames[spot] = 3);
	else if (kind === "home") pickSome(every, 5 + Math.floor(random() * 6), random).forEach((spot) => frames[spot] = 1);
	else for (const reel of pickSome([
		0,
		1,
		2,
		3,
		4
	], 2 + Math.floor(random() * 4), random)) pickSome(every.filter((spot) => reelOf(spot) === reel), 2 + Math.floor(random() * 2), random).forEach((spot) => frames[spot] = 1);
	const start = [...frames];
	/** Builds with one hat. Returns what it pays when there's nothing left to build. */
	const build = (spot) => {
		const target = frames[spot] < 3 ? spot : other();
		if (target === void 0) return SPARE_HAT * bet;
		frames[target] = kind === "mansions" ? 3 : frames[target] + 1;
		return 0;
	};
	/** A hat on brick helps another spot: the one closest to brick. */
	const other = () => {
		for (const level of kind === "mansions" ? [0] : [
			2,
			1,
			0
		]) {
			const ready = every.filter((spot) => frames[spot] === level);
			if (ready.length) return pick(ready, random);
		}
	};
	const spins = [];
	for (let left = 6; left > 0; left--) {
		const reels = drawReels(featureReels, rows, [
			"brickPig",
			"woodPig",
			"strawPig",
			"pint",
			"brick"
		], random);
		const wins = winsOf(reels, bet);
		const hats = spotsWith(reels, "hat");
		const spare = sum(hats.map(build));
		const more = hats.length >= 3;
		if (more) left++;
		spins.push({
			reels,
			wins,
			won: sum(wins.map((w) => w.won)) + spare,
			frames: [...frames],
			more
		});
	}
	let climbs = false;
	const houses = every.filter((spot) => frames[spot]).map((spot) => {
		const { prize } = pickWeighted(HOUSES[frames[spot]].filter((h) => !climbs || h.prize !== "climb"), random);
		if (prize === "climb") climbs = true;
		return {
			spot,
			prize,
			won: prize === "climb" ? 0 : worth(prize) * bet
		};
	});
	return {
		kind,
		start,
		spins,
		houses,
		won: sum([...spins, ...houses].map((s) => s.won))
	};
}
/** A feature, and the climb after it if a house hid one. */
function runFeature(kind, bet, spots, random) {
	const act = playFeature(kind, bet, spots, random);
	return act.houses.some((h) => h.prize === "climb") ? [act, ...climb(bet, void 0, random)] : [act];
}
/** Climbs the mansion, and plays the feature if it stops at one. */
function climb(bet, wolves, random) {
	const stop = pickWeighted(FLOORS, random);
	const floor = FLOORS.indexOf(stop);
	if (!isFeature(stop.prize)) return [{
		kind: "climb",
		floor,
		won: worth(stop.prize) * bet
	}];
	const spots = wolves ?? pickSome(Array.from({ length: 15 }, (_, i) => i), 3, random);
	return [{
		kind: "climb",
		floor,
		won: 0
	}, ...runFeature(stop.prize, bet, spots, random)];
}
/** The reels of a normal spin, before any bonus. */
function drawBase(random) {
	const reels = drawReels(baseReels, 3, [
		"brickPig",
		"woodPig",
		"strawPig"
	], random);
	const thrown = [];
	if (random() < .035 && spotsWith(reels, "hat").length < 6) for (const x of pickSome([
		0,
		1,
		2,
		3,
		4
	], 1 + Math.floor(random() * 5), random)) {
		const rows = [
			0,
			1,
			2
		].filter((row) => !["hat", "wolf"].includes(reels[x][row]));
		if (!rows.length) continue;
		const row = pick(rows, random);
		thrown.push({
			spot: row * 5 + x,
			under: reels[x][row]
		});
		reels[x][row] = "hat";
	}
	return {
		reels,
		thrown
	};
}
/** Reels that land exactly what was paid for. */
function drawBought(buy, random) {
	const plain = (s) => s.id !== "hat" && s.id !== "wolf";
	const reels = drawReels([baseReels[0].filter(plain), baseReels[1].filter(plain)], 3, [
		"brickPig",
		"woodPig",
		"strawPig"
	], random);
	const spots = Array.from({ length: 15 }, (_, i) => i);
	for (const spot of pickSome(spots, buy === "free" ? 6 : 3, random)) reels[reelOf(spot)][rowOf(spot)] = buy === "free" ? "hat" : "wolf";
	return {
		reels,
		thrown: []
	};
}
/** `random` gives numbers from 0 up to, but not including, 1. */
function spin(bet, random, buy) {
	if (!BETS$3.includes(bet)) throw new Error("Pick one of the bets.");
	if (buy && !Object.hasOwn(BUY, buy)) throw new Error("Unknown bonus.");
	const { reels, thrown } = buy ? drawBought(buy, random) : drawBase(random);
	const wins = winsOf(reels, bet);
	const wolves = spotsWith(reels, "wolf");
	const hats = spotsWith(reels, "hat");
	const acts = [...wolves.length >= 3 ? climb(bet, wolves, random) : [], ...hats.length >= 6 ? runFeature("free", bet, hats, random) : []];
	return {
		reels,
		thrown,
		wins,
		acts,
		won: sum([...wins, ...acts].map((w) => w.won))
	};
}
// new-games/blow-the-shack/milestones.ts
/** Every kind of free spins, in the order of the sheet. */
var KINDS = [
	"free",
	"touchUp",
	"home",
	"mansions"
];
var goal$3 = (of, need, tier, title, detail) => ({
	id: `blow-${of}-${need}`,
	tier,
	title,
	detail,
	of,
	need
});
/** How long they take without buying a bonus is in HANDOFF.md: from 40 spins to about 3000. */
var MILESTONES$3 = [
	goal$3("best", 10, "uncommon", "Huff and Puff", "Win 10x in one spin"),
	goal$3("spins", 100, "uncommon", "Under Construction", "Play 100 spins"),
	goal$3("houses", 50, "rare", "Demolition", "Blow down 50 houses"),
	goal$3("climbs", 5, "rare", "Social Climber", "Climb the mansion 5 times"),
	goal$3("spins", 1e3, "rare", "Overtime", "Play 1000 spins"),
	goal$3("best", 50, "epic", "Approved by Max", "Win 50x in one spin"),
	goal$3("bricks", 15, "epic", "Brick by Brick", "Blow down 15 brick houses"),
	goal$3("kinds", KINDS.length, "lore", "Full Renovation", "Play all 4 kinds of free spins"),
	goal$3("best", 100, "gooner", "Blown Away", "Win 100x in one spin")
];
/** The last one, for whoever has all the others. It gives this card too. */
var LAST$3 = {
	id: "blow-card",
	tier: "crown",
	title: "Manef Card",
	detail: "Reach every Blow the Shack milestone",
	card: "manef-shack"
};
/** Whole steps, for a bar. */
var have$4 = (goal, progress) => Math.min(goal.need, Math.floor(progress[goal.of]));
/** The ids of everything reached. The server checks this again before it gives anything. */
function reached$4(progress) {
	const done = MILESTONES$3.filter((goal) => have$4(goal, progress) >= goal.need).map((goal) => goal.id);
	return done.length === MILESTONES$3.length ? [...done, LAST$3.id] : done;
}
// new-games/blow-the-shack/record.ts
var fresh$3 = () => ({
	spins: 0,
	best: 0,
	houses: 0,
	bricks: 0,
	climbs: 0,
	seen: [],
	secret: false
});
/** Call once for every spin that was paid, never again for the same `id`. `cost` is the bet, or the price of the bonus. */
function count$3(records, playerId, cost, { acts, won }) {
	const mine = records[playerId] ??= fresh$3();
	mine.spins++;
	mine.best = Math.max(mine.best, won / cost);
	for (const act of acts) {
		if (act.kind === "climb") {
			mine.climbs++;
			if (act.floor === 0) mine.secret = true;
			continue;
		}
		if (!mine.seen.includes(act.kind)) mine.seen.push(act.kind);
		mine.houses += act.houses.length;
		mine.bricks += act.spins.at(-1).frames.filter((frame) => frame === 3).length;
	}
}
/** `before` is a best from when nothing else was counted yet. */
function progressOf$3(records, playerId, before = 0) {
	const mine = Object.hasOwn(records, playerId) ? records[playerId] : fresh$3();
	return {
		...mine,
		best: Math.max(mine.best, before),
		kinds: mine.seen.length
	};
}
// new-games/nullo-crash/rules.ts
var BETS$2 = [
	10,
	20,
	50,
	100
];
/** What friends can throw at the flight, and how long to wait between two. */
var CHEERS = [
	"🔥",
	"😱",
	"🐔"
];
/** Time to bet before each flight. */
var BET_MS = 5e3;
/** Time to see the result before the next round. */
var SHOW_MS = 2500;
/** The Moon gets a real party, about one flight in 50. */
var PARTY_MS = 7e3;
var GROWTH = 15e-5;
/** Who you may meet on the way, how high, and how often they come: each on their own, whatever the others do. */
var FRIENDS = [
	{
		id: "peep",
		name: "Peep",
		at: 1.4,
		chance: .6
	},
	{
		id: "bk",
		name: "BK",
		at: 2,
		chance: .35
	},
	{
		id: "manef",
		name: "Manef",
		at: 3,
		chance: .45
	},
	{
		id: "thomas",
		name: "Thomas",
		at: 5,
		chance: .5
	},
	{
		id: "jesse",
		name: "Jesse",
		at: 7,
		chance: .55
	},
	{
		id: "karl",
		name: "Karl",
		at: 10,
		chance: .65
	},
	{
		id: "max",
		name: "Max",
		at: 20,
		chance: .7
	},
	{
		id: "charles",
		name: "Charles",
		at: 32,
		chance: .75
	},
	{
		id: "sim",
		name: "Sim",
		at: 50,
		chance: 1
	}
];
/**
* Does this friend come on this flight? From the round number only, so everyone aboard sees the same, and it says nothing about
* the bang.
*/
function comes(round, id) {
	const i = FRIENDS.findIndex((f) => f.id === id);
	if (i < 0) return false;
	let n = Math.imul(round, 0x9e3779b1) ^ Math.imul(i + 1, 0x85ebca6b);
	n = Math.imul(n ^ n >>> 16, 569420461);
	n = Math.imul(n ^ n >>> 15, 0x735a2d97);
	return ((n ^ n >>> 15) >>> 0) / 2 ** 32 < FRIENDS[i].chance;
}
/** Taps on the rocket before takeoff: at most `each` by one player, `once` in one call, and `full` for a full tank, plus `more` for every extra pumper. */
var PUMPS = {
	each: 60,
	once: 20,
	full: 20,
	more: 8
};
/** How full the tank is, from 0 to 1. */
var tankOf = (pumps) => pumps.length ? Math.min(1, pumps.reduce((a, b) => a + b, 0) / (PUMPS.full + PUMPS.more * (pumps.length - 1))) : 0;
/** What you can land on, from left to right: `to` is where it ends, measured from the middle of the Shack. */
var SPOTS = [
	{
		to: -156,
		points: 0,
		text: "Stuck in a tree!"
	},
	{
		to: -70,
		points: 10,
		text: "In the spa!"
	},
	{
		to: 106,
		points: 3,
		text: "On the deck!"
	},
	{
		to: 165,
		points: 1,
		text: "In the grass!"
	},
	{
		to: 1e400,
		points: 0,
		text: "On the rocks!"
	}
];
var spotAt = (x) => SPOTS.find((s) => x < s.to) ?? SPOTS[4];
/** Points count more after a jump from higher up. */
var bonusOf = (height) => height >= 10 ? 5 : height >= 5 ? 3 : height >= 2 ? 2 : 1;
/** The exact, smooth height. Only for drawing: coins use `multiplierAt`. */
var climbAt = (ms) => GROWTH * Math.max(0, ms);
/** 1.00 at takeoff, 2x after about 5 seconds, 10x after about 15. */
function multiplierAt(ms) {
	return Math.min(50, Math.floor(Math.exp(climbAt(ms)) * 100 + 1e-9) / 100);
}
var timeTo = (multiplier) => Math.log(multiplier) / GROWTH;
// new-games/nullo-crash/goals.ts
var height = (need, tier, title) => ({
	id: `crash-${need}`,
	tier,
	title,
	detail: need < 50 ? `Bail out at ${need}x or higher` : "Ride all the way to the Moon, at 50x",
	of: "best",
	need
});
var crew$1 = (need, tier, title, detail) => ({
	id: `crash-crew-${need}`,
	tier,
	title,
	detail,
	of: "met",
	need
});
/** About 1 flight in 2 gets to 2x, 1 in 5 to 5x, 1 in 10 to 10x, 1 in 20 to 20x, 1 in 30 to 30x, and 1 in 50 to the Moon. */
var GOALS = [
	height(2, "uncommon", "Double"),
	height(5, "uncommon", "Edge of Space"),
	crew$1(5, "rare", "Good Company", "Meet 5 friends on the way up"),
	height(10, "rare", "Space Station"),
	height(20, "epic", "Asteroid Belt"),
	height(30, "epic", "Comet Chaser"),
	height(50, "lore", "Brand on the Moon"),
	crew$1(FRIENDS.length, "gooner", "Full Crew", `Meet all ${FRIENDS.length} friends, Sim on the Moon too`)
];
/** The last one, for whoever has all the others. It gives this card too. */
var LAST$2 = {
	id: "crash-card",
	tier: "crown",
	title: "Brand Card",
	detail: "Reach every Nullo Crash milestone",
	card: "brand-crash"
};
/** Hidden until you find it, like the other secret missions: 500 Goon Coins and a profile picture. */
var SECRET$1 = {
	id: "secret-crash",
	title: "Close Call",
	detail: "Bailed out at 2x or higher, less than a tenth of a second before the bang",
	from: 2,
	ms: 100
};
/** Whole steps, for a bar. */
var have$3 = (goal, progress) => Math.min(goal.need, Math.floor(progress[goal.of]));
/** The ids of everything reached. The server checks this again before it gives anything. */
function reached$3(progress) {
	const done = GOALS.filter((goal) => have$3(goal, progress) >= goal.need).map((goal) => goal.id);
	return done.length === GOALS.length ? [...done, LAST$2.id] : done;
}
// new-games/nullo-crash/air.ts
var newAir = () => ({
	week: "",
	points: [],
	met: {},
	jumps: {},
	taps: {
		round: 0,
		met: [],
		pumps: {}
	},
	landings: []
});
/** Early taps count once the flight really got there. */
function catchUp(air, round, now) {
	if (air.taps.round !== round.id || !air.taps.early?.length) return;
	const waiting = air.taps.early;
	air.taps.early = [];
	for (const tap of waiting) {
		const { at } = FRIENDS.find((f) => f.id === tap.friend);
		if (now < round.startAt + timeTo(at)) air.taps.early.push(tap);
		else meet(air, round, tap.playerId, round.id, tap.friend, round.startAt + timeTo(at) + 1);
	}
}
/** Call before every request, with the Monday of this week. */
function open$1(air, round, week, now) {
	if (air.week !== week) Object.assign(air, {
		week,
		points: []
	});
	if (air.taps.round !== round.id) air.taps = {
		round: round.id,
		met: [],
		pumps: {}
	};
	catchUp(air, round, now);
}
var add = (air, playerId, id) => {
	const mine = air.met[playerId] ??= {};
	mine[id] = (mine[id] ?? 0) + 1;
};
/** Before takeoff. `count` is how often they tapped since the last time. Too late does nothing. */
function pump(air, round, playerId, roundId, count, now) {
	if (!Number.isInteger(count) || count < 1) throw new Error("That is no number of taps.");
	if (roundId !== round.id || now >= round.startAt) return;
	air.taps.pumps[playerId] = Math.min(PUMPS.each, (air.taps.pumps[playerId] ?? 0) + Math.min(count, PUMPS.once));
}
/** Call once for every bet that is paid. Whoever reached the Moon meets the friend who lives there. */
function out(air, roundId, playerId, height, now) {
	if (height >= 50) for (const f of FRIENDS) f.at === 50 && add(air, playerId, f.id);
	else air.jumps[playerId] = {
		round: roundId,
		at: now,
		height
	};
}
/** Call once a flight is over, never before: this looks at when it blew up. */
function over$1(air, round) {
	catchUp(air, round, 1e400);
	if (round.crashAt >= 50) return;
	for (const { playerId, cashedAt } of round.bets) {
		if (cashedAt === void 0 || cashedAt < SECRET$1.from || timeTo(round.crashAt) - timeTo(cashedAt) >= SECRET$1.ms) continue;
		const found = air.secret ??= [];
		if (!found.includes(playerId)) found.push(playerId);
	}
}
/** Where they came down, measured from the Shack. Once for every jump. */
function land(air, playerId, name, roundId, x, now) {
	if (!Number.isFinite(x)) throw new Error("That is no place to land.");
	const jump = air.jumps[playerId];
	if (!jump || jump.round !== roundId || now - jump.at < 3840) return;
	delete air.jumps[playerId];
	const points = spotAt(x).points * bonusOf(jump.height);
	const mine = air.points.find((p) => p.playerId === playerId);
	if (mine) mine.points += points;
	else air.points.push({
		playerId,
		name,
		points
	});
	const id = (air.landings.at(-1)?.id ?? 0) + 1;
	air.landings = [...air.landings, {
		id,
		playerId,
		name,
		x: Math.round(Math.max(-250, Math.min(250, x))),
		points,
		at: now
	}].slice(-20);
}
/** You have to be aboard at that height, and the flight has to be there. Being late by a moment is fine. */
function meet(air, round, playerId, roundId, friend, now) {
	const who = FRIENDS.find((f) => f.id === friend);
	if (!who || who.at >= 50) throw new Error("Unknown friend.");
	const bet = round.bets.find((b) => b.playerId === playerId);
	if (!bet || roundId !== round.id || !comes(round.id, friend) || bet.cashedAt !== void 0 && bet.cashedAt < who.at) return;
	const since = now - round.startAt - timeTo(who.at);
	if (since < -400 || since > 3700) return;
	if (since < 0) {
		const early = air.taps.early ??= [];
		if (!early.some((t) => t.playerId === playerId && t.friend === friend)) early.push({
			playerId,
			friend
		});
		return;
	}
	const end = round.startAt + timeTo(Math.min(50, round.crashAt));
	if (round.crashAt <= who.at || now > end + 600) return;
	const key = `${playerId} ${friend}`;
	if (air.taps.met.includes(key)) return;
	air.taps.met.push(key);
	add(air, playerId, friend);
}
/** Sent with every state, so it stays small. */
var view$4 = (air, playerId, now) => ({
	fuel: tankOf(Object.values(air.taps.pumps)),
	landings: air.landings.filter((l) => now - l.at < 9e3).map(({ id, name, x, points, playerId: who }) => ({
		id,
		name,
		x,
		points,
		mine: who === playerId
	}))
});
var crew = (air, playerId) => ({
	met: air.met[playerId] ?? {},
	secret: !!air.secret?.includes(playerId),
	week: [...air.points].sort((a, b) => b.points - a.points).map(({ name, points, playerId: who }) => ({
		name,
		points,
		mine: who === playerId
	}))
});
// new-games/nullo-crash/server.ts
/** Share of the bets that comes back to players over time. */
var RETURN = .97;
/** `random` is from 0 up to, but not including, 1. */
function newRound(id, opensAt, random, history = []) {
	const crashAt = Math.max(1, Math.floor(RETURN / (1 - random) * 100) / 100);
	return {
		id,
		startAt: opensAt + BET_MS,
		crashAt,
		bets: [],
		history,
		cheers: []
	};
}
var top = (round) => Math.min(50, round.crashAt);
var endAt = (round) => round.startAt + timeTo(top(round));
/** When the next round opens. */
var nextAt = (round) => endAt(round) + (round.crashAt >= 50 ? PARTY_MS : SHOW_MS);
function pay$1(bet, multiplier) {
	bet.cashedAt = multiplier;
	bet.won = Math.floor(bet.amount * multiplier + 1e-9);
}
var DAY = 864e5;
/**
* Call before every request. Gives back the round being played right now, which may be a new one. Rounds follow each
* other day and night: if nobody was looking for a while, this plays out the ones that were missed.
*/
function advance(round, now, random) {
	if (!round) return newRound(1, now, random());
	if (round.crashAt >= 50 && now >= endAt(round)) {
		for (const bet of round.bets) if (bet.cashedAt === void 0) pay$1(bet, 50);
	}
	if (now - round.startAt > DAY) return newRound(round.id + 1, now, random(), round.history);
	let current = round;
	while (now >= nextAt(current)) {
		const history = [top(current), ...current.history].slice(0, 6);
		current = newRound(current.id + 1, nextAt(current), random(), history);
	}
	return current;
}
var HOUR = 36e5;
/** For testing only: use it instead of `advance`, and no flight leaves before `launch`. */
function advanceHeld(before, now, random) {
	if (before?.held) before.startAt = now + HOUR;
	const round = advance(before, now, random);
	if (round.held === void 0 && !round.bets.length) {
		round.held = true;
		round.startAt = now + HOUR;
	}
	return round;
}
/** Takes off after a count of 3, or with the usual time to bet if it's `real`. `height` is where it blows up, or the Moon at `MAX`. Without it, nobody knows, as always. */
function launch(round, now, height, real = false) {
	if (height != null && !(typeof height === "number" && height >= 1 && height <= 50)) throw new Error(`Pick a height from 1 to 50.`);
	if (!round.held) return;
	if (height != null) round.crashAt = Math.floor(height * 100 + 1e-9) / 100;
	round.held = false;
	round.startAt = now + (real ? BET_MS : 3e3);
}
function placeBet(round, playerId, name, roundId, amount, now) {
	if (!BETS$2.includes(amount)) throw new Error("Pick one of the bets.");
	if (round.bets.some((b) => b.playerId === playerId)) return;
	if (roundId !== round.id || now >= round.startAt) throw new Error("Too late, Brand already took off.");
	round.bets.push({
		playerId,
		name,
		amount
	});
}
/** Pays the height at the moment the server hears about it. A repeated tap does nothing. */
function cashOut(round, playerId, roundId, now) {
	const bet = round.bets.find((b) => b.playerId === playerId);
	if (!bet || roundId !== round.id || bet.cashedAt !== void 0) return;
	if (now < round.startAt || now >= endAt(round)) return;
	pay$1(bet, multiplierAt(now - round.startAt));
}
/** Bets whose result is known: `won` is what to pay, or nothing if it was lost. Call `advance` first. */
var finished = (round, now) => round.bets.filter((b) => b.won !== void 0 || now >= endAt(round));
/** Anyone can cheer, also without a bet. Too many at once are dropped. */
function cheer(round, playerId, name, emoji, now) {
	if (!CHEERS.includes(emoji)) throw new Error("Unknown reaction.");
	if (round.cheers.some((c) => c.playerId === playerId && now - c.at < 400)) return;
	const id = (round.cheers.at(-1)?.id ?? round.id * 1e4) + 1;
	round.cheers = [...round.cheers, {
		id,
		playerId,
		name,
		emoji,
		at: now
	}].slice(-30);
}
/** What a player may see. */
function view$3(round, playerId, now) {
	const over = now >= endAt(round);
	return {
		serverNow: now,
		round: round.id,
		startAt: round.startAt,
		held: round.held || void 0,
		players: round.bets.map((b) => ({
			name: b.name,
			bet: b.amount,
			mine: b.playerId === playerId,
			cashedAt: b.cashedAt,
			won: b.won
		})),
		crashedAt: over ? top(round) : void 0,
		nextAt: over ? nextAt(round) : void 0,
		history: round.history,
		cheers: round.cheers.filter((c) => now - c.at < 4e3).map((c) => ({
			id: c.id,
			name: c.name,
			emoji: c.emoji,
			mine: c.playerId === playerId
		}))
	};
}
// games/plinko/rules.ts
var BETS$1 = [
	10,
	20,
	50,
	100
];
/** What each slot pays, left to right. On average 95.6% of the bets comes back. */
var SLOTS = [
	30,
	6,
	2.5,
	1.2,
	.5,
	.3,
	.5,
	1.2,
	2.5,
	6,
	30
];
var slotOf = (path) => path.filter(Boolean).length;
var payout = (bet, slot) => Math.floor(bet * SLOTS[slot] + 1e-9);
// new-games/bongaroo/milestones.ts
var goal$2 = (of, need, tier, title, detail) => ({
	id: `roo-${of}-${need}`,
	tier,
	title,
	detail,
	of,
	need
});
/**
* How long they take, on average: 6x comes once in 51 drops and 30x once in 512. 4 profits in a row take about 110 drops and 6 about 930,
* and every cup about 1500. All of them together are a grind of thousands of drops.
*/
var MILESTONES$2 = [
	goal$2("drops", 100, "uncommon", "Hop Along", "Drop 100 kangaroos"),
	goal$2("best", 6, "uncommon", "Big Hop", "Land in a 6x cup"),
	goal$2("row", 4, "rare", "On the Bounce", "Make a profit 4 drops in a row"),
	goal$2("sixes", 6, "rare", "Six Pack", "Hit 6x or better 6 times"),
	goal$2("drops", 1e3, "rare", "Bongaroo Race", "Drop 1000 kangaroos"),
	goal$2("best", 30, "epic", "Golden Kangaroo", "Land in a 30x cup"),
	goal$2("row", 6, "epic", "Unstoppaboo", "Make a profit 6 drops in a row"),
	goal$2("cups", SLOTS.length, "lore", "Bottoms Up", `Land in all ${SLOTS.length} cups`),
	goal$2("thirties", 5, "gooner", "King of the Pouch", "Hit 30x 5 times")
];
/** The last one, for whoever has all the others. It gives this card too. */
var LAST$1 = {
	id: "roo-card",
	tier: "crown",
	title: "Jesse Card",
	detail: "Reach every Bongaroo milestone",
	card: "jesse-roo"
};
/** Whole steps, for a bar. */
var have$2 = (goal, progress) => Math.min(goal.need, Math.floor(progress[goal.of]));
/** The ids of everything reached. The server checks this again before it gives anything. */
function reached$2(progress) {
	const done = MILESTONES$2.filter((goal) => have$2(goal, progress) >= goal.need).map((goal) => goal.id);
	return done.length === MILESTONES$2.length ? [...done, LAST$1.id] : done;
}
// new-games/bongaroo/record.ts
var fresh$2 = () => ({
	drops: 0,
	best: 0,
	sixes: 0,
	thirties: 0,
	row: 0,
	streak: 0,
	slots: [],
	secret: false
});
/** Call once for every drop that was paid, never again for the same `id`. */
function count$2(records, playerId, bet, { path, won }) {
	const mine = records[playerId] ??= fresh$2();
	const slot = slotOf(path);
	const pays = SLOTS[slot];
	mine.drops++;
	mine.best = Math.max(mine.best, pays);
	if (pays >= 6) mine.sixes++;
	if (pays >= 30) mine.thirties++;
	if (!mine.slots.includes(slot)) mine.slots.push(slot);
	mine.streak = won > bet ? mine.streak + 1 : 0;
	mine.row = Math.max(mine.row, mine.streak);
	if (path.every((right, i) => !i || right !== path[i - 1])) mine.secret = true;
}
function progressOf$2(records, playerId) {
	const { streak: _, ...mine } = Object.hasOwn(records, playerId) ? records[playerId] : fresh$2();
	return {
		...mine,
		cups: mine.slots.length
	};
}
// games/plinko/server.ts
/** `random` gives numbers from 0 up to, but not including, 1. */
function drop(bet, random) {
	if (!BETS$1.includes(bet)) throw new Error("Pick one of the bets.");
	const path = Array.from({ length: 10 }, () => random() < .5);
	return {
		path,
		won: payout(bet, slotOf(path))
	};
}
// games/shack-street/rules.ts
var BETS = [
	20,
	50,
	100,
	200
];
var OPEN_MS = 5e4;
var DAY_MS = 6e4;
/** The biggest jump up in one tick. */
var NEWS_UP = .3;
/**
* Shorts close by themselves once the price is up this much. One more jump can't take them past zero
* (1.5 x 1.3 is under 2), so nobody ever loses more than they put in, and the house never covers a loss.
*/
var SHORT_LIMIT = 1.5;
/** Returns where a trade can close by itself, in percent. */
var TARGETS = [
	10,
	25,
	50
];
/** What a trade is worth, compared to what was put in. A short gains what the price loses. */
var valueOf = (side, opened, price) => side === "up" ? price / opened : 2 - price / opened;
/** Coins back for closing. */
var worthOf = (side, amount, opened, price) => Math.max(0, Math.floor(amount * valueOf(side, opened, price) * .97 + 1e-9));
/** Trades the market closes by itself: shorts at their limit, and buys that aren't worth a coin anymore. */
var isOver = (side, amount, opened, price) => side === "down" ? price / opened >= SHORT_LIMIT : worthOf(side, amount, opened, price) === 0;
/** The stock of the day. */
var STOCKS = [
	{
		ticker: "PEEP",
		name: "Peep Airlines"
	},
	{
		ticker: "PINT",
		name: "Split G Breweries"
	},
	{
		ticker: "ROO",
		name: "Bongaroo Racing"
	},
	{
		ticker: "WOLF",
		name: "Huff & Sons Demolition"
	},
	{
		ticker: "SHAK",
		name: "Shack Real Estate"
	},
	{
		ticker: "GOON",
		name: "Goon Coin Bank"
	}
];
var stockOf = (day) => STOCKS[day % STOCKS.length];
// games/shack-street/server.ts
var dayOf$2 = (now) => Math.floor(now / DAY_MS);
/**
* The price moves at random. On average it goes nowhere, so there's no pattern to beat, up or down: every up is balanced
* by its down.
*/
function drawPrices(random) {
	const prices = [100];
	for (let tick = 1; tick <= 100; tick++) {
		const rush = tick > 70;
		const up = random() < (rush ? .09 : .045) ? NEWS_UP : (rush ? .05 : .025) * (.3 + 1.4 * random());
		const down = up / (1 + up);
		prices.push(prices[tick - 1] * (random() < down / (up + down) ? 1 + up : 1 - down));
	}
	return prices;
}
var tickAt = (day, now) => Math.max(0, Math.min(100, Math.floor((now - day.day * DAY_MS) / 500)));
var isOpen = (day, now) => dayOf$2(now) === day.day && now < day.day * 6e4 + 5e4;
function finish$1(day, trade, tick) {
	trade.closedAt = tick;
	trade.closedPrice = day.prices[tick];
	trade.won = worthOf(trade.side, trade.amount, trade.price, trade.closedPrice);
}
/** Closes lost trades, those that reached their target, and everything at the bell. Returns the trades it closed, which must be paid. */
function settle(day, now) {
	const until = tickAt(day, now);
	return day.trades.filter((trade) => {
		if (trade.closedAt !== void 0) return false;
		for (let tick = trade.openedAt + 1; tick <= until; tick++) {
			const price = day.prices[tick];
			const lost = isOver(trade.side, trade.amount, trade.price, price);
			const goal = trade.target && worthOf(trade.side, trade.amount, trade.price, price) >= trade.amount * (1 + trade.target / 100);
			if (!lost && !goal) continue;
			finish$1(day, trade, tick);
			if (lost) trade.forced = true;
			return true;
		}
		if (until < 100) return false;
		finish$1(day, trade, 100);
		return true;
	});
}
/** Call `settle` first. */
function open(day, playerId, name, side, amount, now, target) {
	if (!BETS.includes(amount)) throw new Error("Pick one of the amounts.");
	if (side !== "up" && side !== "down") throw new Error("Pick up or down.");
	if (target != null && !TARGETS.includes(target)) throw new Error("Pick one of the targets.");
	if (!isOpen(day, now)) throw new Error("The market is closed.");
	if (day.trades.some((t) => t.playerId === playerId && t.closedAt === void 0)) throw new Error("Close your trade first.");
	const tick = tickAt(day, now);
	const id = day.day * 1e4 + day.trades.length;
	day.trades.push({
		id,
		playerId,
		name,
		side,
		amount,
		target: target ?? void 0,
		price: day.prices[tick],
		openedAt: tick
	});
}
/** Call `settle` first. Returns the trade, with what to pay in `won`. */
function close(day, playerId, id, now) {
	const trade = day.trades.find((t) => t.id === id && t.playerId === playerId && t.closedAt === void 0);
	if (!trade || !isOpen(day, now)) throw new Error("This trade is already closed.");
	finish$1(day, trade, tickAt(day, now));
	return trade;
}
/** What a player may see: never the prices to come. */
function view$2(day, before, playerId, now) {
	const show = ({ playerId: id, ...trade }) => ({
		...trade,
		target: id === playerId ? trade.target : void 0,
		mine: id === playerId
	});
	const openAt = day.day * DAY_MS;
	return {
		serverNow: now,
		day: day.day,
		openAt,
		closeAt: openAt + OPEN_MS,
		nextAt: openAt + DAY_MS,
		prices: day.prices.slice(0, tickAt(day, now) + 1),
		trades: day.trades.map(show),
		yesterday: before?.trades.map(show).filter((t) => t.mine) ?? []
	};
}
// new-games/shack-street/milestones.ts
var goal$1 = (of, need, tier, title, detail) => ({
	id: `street-${of}-${need}`,
	tier,
	title,
	detail,
	of,
	need
});
/**
* How hard they are, for someone who holds on until they get there: about 1 trade in 2 makes 25%, 1 in 3 makes 50%, 1 in 6 doubles, and
* 1 in 23 triples. 1 in 3 is won at the bell, and 7 wins in a row take about 45 trades with "Auto +10%".
*/
var MILESTONES$1 = [
	goal$1("gain", 25, "uncommon", "Stonks", "Sell at +25% or better"),
	goal$1("gain", 50, "uncommon", "Bull Run", "Sell at +50% or better"),
	goal$1("short", 25, "rare", "Bear Hug", "Make 25% or more on a short"),
	goal$1("stocks", STOCKS.length, "rare", "Portfolio", `Make money on all ${STOCKS.length} stocks`),
	goal$1("gain", 100, "rare", "Diamond Hands", "Double your coins in one trade"),
	goal$1("bell", 5, "epic", "Closing Bell", "Win 5 trades that you hold until the bell"),
	goal$1("row", 7, "epic", "BK Listened", "Win 7 trades in a row"),
	goal$1("gain", 200, "lore", "Wolf of Shack Street", "Triple your coins in one trade"),
	goal$1("profit", 5e3, "gooner", "Shack Tycoon", "Make 5000 coins with winning trades")
];
/** The last one, for whoever has all the others. It gives this card too. */
var LAST = {
	id: "street-card",
	tier: "crown",
	title: "Peep Card",
	detail: "Reach every Shack Street milestone",
	card: "peep-street"
};
/** Hidden until you find it, like the other secret missions: 500 Goon Coins and a profile picture. */
var SECRET = {
	id: "secret-street",
	title: "Paper Hands",
	detail: "Sold at a loss, then the price doubled before the bell",
	times: 2
};
/** Whole steps, for a bar. */
var have$1 = (goal, progress) => Math.min(goal.need, Math.floor(progress[goal.of]));
/** The ids of everything reached. The server checks this again before it gives anything. */
function reached$1(progress) {
	const done = MILESTONES$1.filter((goal) => have$1(goal, progress) >= goal.need).map((goal) => goal.id);
	return done.length === MILESTONES$1.length ? [...done, LAST.id] : done;
}
// new-games/shack-street/market.ts
var tickerOf = (day) => stockOf(day).ticker;
// new-games/shack-street/record.ts
var fresh$1 = () => ({
	gain: 0,
	short: 0,
	tickers: [],
	bell: 0,
	row: 0,
	streak: 0,
	profit: 0,
	secret: false
});
/** Call once for every trade, when it's paid. */
function count$1(records, day, { playerId, side, amount, won = 0, closedAt }) {
	const mine = records[playerId] ??= fresh$1();
	const profit = won - amount;
	if (profit <= 0) {
		mine.streak = 0;
		return;
	}
	const gain = Math.floor(profit * 100 / amount);
	mine.gain = Math.max(mine.gain, gain);
	if (side === "down") mine.short = Math.max(mine.short, gain);
	if (!mine.tickers.includes(tickerOf(day))) mine.tickers.push(tickerOf(day));
	if (closedAt === 100) mine.bell++;
	mine.row = Math.max(mine.row, ++mine.streak);
	mine.profit += profit;
}
/** Call once a day is over, never before: this looks at what the price did after each sale. */
function over(records, day) {
	for (const { playerId, side, amount, won = 0, closedAt = 100, closedPrice = 0, forced } of day.trades) {
		if (forced || side !== "up" || won >= amount || closedPrice <= 0) continue;
		if (Math.max(0, ...day.prices.slice(closedAt + 1)) >= closedPrice * SECRET.times) (records[playerId] ??= fresh$1()).secret = true;
	}
}
function progressOf$1(records, playerId) {
	const { streak: _, ...mine } = Object.hasOwn(records, playerId) ? records[playerId] : fresh$1();
	return {
		...mine,
		stocks: mine.tickers.length
	};
}
// games/shared/club.ts
var REACTIONS = ["🔥", "💀"];
/** Split the G shares out the jackpot every midnight: this much for the closest pour, the second and the third. */
var SHARES = [
	.5,
	.3,
	.2
];
/** Coins for a place, from 1. Whatever isn't won stays in for the next day. */
var shareOf = (pot, place) => Math.floor(pot * (SHARES[place - 1] ?? 0) + 1e-9);
/** `won` is whether it was a win, a loss, or neither. Losses never set a record. */
function nextRecord(before, score, text, won) {
	const { best, text: bestText, streak, bestStreak } = before ?? {
		best: 0,
		text: "",
		streak: 0,
		bestStreak: 0
	};
	const now = won === void 0 ? streak : won ? streak + 1 : 0;
	const higher = won !== false && score > best;
	return {
		best: higher ? score : best,
		text: higher ? text : bestText,
		streak: now,
		bestStreak: Math.max(bestStreak, now)
	};
}
/** After a bet: only coming out ahead is a win, and getting the bet back changes nothing. */
var betRecord = (before, bet, won, text = `${Number((won / bet).toFixed(2))}x`) => won === bet ? nextRecord(before, 0, "") : nextRecord(before, won / bet, text, won > bet);
/** Share of every slot and Plinko bet that goes in the pot. */
var POT_SHARE = .01;
var dayOf$1 = (now) => new Intl.DateTimeFormat("en-CA", {
	timeZone: "America/Toronto",
	dateStyle: "short"
}).format(now);
/** The Monday of this week in Toronto. */
function weekOf(now) {
	const day = /* @__PURE__ */ new Date(`${dayOf$1(now)}T12:00:00Z`);
	day.setUTCDate(day.getUTCDate() - (day.getUTCDay() + 6) % 7);
	return day.toISOString().slice(0, 10);
}
var newClub = (now) => ({
	week: weekOf(now),
	accounts: [],
	pot: 5e4,
	wins: [],
	nextId: 1
});
var ranked = (club) => club.accounts.filter((a) => a.played).sort((a, b) => b.week - a.week);
/** Call before anything else: starts a new week when it's time. */
function roll(club, now) {
	if (club.week !== weekOf(now)) {
		club.week = weekOf(now);
		const rows = ranked(club);
		const best = rows[0];
		const worst = rows.at(-1);
		club.lastWeek = {
			best: best && best.week > 0 ? best.name : void 0,
			worst: worst && worst.week < 0 ? worst.name : void 0
		};
		for (const account of club.accounts) Object.assign(account, {
			week: 0,
			played: false,
			best: void 0
		});
	}
}
function find(club, playerId) {
	const account = club.accounts.find((a) => a.id === playerId);
	if (!account) throw new Error("Unknown player.");
	return account;
}
/** Throws if they can't pay this. */
function check(club, playerId, cost) {
	const { coins } = find(club, playerId);
	if (coins < cost) throw new Error(`You need ${cost - coins} more coins.`);
}
function move(club, playerId, coins) {
	const account = find(club, playerId);
	account.coins += coins;
	account.week += coins;
	account.played = true;
}
function take(club, playerId, cost) {
	check(club, playerId, cost);
	move(club, playerId, -cost);
}
var pay = (club, playerId, won) => move(club, playerId, won);
/** Call once for every finished bet, lost ones too: keeps the personal bests and win streaks. */
function recordBet(club, playerId, game, bet, won, text) {
	const records = find(club, playerId).records ??= {};
	records[game] = betRecord(records[game], bet, won, text);
}
/** For games without bets. Only a personal best, no streak. */
function recordScore(club, playerId, game, score, text) {
	const records = find(club, playerId).records ??= {};
	records[game] = nextRecord(records[game], score, text);
}
/** Tells everyone about a big win. */
function announce(club, playerId, game, text, won, now) {
	const account = find(club, playerId);
	const win = {
		id: club.nextId++,
		playerId,
		name: account.name,
		game,
		text,
		won,
		at: now,
		reactions: []
	};
	club.wins = [win, ...club.wins].slice(0, 12);
	if (won > (account.best?.won ?? 0)) account.best = win;
}
/** Every slot spin and Plinko drop adds a little to the pot. */
function feedPot(club, bet) {
	club.pot += Math.round(bet * POT_SHARE * 100);
}
/**
* Shares out the pot of a day that is over, and pays it. `players` are the ids `closeDay` gives, best first. What isn't won
* stays in, and if nobody poured the whole pot waits for the next day.
*/
function sharePot(club, day, players, now) {
	const pot = Math.floor(club.pot / 100);
	const shares = players.slice(0, SHARES.length).map((playerId, i) => ({
		playerId,
		name: find(club, playerId).name,
		won: shareOf(pot, i + 1)
	}));
	if (!shares.length) return;
	for (const [i, { playerId, won }] of [...shares.entries()].reverse()) {
		pay(club, playerId, won);
		announce(club, playerId, "Split the G", [
			"1st place",
			"2nd place",
			"3rd place"
		][i], won, now);
		club.pot -= won * 100;
	}
	club.pot += 5e4;
	club.jackpot = {
		day,
		shares
	};
}
/** One reaction each. The same one again takes it back. */
function react(club, playerId, winId, reaction) {
	if (!REACTIONS.includes(reaction)) throw new Error("Unknown reaction.");
	const win = club.wins.find((w) => w.id === winId);
	if (!win) return;
	const before = win.reactions.find((r) => r.playerId === playerId);
	win.reactions = win.reactions.filter((r) => r !== before);
	if (before?.reaction !== reaction) win.reactions.push({
		playerId,
		name: find(club, playerId).name,
		reaction
	});
}
/** What a player may see: only their own balance. */
function view$1(club, playerId, now) {
	const me = find(club, playerId);
	const show = ({ playerId: id, reactions, ...win }) => ({
		...win,
		mine: id === playerId,
		reactions: Object.fromEntries(REACTIONS.map((r) => [r, reactions.filter((x) => x.reaction === r).map((x) => x.playerId === playerId ? "You" : x.name)]))
	});
	return {
		serverNow: now,
		coins: me.coins,
		pot: Math.floor(club.pot / 100),
		jackpot: club.jackpot && {
			day: club.jackpot.day,
			shares: club.jackpot.shares.map(({ playerId: id, name, won }) => ({
				name,
				won,
				mine: id === playerId
			}))
		},
		wins: club.wins.map(show),
		best: me.best && show(me.best),
		records: me.records ?? {},
		week: ranked(club).map((a) => ({
			name: a.name,
			mine: a === me,
			profit: a.week
		})),
		lastWeek: club.lastWeek
	};
}
/** The black line of a fresh pint. The rest, up to the rim, is the head. */
var START = 88.7;
/** How far the thumb can tip the glass, in steps, and in degrees for an average hand. */
var TILT_STEPS = 1e3;
var STEEPEST = 84;
/** Once you let go, the glass stays at your lips this long: the last mouthful. */
var LAST_MOUTHFUL_MS = 180;
/** Not drinking for this long ends the gulp: it's a single one. */
var DRY_MS = 500;
/** Points lost for each 1% of the glass (1.5 mm) you're off by. */
var PENALTY = 4;
var smooth = (from, to, x) => {
	const t = Math.max(0, Math.min(1, (x - from) / (to - from)));
	return t * t * (3 - 2 * t);
};
/** Real pint glasses. All of them hold a pint, but the beer doesn't go down equally fast. Only add at the end: saved gulps point here. */
var LINES = [
	{
		name: "Tulip",
		base: 2.7,
		belly: [
			1.35,
			.04,
			.8
		],
		neck: [
			-.2,
			.8,
			1
		]
	},
	{
		name: "Nonic",
		base: 2.75,
		cone: .95,
		ring: [
			.42,
			.8,
			.075
		]
	},
	{
		name: "Weizen",
		base: 3,
		belly: [
			1.35,
			.25,
			.8
		],
		neck: [
			-.4,
			.8,
			1
		],
		ring: [
			-.7,
			.22,
			.2
		]
	},
	{
		name: "Shaker",
		base: 2.95,
		cone: 1.35
	},
	{
		name: "Craft",
		base: 2.4,
		belly: [
			1.75,
			.28,
			.62
		],
		neck: [
			-.75,
			.68,
			1
		]
	},
	{
		name: "Stein",
		base: 3.5
	},
	{
		name: "Pilsner",
		base: 2.1,
		cone: 2.4
	},
	{
		name: "Becher",
		base: 2.7,
		belly: [
			1.15,
			0,
			.7
		],
		neck: [
			-.6,
			.7,
			1
		]
	}
];
var PINT = 577;
var SLICES = 75;
var SLICE = 15 / SLICES;
var slope = (degrees) => Math.max(.03, Math.tan(degrees * Math.PI / 180));
function createShape({ name, base, cone = 0, belly = [
	0,
	0,
	1
], neck = [
	0,
	0,
	1
], ring = [
	0,
	0,
	1
] }) {
	const line = (t) => base + cone * t + belly[0] * smooth(belly[1], belly[2], t) + neck[0] * smooth(neck[1], neck[2], t) + ring[0] * Math.exp(-(((t - ring[1]) / ring[2]) ** 2));
	const middles = Array.from({ length: SLICES }, (_, i) => (i + .5) / SLICES);
	const size = Math.sqrt(PINT / middles.reduce((sum, t) => sum + Math.PI * line(t) ** 2 * SLICE, 0));
	/** Inside, in cm, that many cm from the bottom. */
	const radiusAt = (cm) => size * line(Math.max(0, Math.min(1, cm / 15)));
	const radii = middles.map((t) => size * line(t));
	/** What fits under each slice, upright. */
	const filled = radii.reduce((all, r) => [...all, all.at(-1) + Math.PI * r * r * SLICE], [0]);
	const lip = radiusAt(15);
	return {
		name,
		radiusAt,
		/** The radius at the rim. */
		lip,
		widest: Math.max(...radii, lip),
		/** For the drawing. */
		numbers: [
			size * base,
			size * cone,
			size * belly[0],
			belly[1],
			belly[2],
			size * neck[0],
			neck[1],
			neck[2],
			size * ring[0],
			ring[1],
			ring[2],
			lip
		],
		volumeOf(level) {
			const at = Math.max(0, Math.min(SLICES, level / 100 * SLICES));
			const i = Math.min(74, Math.floor(at));
			return filled[i] + (filled[i + 1] - filled[i]) * (at - i);
		},
		levelOf(beer) {
			let i = 0;
			while (i < 74 && filled[i + 1] < beer) i++;
			return 100 * (i + (beer - filled[i]) / (filled[i + 1] - filled[i])) / SLICES;
		},
		/** Beer stays level while the glass tips. Finds where its surface is, so that exactly this much beer is under it. */
		surfaceOf(beer, degrees, guess = 7.5) {
			const lean = slope(degrees);
			let middle = guess;
			for (let round = 0; round < 12; round++) {
				let volume = 0;
				let area = 0;
				for (let i = 0; i < SLICES; i++) {
					const r = radii[i];
					const from = ((i + .5) * SLICE - middle) / lean;
					if (from >= r) continue;
					if (from <= -r) {
						volume += Math.PI * r * r * SLICE;
						continue;
					}
					const half = Math.sqrt(r * r - from * from);
					volume += (r * r * Math.acos(from / r) - from * half) * SLICE;
					area += 2 * half / lean * SLICE;
				}
				const change = Math.max(-2, Math.min(2, (beer - volume) / Math.max(4, area)));
				middle += change;
				if (Math.abs(change) < 1e-4) break;
			}
			return middle;
		},
		/** How many mm the beer stands above the rim at your mouth. Under 0, nothing comes out. */
		headOf: (middle, degrees) => 10 * (middle + lip * slope(degrees) - 15) * Math.cos(degrees * Math.PI / 180)
	};
}
var SHAPES = LINES.map(createShape);
/** A number from an older or newer version still gives a glass. */
var shapeAt = (index = 0) => SHAPES[(index % SHAPES.length + SHAPES.length) % SHAPES.length];
/** Every seed drinks a little differently. */
function createGlass(seed, shape = 0) {
	let state = seed >>> 0;
	const random = () => {
		state = state + 0x6d2b79f5 >>> 0;
		let t = state;
		t = Math.imul(t ^ t >>> 15, t | 1);
		t ^= t + Math.imul(t ^ t >>> 7, t | 61);
		return ((t ^ t >>> 14) >>> 0) / 2 ** 32;
	};
	return {
		shape: shapeAt(shape),
		grip: .82 + random() * .4,
		thirst: .85 + random() * .35,
		rhythm: 6.3 + random() * 2.1,
		phase: random() * Math.PI * 2,
		sway: .3 + random() * .5,
		swayRhythm: 2 + random() * 2
	};
}
var newGulp = (shape) => ({
	ticks: 0,
	beer: shape.volumeOf(START),
	level: START,
	middle: START / 100 * 15,
	foam: 15 * (1 - START / 100),
	angle: 0,
	flow: 0,
	drank: 0,
	shirt: 0,
	breath: 0,
	dry: 0,
	over: false
});
/** How far the glass goes for that tilt, in degrees. */
var angleFor = (glass, tilt) => Math.min(STEEPEST, tilt / TILT_STEPS * 80 * glass.grip);
/** Moves on by one tick. `tilt` is from 0 (let go) to TILT_STEPS. */
function step(glass, gulp, tilt) {
	if (gulp.over) return;
	const { shape } = glass;
	const dt = .02;
	const t = ++gulp.ticks * dt;
	if (gulp.letGo !== void 0) gulp.letGo += 20;
	else if (tilt === 0 && gulp.drank > 0) gulp.letGo = 0;
	if (gulp.letGo === void 0) gulp.angle += (angleFor(glass, tilt) - gulp.angle) * (1 - Math.exp(-.125));
	else if (gulp.letGo > LAST_MOUTHFUL_MS) gulp.angle *= Math.exp(-.02 / .3);
	const hand = gulp.drank > 0 ? glass.sway * Math.sin(glass.swayRhythm * t + glass.phase) : 0;
	const angle = Math.max(0, gulp.angle + hand);
	gulp.middle = shape.surfaceOf(gulp.beer, angle, gulp.middle);
	const head = shape.headOf(gulp.middle, angle);
	const run = head > 0 ? 1.8 * head ** 1.5 * glass.thirst * (.75 + .25 * Math.sin(glass.rhythm * t)) : 0;
	gulp.flow = Math.min(gulp.beer / dt, run);
	gulp.beer -= gulp.flow * dt;
	gulp.drank += gulp.flow * dt;
	gulp.level = shape.levelOf(gulp.beer);
	gulp.foam = Math.max(.5, gulp.foam - gulp.flow * dt * .003);
	gulp.shirt += Math.max(0, gulp.flow - 60) * dt;
	if (gulp.drank > 0) {
		gulp.breath += 20;
		gulp.dry = gulp.flow > 0 ? 0 : gulp.dry + 20;
		if (gulp.breath >= 7e3 || gulp.dry >= DRY_MS) gulp.letGo ??= 0;
	}
	gulp.over = gulp.letGo !== void 0 && gulp.letGo > LAST_MOUTHFUL_MS && gulp.flow === 0;
}
function verdictOf({ level, shirt }) {
	const offBy = Math.round((level - 62) * 100) / 100;
	return {
		score: Math.max(0, Math.round((100 - Math.abs(offBy) * PENALTY) * 100) / 100),
		offBy,
		shirt: Math.round(shirt)
	};
}
/** Plays the whole gulp again. After the last tilt, the glass goes down by itself. */
function judge(seed, tilts, shape = 0) {
	const fine = (tilt) => Number.isInteger(tilt) && tilt >= 0 && tilt <= 1e3;
	if (!Array.isArray(tilts) || !tilts.length || tilts.length > 1500 || !tilts.every(fine)) throw new Error("That gulp didn't count. Try again.");
	const glass = createGlass(seed, shape);
	const gulp = newGulp(glass.shape);
	for (const tilt of tilts) step(glass, gulp, tilt);
	if (!gulp.drank) throw new Error("You haven't had a drop yet.");
	while (!gulp.over) step(glass, gulp, 0);
	return verdictOf(gulp);
}
// new-games/split-the-g/server.ts
var ZONE = "America/Toronto";
/** The date in Toronto, such as 2026-12-22. */
var dayOf = (now) => new Intl.DateTimeFormat("en-CA", {
	timeZone: ZONE,
	dateStyle: "short"
}).format(now);
/** The next midnight in Toronto, summer or winter time. */
function resetsAt(now) {
	const [y, m, d] = dayOf(now).split("-").map(Number);
	const midnight = Date.UTC(y, m - 1, d + 1);
	const hourIn = new Intl.DateTimeFormat("en-CA", {
		timeZone: ZONE,
		hour: "numeric",
		hourCycle: "h23"
	});
	const summer = midnight + 144e5;
	return Number(hourIn.format(summer)) === 0 ? summer : midnight + 18e6;
}
/** Everyone gets the same glass, and another one the next day. */
var glassOf = (day) => Math.round(Date.parse(day) / 864e5) % SHAPES.length;
/** One pint a day each, or as many as you like with `redo`: the last one counts. `id` and `seed` are only used for a new one. */
function start(day, playerId, name, id, seed, now, redo = false, wanted) {
	const before = day.pours.find((p) => p.playerId === playerId && p.rules === 5)?.shape;
	const chosen = redo && wanted != null;
	if (chosen && !(Number.isInteger(wanted) && wanted >= 0 && wanted < SHAPES.length)) throw new Error("We don't have that glass.");
	const shape = chosen ? wanted : redo && before !== void 0 ? (before + 1) % SHAPES.length : glassOf(day.key);
	if (redo) day.pours = day.pours.filter((p) => p.playerId !== playerId || p.rules !== 5 || !p.verdict && (!chosen || p.shape === wanted));
	let pour = day.pours.find((p) => p.playerId === playerId && p.rules === 5);
	if (pour?.verdict) throw new Error("You already drank today's pint. Come back tomorrow!");
	if (!pour) {
		pour = {
			id,
			playerId,
			name,
			seed,
			startedAt: now,
			rules: 5,
			shape
		};
		day.pours.push(pour);
	}
	return {
		id: pour.id,
		seed: pour.seed,
		shape: pour.shape ?? 0
	};
}
/** Pass today and yesterday, so a gulp that runs past midnight still counts for its own day. */
function finish(days, playerId, id, tilts, now) {
	const pour = days.flatMap((d) => d.closed ? [] : d.pours).find((p) => p.id === id && p.playerId === playerId);
	if (!pour) throw new Error("That pint is gone. Start a new one.");
	if (pour.verdict) return pour.verdict;
	const verdict = judge(pour.seed, tilts, pour.shape);
	if (tilts.length * 20 > now - pour.startedAt) throw new Error("That gulp took longer than possible.");
	pour.verdict = verdict;
	return verdict;
}
function ranking(day) {
	return (day?.pours ?? []).flatMap((p) => p.verdict && p.rules === 5 ? [{
		...p,
		verdict: p.verdict
	}] : []).sort((a, b) => b.verdict.score - a.verdict.score || Math.abs(a.verdict.offBy) - Math.abs(b.verdict.offBy));
}
/**
* Closes a day that is over. Gives the ids of who drank, closest first, only the first time. Pass them to `sharePot`.
* A hopeless gulp (0%) wins nothing.
*/
function closeDay(day, now) {
	if (day.closed || dayOf(now - 12e4) <= day.key) return;
	day.closed = true;
	return ranking(day).flatMap((p) => p.verdict.score > 0 ? [p.playerId] : []);
}
function view(today, yesterday, playerId, now, redo = false) {
	const best = ranking(yesterday)[0];
	const done = ranking(today);
	const played = done.some((p) => p.playerId === playerId);
	return {
		day: today.key,
		redo,
		shape: done.find((p) => p.playerId === playerId)?.shape ?? glassOf(today.key),
		serverNow: now,
		resetsAt: resetsAt(now),
		poured: done.length,
		board: played ? done.map((p) => ({
			...p.verdict,
			name: p.name,
			mine: p.playerId === playerId
		})) : [],
		champion: best && {
			name: best.name,
			score: best.verdict.score
		}
	};
}
// new-games/split-the-g/milestones.ts
var goal = (of, need, tier, title, detail) => ({
	id: `split-${of}-${need}`,
	tier,
	title,
	detail,
	of,
	need
});
/** There's one pint a day, so these are days, not hundreds of tries. */
var MILESTONES = [
	goal("pints", 1, "uncommon", "First Round", "Drink a pint"),
	goal("best", 80, "uncommon", "Not Bad", "Score 80%"),
	goal("pints", 7, "rare", "The Regular", "Drink 7 pints"),
	goal("best", 95, "rare", "So Close", "Score 95%"),
	goal("shares", 3, "rare", "Round on Me", "Win a share of the jackpot 3 times"),
	goal("row", 7, "epic", "Open Tab", "Drink your pint 7 days in a row"),
	goal("best", 99, "epic", "Split It!", "Score 99%"),
	goal("shapes", SHAPES.length, "lore", "Glass Collector", `Drink from all ${SHAPES.length} glasses`),
	goal("splits", 5, "gooner", "Master of the G", "Score 99% 5 times")
];
/** Whole steps, for a bar. */
var have = (goal, progress) => Math.min(goal.need, Math.floor(progress[goal.of]));
/** The ids of everything reached. The server checks this again before it gives anything. */
var reached = (progress) => MILESTONES.filter((goal) => have(goal, progress) >= goal.need).map((goal) => goal.id);
// new-games/split-the-g/record.ts
var fresh = () => ({
	pints: 0,
	best: 0,
	splits: 0,
	row: 0,
	shares: 0,
	glasses: [],
	secret: false,
	last: 0,
	streak: 0
});
var of = (records, playerId) => records[playerId] ??= fresh();
var dayNumber = (day) => Math.round(Date.parse(day) / 864e5);
/** Call once for every finished pint. `day` is the day it belongs to, such as 2026-12-23. */
function count(records, playerId, day, shape, { score, offBy, shirt }) {
	const mine = of(records, playerId);
	const today = dayNumber(day);
	mine.pints++;
	mine.best = Math.max(mine.best, score);
	if (score >= 99) mine.splits++;
	if (!mine.glasses.includes(shape)) mine.glasses.push(shape);
	if (today !== mine.last) mine.streak = today === mine.last + 1 ? mine.streak + 1 : 1;
	mine.last = today;
	mine.row = Math.max(mine.row, mine.streak);
	const glass = shapeAt(shape);
	if (shirt > (glass.volumeOf(88.7) - glass.volumeOf(62 + offBy)) / 2) mine.secret = true;
}
/** Call for everyone who got a part of the jackpot. */
var share = (records, playerId) => void of(records, playerId).shares++;
/** `day` is today. `before` is a best from when nothing else was counted yet. */
function progressOf(records, playerId, day, before = 0) {
	const today = dayNumber(day);
	const { last, ...mine } = Object.hasOwn(records, playerId) ? records[playerId] : fresh();
	return {
		...mine,
		streak: last >= today - 1 ? mine.streak : 0,
		drank: last >= today,
		best: Math.max(mine.best, before),
		shapes: mine.glasses.length
	};
}
// new-games/server.ts
/** New players get this, and whoever has less gets back to it once a day, so nobody is stuck at 0. */
var START_COINS = 1e3;
/** Results kept for each player, to answer a phone that asks again. */
var KEPT_RESULTS = 100;
var SAVE_MS = 1e3;
/** Bongaroo was called Plinko: scores and wins saved under that name move along. */
function renamed(saved) {
	const wins = [...saved.club.wins];
	for (const { records, best } of saved.club.accounts) {
		if (best) wins.push(best);
		if (!records?.Plinko) continue;
		records.Bongaroo ??= records.Plinko;
		delete records.Plinko;
	}
	for (const win of wins) if (win.game === "Plinko") win.game = "Bongaroo";
	return saved;
}
function load(file, now) {
	const fresh = {
		club: newClub(now),
		topUps: {},
		pints: [],
		paidBets: [],
		air: newAir(),
		street: {},
		roo: {},
		blow: {},
		split: {},
		drops: [],
		spins: []
	};
	if (!file) return fresh;
	try {
		return renamed({
			...fresh,
			...JSON.parse(readFileSync(file, "utf8"))
		});
	} catch (e) {
		if (e.code === "ENOENT") return fresh;
		throw new Error(`Can't read ${file}. Fix it, or delete it to start over.`, { cause: e });
	}
}
/** The games by their address, and the names their records are kept under. */
var TITLES = {
	"split-the-g": "Split the G",
	"nullo-crash": "Nullo Crash",
	"blow-the-shack": "Blow the Shack",
	"shack-street": "Shack Street",
	bongaroo: "Bongaroo"
};
/** Coins the house adds to the jackpot for every finished pint, since a pint is free. The other games add a share of each bet. */
var PINT_ADDS = 10;
function createGames({ file, clock = Date.now, random = () => randomInt(2 ** 32) / 2 ** 32, redo = false } = {}) {
	const saved = load(file, clock());
	const bank = saved.club;
	let written = JSON.stringify(saved);
	/** Everything goes in one file at once, so coins and results always match. */
	function save() {
		const text = JSON.stringify(saved);
		if (!file || text === written) return;
		try {
			writeFileSync(`${file}.new`, text);
			renameSync(`${file}.new`, file);
			written = text;
		} catch (e) {
			console.error(`Couldn't save the games: ${e.message}`);
		}
	}
	if (file) setInterval(save, SAVE_MS).unref();
	function join(id) {
		const now = clock();
		roll(bank, now);
		const today = dayOf(now);
		let account = bank.accounts.find((a) => a.id === id);
		if (!account) {
			account = {
				id,
				name: `Guest ${bank.accounts.length + 1}`,
				coins: START_COINS,
				week: 0,
				played: false
			};
			bank.accounts.push(account);
		} else if (saved.topUps[id] !== today) account.coins = Math.max(account.coins, START_COINS);
		saved.topUps[id] = today;
		return account;
	}
	/** Tells everyone when a win is at least `min` times the bet. */
	function brag(id, game, bet, won, min, text = `${Number((won / bet).toFixed(1))}x`) {
		if (won >= bet * min) announce(bank, id, game, text, won, clock());
	}
	/** The same id again gives the same result, without running `play`. */
	function once(results, playerId, id, play) {
		if (typeof id !== "string" || !id || id.length > 100) throw new Error("That play has no id.");
		const key = `${playerId} ${id}`;
		const before = results.find(([k]) => k === key);
		if (before) return before[1];
		const result = play();
		results.push([key, result]);
		const mine = results.filter(([k]) => k.startsWith(`${playerId} `));
		if (mine.length > KEPT_RESULTS) results.splice(results.indexOf(mine[0]), 1);
		return result;
	}
	function daysNow() {
		const now = clock();
		const key = dayOf(now);
		if (saved.pints[0]?.key !== key) saved.pints.unshift({
			key,
			pours: []
		});
		for (const day of saved.pints) {
			const players = closeDay(day, now);
			if (!players) continue;
			sharePot(bank, day.key, players, now);
			if (players.length) {
				for (const { playerId, won } of bank.jackpot.shares) if (won) share(saved.split, playerId);
			}
		}
		saved.pints = saved.pints.filter((day, i) => i < 2 || !day.closed);
		const noon = Date.parse(`${key}T12:00:00Z`);
		const yesterday = (/* @__PURE__ */ new Date(noon - 864e5)).toISOString().slice(0, 10);
		return {
			now,
			today: saved.pints[0],
			yesterday: saved.pints.find((d) => d.key === yesterday)
		};
	}
	function payBets(round, now) {
		for (const bet of round ? finished(round, now) : []) {
			if (saved.paidBets.includes(bet.playerId)) continue;
			saved.paidBets.push(bet.playerId);
			recordBet(bank, bet.playerId, "Nullo Crash", bet.amount, bet.won ?? 0);
			feedPot(bank, bet.amount);
			if (bet.won === void 0) continue;
			pay(bank, bet.playerId, bet.won);
			out(saved.air, round.id, bet.playerId, bet.cashedAt, now);
			brag(bet.playerId, "Nullo Crash", bet.amount, bet.won, 5);
		}
	}
	function roundNow() {
		const now = clock();
		const last = saved.round;
		const round = (redo ? advanceHeld : advance)(last, now, random);
		payBets(last, now);
		if (round.id !== last?.id) {
			saved.paidBets = [];
			if (last) over$1(saved.air, last);
		}
		saved.round = round;
		open$1(saved.air, round, weekOf(now), now);
		return {
			round,
			now
		};
	}
	function payTrades(day, trades) {
		for (const trade of trades) {
			const { playerId, amount, won = 0 } = trade;
			count$1(saved.street, day, trade);
			pay(bank, playerId, won);
			const text = `+${Math.round((won / amount - 1) * 100)}%`;
			recordBet(bank, playerId, "Shack Street", amount, won, text);
			feedPot(bank, amount);
			brag(playerId, "Shack Street", amount, won, 1.5, text);
		}
	}
	function marketNow() {
		const now = clock();
		const today = dayOf$2(now);
		if (saved.market && saved.market.day !== today) {
			payTrades(saved.market.day, settle(saved.market, now));
			over(saved.street, saved.market);
			saved.marketBefore = saved.market;
			saved.market = void 0;
		}
		const day = saved.market ??= {
			day: today,
			prices: drawPrices(random),
			trades: []
		};
		payTrades(today, settle(day, now));
		return {
			day,
			now
		};
	}
	/** Their best in one game, from the club. It's older than the milestones. */
	const bestOf = (playerId, game) => bank.accounts.find((a) => a.id === playerId)?.records?.[TITLES[game]]?.best ?? 0;
	const blowOf = (playerId) => progressOf$3(saved.blow, playerId, bestOf(playerId, "blow-the-shack"));
	function splitOf(playerId) {
		const { today } = daysNow();
		return progressOf(saved.split, playerId, today.key, bestOf(playerId, "split-the-g"));
	}
	const games = {
		club: (me) => {
			const state = () => {
				daysNow();
				return view$1(bank, me.id, clock());
			};
			return {
				state,
				react(winId, reaction) {
					react(bank, me.id, winId, reaction);
					return state();
				}
			};
		},
		/** Who's best in each game, for the tiles of the games page. */
		leaders: (me) => ({ all: () => Object.fromEntries(Object.entries(TITLES).map(([id, title]) => [id, bank.accounts.map((account) => ({
			name: account.name,
			mine: account.id === me.id,
			best: 0,
			text: "",
			...account.records?.[title]
		})).filter(({ best }) => best > 0).sort((a, b) => b.best - a.best).slice(0, 20).map(({ name, mine, text }) => ({
			name,
			mine,
			text
		}))])) }),
		"split-the-g": (me) => {
			const state = () => {
				const { now, today, yesterday } = daysNow();
				return view(today, yesterday, me.id, now, redo);
			};
			return {
				state,
				progress: () => splitOf(me.id),
				start(shape) {
					const { now, today } = daysNow();
					return start(today, me.id, me.name, randomUUID(), Math.floor(random() * 2 ** 32), now, redo, shape);
				},
				finish(id, tilts) {
					const { now } = daysNow();
					const again = saved.pints.some((day) => day.pours.some((pour) => pour.id === id && pour.verdict));
					const verdict = finish(saved.pints, me.id, id, tilts, now);
					const { score } = verdict;
					if (!again) {
						feedPot(bank, PINT_ADDS / POT_SHARE);
						const day = saved.pints.find((d) => d.pours.some((pour) => pour.id === id));
						count(saved.split, me.id, day.key, day.pours.find((pour) => pour.id === id).shape ?? 0, verdict);
					}
					recordScore(bank, me.id, "Split the G", score, `${score.toFixed(2)}%`);
					return state();
				}
			};
		},
		"nullo-crash": (me) => {
			const state = () => {
				const { round, now } = roundNow();
				return {
					...view$3(round, me.id, now),
					...view$4(saved.air, me.id, now)
				};
			};
			const crew$2 = () => crew(saved.air, me.id);
			return {
				state,
				bet(roundId, amount) {
					const { round, now } = roundNow();
					if (!round.bets.some((b) => b.playerId === me.id)) {
						check(bank, me.id, amount);
						placeBet(round, me.id, me.name, roundId, amount, now);
						take(bank, me.id, amount);
					}
					return state();
				},
				cashOut(roundId) {
					const { round, now } = roundNow();
					cashOut(round, me.id, roundId, now);
					payBets(round, now);
					return state();
				},
				launch(height, real) {
					if (!redo) throw new Error("Only while testing.");
					const { round, now } = roundNow();
					launch(round, now, height, real === true);
					return state();
				},
				cheer(emoji) {
					const { round, now } = roundNow();
					cheer(round, me.id, me.name, emoji, now);
				},
				crew: crew$2,
				pump(roundId, count) {
					const { round, now } = roundNow();
					pump(saved.air, round, me.id, roundId, count, now);
				},
				land(roundId, x) {
					const { now } = roundNow();
					land(saved.air, me.id, me.name, roundId, x, now);
					return crew$2();
				},
				meet(roundId, friend) {
					const { round, now } = roundNow();
					meet(saved.air, round, me.id, roundId, friend, now);
					return crew$2();
				}
			};
		},
		bongaroo: (me) => ({
			progress: () => progressOf$2(saved.roo, me.id),
			drop: (id, bet) => once(saved.drops, me.id, id, () => {
				const result = drop(bet, random);
				take(bank, me.id, bet);
				pay(bank, me.id, result.won);
				recordBet(bank, me.id, "Bongaroo", bet, result.won);
				brag(me.id, "Bongaroo", bet, result.won, 6);
				count$2(saved.roo, me.id, bet, result);
				feedPot(bank, bet);
				return result;
			})
		}),
		"blow-the-shack": (me) => ({
			progress: () => blowOf(me.id),
			spin: (id, bet, buy) => once(saved.spins, me.id, id, () => {
				if (buy != null && typeof buy !== "string") throw new Error("Unknown bonus.");
				const result = spin(bet, random, buy);
				const cost = costOf(bet, buy);
				take(bank, me.id, cost);
				pay(bank, me.id, result.won);
				recordBet(bank, me.id, "Blow the Shack", cost, result.won);
				brag(me.id, "Blow the Shack", cost, result.won, buy ? 2 : 10);
				count$3(saved.blow, me.id, cost, result);
				feedPot(bank, cost);
				return result;
			})
		}),
		"shack-street": (me) => {
			const state = () => {
				const { day, now } = marketNow();
				return view$2(day, saved.marketBefore, me.id, now);
			};
			return {
				state,
				progress() {
					marketNow();
					return progressOf$1(saved.street, me.id);
				},
				open(side, amount, target) {
					const { day, now } = marketNow();
					check(bank, me.id, amount);
					open(day, me.id, me.name, side, amount, now, target);
					take(bank, me.id, amount);
					return state();
				},
				close(id) {
					const { day, now } = marketNow();
					payTrades(day.day, [close(day, me.id, id, now)]);
					return state();
				}
			};
		}
	};
	return {
		save,
		/** What a player did in Nullo Crash, and the milestones they reached: for the player's collection, and to check a claim. */
		crashProgress(playerId) {
			roundNow();
			const { met, secret } = crew(saved.air, playerId);
			const progress = {
				best: bank.accounts.find((a) => a.id === playerId)?.records?.[TITLES["nullo-crash"]]?.best ?? 0,
				met: Object.keys(met).length,
				secret
			};
			return {
				...progress,
				reached: reached$3(progress)
			};
		},
		/** The same for Shack Street. */
		streetProgress(playerId) {
			marketNow();
			const progress = progressOf$1(saved.street, playerId);
			return {
				...progress,
				reached: reached$1(progress)
			};
		},
		/** The same for Bongaroo. */
		rooProgress(playerId) {
			const progress = progressOf$2(saved.roo, playerId);
			return {
				...progress,
				reached: reached$2(progress)
			};
		},
		/** The same for Blow the Shack. */
		blowProgress(playerId) {
			const progress = blowOf(playerId);
			return {
				...progress,
				reached: reached$4(progress)
			};
		},
		/** The same for Split the G. */
		splitProgress(playerId) {
			const progress = splitOf(playerId);
			return {
				...progress,
				reached: reached(progress)
			};
		},
		/** Runs from start to end without waiting for anything, so two calls can never mix. */
		handle(playerId, game, call, args) {
			const me = join(playerId);
			const api = Object.hasOwn(games, game) ? games[game](me) : {};
			if (!Object.hasOwn(api, call) || !Array.isArray(args)) throw new Error("Unknown call");
			return api[call](...args) ?? null;
		}
	};
}
export { createGames };
