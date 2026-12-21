import { DataStoreService } from "@rbxts/services";

export type ActiveBanner = BannerType & {
	startsAt: number;
	endsAt: number;
};

export type GlobalData = {
	Banners: ActiveBanner[];
	writerJobId: string;
	expiresAt: number;
};

export const BANNER_STORE = DataStoreService.GetDataStore("GlobalBannerV1");
export const BANNER_KEY = "SyncServers";
export const BANNER_TOPIC = "GlobalBannerUpdate";

export const BANNER_CLAIM_TOPIC = "GlobalBannerClaim";

export const SERVER_PING_TOPIC = "GlobalPing";
export const SERVER_PONG_TEMPLATE_TOPIC = (id: unknown) => {
	return `GlobalPingResponse-${id}`;
};

export type BannerClaimMessage = {
	chosenJobId: string;
};

export type PingRequest = {
	PongTopic: string;
};

export type PongResponse = {
	JobId: string;
};
