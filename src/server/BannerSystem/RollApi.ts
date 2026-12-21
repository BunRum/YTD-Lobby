import { unit } from "@rbxts/rust-classes/out";
import { findUnit } from "@yuri/universal";

type Rates = Array<{ Rarity: Unit.Rarity; Chance: number }>;

const rr: Rates = [
	{ Rarity: Unit.Rarity.Rare, Chance: 43.99 },
	{ Rarity: Unit.Rarity.Epic, Chance: 30 },
	{ Rarity: Unit.Rarity.Legendary, Chance: 24.5 },
	{ Rarity: Unit.Rarity.Fabled, Chance: 1.5 },
	{ Rarity: Unit.Rarity.Secret, Chance: 0.01 },
];
const FABLED_PITY_THRESHOLD = 400;
const LEGENDARY_PITY_THRESHOLD = 50;
const randomEngine = new Random();

export class Roller {
	totalRolled = 0;
	LeftWeight = 1.2;
	MiddleWeight = 1.4;
	RightWeight = 1.2;

	constructor(
		private unitPool: number[],
		private FeaturedUnits: FeaturedUnitsType,
		{ LeftWeight, MidWeight, RightWeight }: { LeftWeight?: number; MidWeight?: number; RightWeight?: number },
	) {
		this.LeftWeight = LeftWeight ?? this.LeftWeight;
		this.MiddleWeight = MidWeight ?? this.MiddleWeight;
		this.RightWeight = RightWeight ?? this.RightWeight;
	}

	RollRarity(): Unit.Rarity {
		this.totalRolled++;

		const reachedFabledPity = this.totalRolled % FABLED_PITY_THRESHOLD === 0;
		const reachedLegendaryPity = this.totalRolled % LEGENDARY_PITY_THRESHOLD === 0;

		if (reachedFabledPity) {
			return Unit.Rarity.Fabled;
		}

		if (reachedLegendaryPity) {
			return Unit.Rarity.Legendary;
		}

		const myRoll = randomEngine.NextInteger(0, 100);

		let acc = 0;

		for (let i = 0; i < rr.size(); i++) {
			const { Rarity, Chance } = rr[i];
			acc += Chance;
			if (myRoll <= acc) {
				return Rarity;
			}
		}

		error("unreachable");
	}

	isUnitFeatured(unitId: number): boolean {
		return (
			this.FeaturedUnits.Left === unitId ||
			this.FeaturedUnits.Middle === unitId ||
			this.FeaturedUnits.Right === unitId
		);
	}

	RollUnit(): number {
		const RolledRarity = this.RollRarity();
		print("RolledRarity:", RolledRarity);
		if (RolledRarity === Unit.Rarity.Fabled) {
			print("FABLED ROLL");
			print("Candidates before filter:");
			for (const id of this.unitPool) {
				print(id, findUnit(id)?.Rarity);
			}
		}

		const candidates: { unitId: number; weight: number }[] = [];

		// normal units
		for (const unitId of this.unitPool) {
			const unit = findUnit(unitId)!;

			if (unit.Rarity !== RolledRarity) continue;
			if (this.isUnitFeatured(unitId)) continue;

			candidates.push({
				unitId,
				weight: 1,
			});
		}

		const leftId = this.FeaturedUnits.Left;
		const midId = this.FeaturedUnits.Middle;
		const rightId = this.FeaturedUnits.Right;

		if (findUnit(leftId)?.Rarity === RolledRarity) {
			candidates.push({ unitId: leftId, weight: 1.2 });
		}

		if (findUnit(midId)?.Rarity === RolledRarity) {
			candidates.push({ unitId: midId, weight: 1.4 });
		}

		if (findUnit(rightId)?.Rarity === RolledRarity) {
			candidates.push({ unitId: rightId, weight: 1.2 });
		}

		// total weight
		const totalWeight = candidates.reduce((sum, c) => sum + c.weight, 0);

		// roll
		let roll = randomEngine.NextNumber(0, totalWeight);

		for (const c of candidates) {
			roll -= c.weight;
			if (roll <= 0) return c.unitId;
		}

		return -1;
	}
}
