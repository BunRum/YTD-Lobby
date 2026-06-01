import Net from "@rbxts/net/out";
import NetDefinitions from "@rbxts/net/out/definitions";

export const LobbyRemotes = Net.CreateDefinitions({
	BannerUpdate: Net.Definitions.ServerToClientEvent<[Banners: BannerType[]]>(),
	RequstBanners: NetDefinitions.ServerAsyncFunction<() => BannerType[] | undefined>()
});
