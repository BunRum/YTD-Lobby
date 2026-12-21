import { ActiveBanner } from "../BannerShared";

export class BannerBuilder {
	private Product: ActiveBanner = {
		BannerId: "",
		BannerName: "",
		BannerDesc: "",
		UnitPool: {
			Featured: {Left: -1, Middle: -1, Right: -1},
			Pool: [],
		},
		startsAt: 0,
		expiresAt: 0,
		endsAt: 0,
	};

	setId(Id: string) {
		this.Product.BannerId = Id;
	}

	setName(name: string) {
		this.Product.BannerName = name;
	}

	setDescription(desc: string) {
		this.Product.BannerDesc = desc;
	}

	setFeaturedUnits(FUnits: FeaturedUnitsType) {
		this.Product.UnitPool.Featured = FUnits;
	}

	setPool(UnitPool: Array<number>) {
		this.Product.UnitPool.Pool = [...UnitPool];
	}

	addToPool(unitId: number) {
		this.Product.UnitPool.Pool.push(unitId);
	}

	setDuration(seconds: number) {
		const now = os.time();

		this.Product.startsAt = now;
		this.Product.endsAt = now + seconds;

		return this;
	}

	Build() {
		assert(this.Product.BannerName.size() > 0);
		assert(this.Product.UnitPool.Pool.size() > 0);
		assert(this.Product.endsAt > this.Product.startsAt);
		return {
			...this.Product,
		};
	}
}
