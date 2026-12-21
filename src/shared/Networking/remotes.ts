import Net from "@rbxts/net/out";
import NetDefinitions from "@rbxts/net/out/definitions";
import { ActiveBanner } from "server/BannerSystem/BannerShared";

export const enum EquipEnum {
	Equip,
	Unequip,
}

export const enum SummonUnitEnum {
	Single,
	Multi,
}

export const LobbyRemotes = Net.CreateDefinitions({
	BannerUpdate: Net.Definitions.ServerToClientEvent<[Banners: ActiveBanner[]]>(),
	RequestBanners: NetDefinitions.ServerAsyncFunction<() => ActiveBanner[] | undefined>(),
	changeTitle: NetDefinitions.ClientToServerEvent<[titleId?: number]>(),
	equipUnit: NetDefinitions.ClientToServerEvent<[Unit_uniqueId: string, type: EquipEnum]>(),
	SummonUnit:
		NetDefinitions.ServerAsyncFunction<
			(summonAmount: SummonUnitEnum, requestedBannerId: string) => { unitId: number }[] | undefined
			>(),
	getzoneparts: NetDefinitions.ServerAsyncFunction<() => Instance[]>(),
	PlayRequest: NetDefinitions.ClientToServerEvent<[actId: number, Stage: number]>()
});
