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
} from "./BannerShared";
import type { BannerCore } from "./BannerCore";
import Log from "@rbxts/log/out";
import { utilities } from "@yuri/universal";

type BannerConfig = {
	Banners: BannerType[];
};

/*
Sometime in the future i assume that there will be multiple banners that require refreshing

in anime vanguards all banners share the reset timer. 

should we do the same ?

*/

export class BannerWriter {
	private elapsedLeaseTimer = 0;
	private heartbeatConnection?: RBXScriptConnection;
	onPublish = new Signal<(payload: BannerType[]) => void>();
	private config = ConfigService.GetConfigAsync();

	constructor(private core: BannerCore) {
		this.heartbeatConnection = RunService.Heartbeat.Connect((dt) => {
			this.Heartbeat(dt);
		});

		this.config.UpdateAvailable.Connect(() => this.configUpdated());
		this.config
			.GetValueChangedSignal("Banners")
			.Connect((data) => this.bannerConfigChanged(data));
	}

	private Heartbeat(deltaTime: number) {
		this.elapsedLeaseTimer += deltaTime;
		if (this.elapsedLeaseTimer >= 30) {
			this.elapsedLeaseTimer = 0;
			this.RefreshLease();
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

	Publish(bannerPayload: BannerType[]) {
		Log.Info("Publish Banners");

		const [success, err] = pcall(() => {
			MessagingService.PublishAsync(BANNER_TOPIC, bannerPayload);
		});

		const leaseSuccess = this.RefreshLease(bannerPayload);

		if (success && leaseSuccess) {
			this.onPublish.Fire(bannerPayload);
		}
	}

	RefreshLease(bannerPayload?: BannerType[]) {
		const [success, res, info] = pcall(() =>
			BANNER_STORE.UpdateAsync(BANNER_KEY, (oldValue) => {
				const current = oldValue as GlobalData;

				if (current.writerJobId !== game.JobId) {
					task.defer(() => this.core.LoseLeadership());
					return $tuple(current);
				}

				return $tuple({
					Banners: bannerPayload ? bannerPayload : current.Banners,
					writerJobId: current.writerJobId,
					expiresAt: os.time() + 60,
				});
			}),
		);

		if (!success) {
			warn("Failed to refresh lease");
		}

		return success;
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

			const [subSuccess, subErr] = pcall(() => {
				sub = MessagingService.SubscribeAsync(PongTopic, (msg) => {
					sub?.Disconnect();
					if (timeoutThread) task.cancel(timeoutThread);
					resolve(msg.Data as PongResponse);
				});
			});

			if (!subSuccess) return reject(subErr);

			const [pubSuccess, pubErr] = pcall(() => {
				MessagingService.PublishAsync(SERVER_PING_TOPIC, { PongTopic });
			});

			if (!pubSuccess) {
				sub?.Disconnect();
				return reject(pubErr);
			}

			timeoutThread = task.delay(2, () => {
				sub?.Disconnect();
				reject("Timed out");
			});
		});
	}

	async onShutdown() {
		pcall(() => {
			BANNER_STORE.UpdateAsync(BANNER_KEY, (oldValue, keyInfo) => {
				const current = oldValue as GlobalData | undefined;

				if (!current || current.writerJobId !== game.JobId) return $tuple(current);

				return $tuple({
					...current,
					expiresAt: 0,
				});
			});
		});

		if (!utilities.isStudio) {
			const PongResponse = await this.AppointNewServer();
		}
	}
	Destroy() {
		this.heartbeatConnection?.Disconnect();
		this.onPublish.Destroy();
	}
}
