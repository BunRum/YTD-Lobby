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
} from "./BannerShared";
import { BannerWriter } from "./BannerWriter";

export class BannerCore {
	isWriter: boolean = false;
	Writer?: BannerWriter;
	BannerUpdate?: RBXScriptConnection;
	BannerClaim?: RBXScriptConnection;
	ServerPing?: RBXScriptConnection;
	cachedBanners?: BannerType[];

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

		LobbyRemotes.Server.Get("RequstBanners").SetCallback((Player) => {
			return this.cachedBanners;
		})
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
				pcall(() => {
					this.BannerUpdate = MessagingService.SubscribeAsync(BANNER_TOPIC, (msg) =>
						this.updateBanners(msg.Data as BannerType[]),
					);
				});

			if (this.BannerClaim === undefined)
				pcall(() => {
					this.BannerClaim = MessagingService.SubscribeAsync(BANNER_CLAIM_TOPIC, (msg) => {
						const msgData = msg.Data as BannerClaimMessage;
						if (msgData.chosenJobId === game.JobId) this.tryClaim();
					});
				});

			if (this.ServerPing === undefined)
				pcall(() => {
					this.ServerPing = MessagingService.SubscribeAsync(SERVER_PING_TOPIC, (msg) => {
						const pingData = msg.Data as PingRequest;
						pcall(() => {
							MessagingService.PublishAsync(pingData.PongTopic, { JobId: game.JobId } as PongResponse);
						});
					});
				});
		}
	}

	updateBanners(Banners: BannerType[]) {
		this.cachedBanners = Banners;
		this.SendToClients(Banners);
	}

	LoadInitialState() {
		const [success, data] = pcall(() => BANNER_STORE.GetAsync(BANNER_KEY));

		if (success && data) {
			this.SendToClients((data as GlobalData).Banners);
		}
	}

	tryClaim() {
		const [success, result, info] = pcall(() =>
			BANNER_STORE.UpdateAsync(BANNER_KEY, (oldValue) => {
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
			}),
		);

		if (!success) {
			warn(result);
			return;
		}

		const data = result as GlobalData;

		if (data.writerJobId === game.JobId) {
			this.BecomeWriter();
		}
	}

	BecomeWriter() {
		if (this.isWriter) return;
		this.isWriter = true;
		this.Unsubscribe();
		this.Writer = new BannerWriter(this);
		this.Writer.onPublish.Connect((bannerPayload) => this.updateBanners(bannerPayload))
	}

	SendToClients(bannerPayload: BannerType[]) {
		LobbyRemotes.Server.Get("BannerUpdate").SendToAllPlayers(bannerPayload);
	}
	
	LoseLeadership() {
		this.Writer?.Destroy();
		this.Writer = undefined;
		this.isWriter = false;

		this.LoadInitialState();
		this.Subscribe();
	}
}
