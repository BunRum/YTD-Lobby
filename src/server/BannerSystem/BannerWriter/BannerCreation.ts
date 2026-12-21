import { Database } from "@yuri/universal";
import { BannerBuilder } from "./BannerBuilder";
import { ActiveBanner } from "../BannerShared";
import { HttpService } from "@rbxts/services";

function getAvailablePoolUnits(): ReadonlyArray<UnitDatabaseType> {
	return Database.Units;
}

export function createRandomBanner(): ActiveBanner {
	const newBanner = new BannerBuilder();

	newBanner.setId(HttpService.GenerateGUID());
	newBanner.setDescription("my random banner");
	newBanner.setName("random");

	const availUnits = getAvailablePoolUnits();

	const MythicUnits = availUnits.filter((U) => U.Rarity === Unit.Rarity.Fabled);

	const featured: FeaturedUnitsType = {Left: -1, Middle: -1, Right: -1};

	for (let i = 0; i < 3; i++) {
		const index = math.random(0, MythicUnits.size() - 1);
		const unit = MythicUnits.remove(index);

		if (!unit) throw "Not enough mythic units";

		const Slot = i === 0 ? "Left" : i === 1 ? "Middle" : "Right";
		featured[Slot] = unit.unitId;
	}

	newBanner.setFeaturedUnits(featured);

	newBanner.setPool(getAvailablePoolUnits().map((U) => U.unitId));

	newBanner.setDuration(100);

	return newBanner.Build();
}
