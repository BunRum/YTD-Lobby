import { findUnit, Services } from "@yuri/universal";
import { EquipEnum, LobbyRemotes, SummonUnitEnum } from "shared/Networking/remotes";
import { bs } from "./BannerSystem";
import { CollectionService, HttpService } from "@rbxts/services";
import Log from "@rbxts/log/out";
import { Roller } from "./BannerSystem/RollApi";

LobbyRemotes.Server.Get("changeTitle").Connect((Player, requestedTitle) => {
	Services.Get("save")
		.Server()
		.UpdatePlayerData(Player, (Data) => {
			if (requestedTitle !== undefined) {
				const ownsTitle = Data.Inventory.Titles.some((T) => T.titleId === requestedTitle);

				if (ownsTitle) {
					Data.currentTitle = requestedTitle;
				}
			} else {
				Data.currentTitle = undefined;
			}

			return Data;
		});
});

LobbyRemotes.Server.Get("equipUnit").Connect((player, unitUniqueId, equipType) => {
	Services.Get("save")
		.Server()
		.UpdatePlayerData(player, (data) => {
			if (equipType === EquipEnum.Equip) {
				if (data.EquippedTeam.size() >= 6) {
					return data;
				}

				const ownsUnit = data.Units.some((unit) => unit.uniqueId === unitUniqueId);

				if (!ownsUnit) {
					return data;
				}

				const alreadyEquipped = data.EquippedTeam.includes(unitUniqueId);

				if (!alreadyEquipped) {
					data.EquippedTeam.push(unitUniqueId);
				}
			} else {
				const index = data.EquippedTeam.indexOf(unitUniqueId);

				if (index !== -1) {
					data.EquippedTeam.remove(index);
				}
			}

			return data;
		});
});

const MULTI_SIZE = 10;
LobbyRemotes.Server.Get("SummonUnit").SetCallback((Player, summonType, BannerId) => {
	Log.Info(
		"HANDLE SUMMON for Player: {Player}, summonType: {summonType}, BannerId: {BannerId}",
		Player,
		summonType,
		BannerId,
	);
	const Banner = bs.getActiveBanner(BannerId);
	if (Banner) {
		const summonAmount = summonType === SummonUnitEnum.Single ? 1 : MULTI_SIZE;

		const pulledUnits: UnitSaveDataType[] = [];

		const rollerInst = new Roller(Banner.UnitPool.Pool, Banner.UnitPool.Featured, {});

		for (let i = 0; i < summonAmount; i++) {
			const randUnit = rollerInst.RollUnit();

			if (!findUnit(randUnit)) {
				warn("how? (roll unit broke and returned -1)");
			}

			pulledUnits.push({
				unitId: randUnit,
				uniqueId: HttpService.GenerateGUID(),
				unitLevel: 0,
				Trait: Unit.Trait.None,
				unitExp: 0,
				obtainedAt: os.time(),
			});
		}

		Services.Get("save")
			.Server()
			.UpdatePlayerData(Player, (Data) => {
				Data.Units = [...Data.Units, ...pulledUnits];

				return Data;
			});

		return pulledUnits;
	}
});

LobbyRemotes.Server.Get("getzoneparts").SetCallback((plr) => {
	return CollectionService.GetTagged("Zone");
});
