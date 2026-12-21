import { RunService, MessagingService, HttpService, ConfigService } from "@rbxts/services";
import Signal from "@rbxts/signal";

import {
	BANNER_TOPIC,
	BANNER_STORE,
	BANNER_KEY,
	GlobalData,
	BANNER_CLAIM_TOPIC,
	BannerClaimMessage,
	PongResponse,
	SERVER_PONG_TEMPLATE_TOPIC,
	SERVER_PING_TOPIC,
} from "../BannerShared";
import type { BannerCore } from "../BannerCore";
import Log from "@rbxts/log/out";
import { utilities } from "@yuri/universal";
import { createRandomBanner } from "./BannerCreation";

type BannerConfig = {
	Banners: ActiveBanner[];
};

/*
Sometime in the future i assume that there will be multiple banners that require refreshing

in anime vanguards all banners share the reset timer.

should we do the same ?

*/

const LEASE_REFRESH_TIMER = 30;
const BANNER_RESET_TIMER = 10;

type ActiveBanner = BannerType & {
	startsAt: number;
	endsAt: number;
};

export class BannerWriter {
	private elapsedLeaseTimer = 0;
	private heartbeatConnection?: RBXScriptConnection;
	onPublish = new Signal<(payload: ActiveBanner[]) => void>();
	private config = ConfigService.GetConfigAsync();

	private activeBanners: ActiveBanner[] = [];

	constructor(
		private core: BannerCore,
		cachedBanners: ActiveBanner[] = [],
	) {
		this.activeBanners = [...cachedBanners];

		this.heartbeatConnection = RunService.Heartbeat.Connect((dt) => {
			this.Heartbeat(dt);
		});

		this.config.UpdateAvailable.Connect(() => this.configUpdated());
		this.config.GetValueChangedSignal("Banners").Connect((data) => this.bannerConfigChanged(data));
	}

	private Heartbeat(dt: number) {
		this.elapsedLeaseTimer += dt;

		if (this.elapsedLeaseTimer >= LEASE_REFRESH_TIMER) {
			this.elapsedLeaseTimer = 0;
			this.RefreshLease();
		}

		this.RefreshExpiredBanners();
	}

	private RefreshExpiredBanners() {
		const now = os.time();
		let changed = false;

		for (let i = 0; i < this.activeBanners.size(); i++) {
			const banner = this.activeBanners[i];

			if (banner.endsAt <= now) {
				this.activeBanners[i] = {
					...createRandomBanner(),
				};

				changed = true;
			}
		}

		if (changed) {
			this.Publish(this.activeBanners);
		}
	}

	configUpdated() {
		Log.Info("Config has been updated");
		this.config.Refresh();
	}

	bannerConfigChanged(bannerConfig: BannerConfig) {
		// const newBannerConfig = ConfigService.GetConfigAsync().GetValue("Banners") as BannerConfig;
		Log.Info("banner config has been updated {newBannerConfig}", bannerConfig);
		this.Publish(bannerConfig.Banners);
	}

	PublishRandomBanner() {
		const randomBanner = createRandomBanner();
		this.Publish([randomBanner]);
	}

	Publish(bannerPayload: ActiveBanner[]) {
		this.activeBanners = bannerPayload;
		Log.Info("Publish Banners");

		this.SaveBanners(bannerPayload);

		try {
			MessagingService.PublishAsync(BANNER_TOPIC, bannerPayload);
			this.onPublish.Fire(bannerPayload);
		} catch (e) {}
	}

	private RefreshLease() {
		try {
			BANNER_STORE.UpdateAsync(BANNER_KEY, (oldValue) => {
				const current = oldValue as GlobalData | undefined;
				if (!current) return $tuple(oldValue);

				if (current.writerJobId !== game.JobId) {
					task.defer(() => this.core.LoseLeadership());
					return $tuple(current);
				}

				return $tuple({
					...current,
					expiresAt: os.time() + 60,
				});
			});
			return true;
		} catch (err) {
			warn("Failed to refresh lease", err);
			return false;
		}
	}

	private SaveBanners(banners: ActiveBanner[]) {
		try {
			BANNER_STORE.UpdateAsync(BANNER_KEY, (oldValue) => {
				const current = oldValue as GlobalData | undefined;
				if (!current) return $tuple(oldValue);

				if (current.writerJobId !== game.JobId) {
					return $tuple(current);
				}

				return $tuple({
					...current,
					Banners: banners,
				});
			});
			return true;
		} catch (err) {
			warn("Failed to save banners", err);
			return false;
		}
	}

	async AppointNewServer() {
		if (!utilities.isStudio) {
			const RandomServer = await this.GetRandomServer();
			MessagingService.PublishAsync(BANNER_CLAIM_TOPIC, {
				chosenJobId: RandomServer.JobId,
			} as BannerClaimMessage);
			return RandomServer;
		}
	}

	GetRandomServer(): Promise<PongResponse> {
		const PongTopic = SERVER_PONG_TEMPLATE_TOPIC(HttpService.GenerateGUID(false));

		return new Promise((resolve, reject) => {
			let timeoutThread: thread | undefined;
			let sub: RBXScriptConnection | undefined;

			try {
				sub = MessagingService.SubscribeAsync(PongTopic, (msg) => {
					sub?.Disconnect();
					if (timeoutThread) task.cancel(timeoutThread);
					resolve(msg.Data as PongResponse);
				});

				try {
					MessagingService.PublishAsync(SERVER_PING_TOPIC, { PongTopic });
				} catch (pubErr) {
					sub?.Disconnect();
					return reject(pubErr);
				}

				timeoutThread = task.delay(2, () => {
					sub?.Disconnect();
					reject("Timed out");
				});
			} catch (subErr) {
				return reject(subErr);
			}
		});
	}

	async onShutdown() {
		if (!utilities.isStudio) {
			try {
				BANNER_STORE.UpdateAsync(BANNER_KEY, (oldValue, keyInfo) => {
					const current = oldValue as GlobalData | undefined;

					if (!current || current.writerJobId !== game.JobId) return $tuple(current);

					return $tuple({
						...current,
						expiresAt: 0,
					});
				});
			} catch (e) {}
			const PongResponse = await this.AppointNewServer();
		}
	}
	Destroy() {
		this.heartbeatConnection?.Disconnect();
		this.onPublish.Destroy();
	}
}
