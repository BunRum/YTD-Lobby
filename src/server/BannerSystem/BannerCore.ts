import { MessagingService } from "@rbxts/services";
import { LobbyRemotes } from "shared/Networking/remotes";
import {
	BANNER_TOPIC,
	BANNER_CLAIM_TOPIC,
	SERVER_PING_TOPIC,
	type PingRequest,
	type PongResponse,
	BANNER_STORE,
	BANNER_KEY,
	type GlobalData,
	type BannerClaimMessage,
	ActiveBanner,
} from "./BannerShared";
import { BannerWriter } from "./BannerWriter";

export class BannerCore {
	isWriter: boolean = false;
	Writer?: BannerWriter;
	BannerUpdate?: RBXScriptConnection;
	BannerClaim?: RBXScriptConnection;
	ServerPing?: RBXScriptConnection;
	cachedBanners: ActiveBanner[] = [];

	Start() {
		this.onStart();
		game.BindToClose(() => {
			if (this.isWriter) {
				this.Writer?.onShutdown();
			}
		});
	}

	private onStart() {
		this.tryClaim();

		if (!this.isWriter) {
			this.LoadInitialState();
			this.Subscribe();
		}

		LobbyRemotes.Server.Get("RequestBanners").SetCallback((Player) => {
			return this.cachedBanners;
		});
	}

	Unsubscribe() {
		this.BannerClaim?.Disconnect();
		this.BannerUpdate?.Disconnect();
		this.ServerPing?.Disconnect();

		this.BannerClaim = undefined;
		this.BannerUpdate = undefined;
		this.ServerPing = undefined;
	}

	Subscribe() {
		if (!this.isWriter) {
			if (this.BannerUpdate === undefined)
				try {
					this.BannerUpdate = MessagingService.SubscribeAsync(BANNER_TOPIC, (msg) =>
						this.updateBannersWith(msg.Data as ActiveBanner[]),
					);
				} catch (e) {}

			if (this.BannerClaim === undefined)
				try {
					this.BannerClaim = MessagingService.SubscribeAsync(BANNER_CLAIM_TOPIC, (msg) => {
						const msgData = msg.Data as BannerClaimMessage;
						if (msgData.chosenJobId === game.JobId) this.tryClaim();
					});
				} catch (e) {}

			if (this.ServerPing === undefined)
				try {
					this.ServerPing = MessagingService.SubscribeAsync(SERVER_PING_TOPIC, (msg) => {
						const pingData = msg.Data as PingRequest;
						try {
							MessagingService.PublishAsync(pingData.PongTopic, { JobId: game.JobId } as PongResponse);
						} catch (e) {}
					});
				} catch (e) {}
		}
	}

	updateBannersWith(Banners: ActiveBanner[]) {
		this.cachedBanners = Banners;
		this.SendToClients(Banners);
	}

	private LoadInitialState(): ActiveBanner[] {
		try {
			const [data, info] = BANNER_STORE.GetAsync<GlobalData>(BANNER_KEY);
			if (data) {
				const banners = data.Banners;
				this.updateBannersWith(banners);
				return banners;
			}
		} catch (e) {}

		return [];
	}

	tryClaim() {
		try {
			const [result, info] = BANNER_STORE.UpdateAsync(BANNER_KEY, (oldValue) => {
				const current = oldValue as GlobalData | undefined;

				if (!current) {
					return $tuple({
						writerJobId: game.JobId,
						Banners: [],
						expiresAt: os.time() + 60,
					});
				}

				if (current.expiresAt < os.time()) {
					return $tuple({
						...current,
						writerJobId: game.JobId,
						expiresAt: os.time() + 60,
					});
				}

				return $tuple(current);
			});

			const data = result as GlobalData;

			if (data.writerJobId === game.JobId) {
				this.BecomeWriter();
			}
		} catch (e) {
			warn(e);
		}
	}

	BecomeWriter() {
		if (this.isWriter) return;

		this.isWriter = true;
		this.Unsubscribe();

		const banners = this.LoadInitialState();

		this.Writer = new BannerWriter(this, banners);

		this.Writer.onPublish.Connect((payload) => this.updateBannersWith(payload));

		if (banners.size() === 0) {
			this.Writer.PublishRandomBanner();
		}
	}

	SendToClients(bannerPayload: ActiveBanner[]) {
		LobbyRemotes.Server.Get("BannerUpdate").SendToAllPlayers(bannerPayload);
	}

	LoseLeadership() {
		this.Writer?.Destroy();
		this.Writer = undefined;
		this.isWriter = false;

		this.LoadInitialState();
		this.Subscribe();
	}

	getActiveBanner(BannerId: string) {
		return this.cachedBanners.find(B => B.BannerId === BannerId);
	}
}
