import { Services } from "@yuri/universal"
import { ZirconFunctionBuilder } from "@yuri/zircon"
import { bs } from "server/BannerSystem"

export const DEFAULT_BANNER: BannerType = {
	BannerName: "What",
	BannerDesc: "Doomed",
	UnitPool: {
		Featured: [1, 2, 3],
		Pool: [1, 2, 3, 4, 5],
	},
	startsAt: 0,
	expiresAt: 0,
};

export const refreshCommandFunc = new ZirconFunctionBuilder("refresh").Bind((context) => {
	bs.Writer?.Publish([DEFAULT_BANNER])
})