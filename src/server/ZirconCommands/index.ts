import { Services } from "@yuri/universal";
import { ZirconFunctionBuilder } from "@yuri/zircon";
import { bs } from "server/BannerSystem";
import { ActiveBanner } from "server/BannerSystem/BannerShared";

export const DEFAULT_BANNER: ActiveBanner = {
	BannerId: "",
	BannerName: "What",
	BannerDesc: "Doomed",
	UnitPool: {
		Featured: { Left: 1, Middle: 2, Right: 3 },
		Pool: [1, 2, 3, 4, 5],
	},
	startsAt: 0,
	endsAt: 0,
	expiresAt: 0,
};

export const refreshCommandFunc = new ZirconFunctionBuilder("refresh").Bind((context) => {
	bs.Writer?.Publish([DEFAULT_BANNER]);
});
