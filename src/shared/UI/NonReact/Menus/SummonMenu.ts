import { LobbyRemotes, SummonUnitEnum } from "shared/Networking/remotes";
import { BaseMenuController } from "../Components/BaseMenuController";
import { CharacterClass, findUnit, Mappings, Services, startOneTimeAnimation } from "@yuri/universal";
import { ActiveBanner } from "server/BannerSystem/BannerShared";
import { returUnitToPool, getUnitFromPool } from "shared/UnitParking";
import { AnimateButton } from "../Components/Button";
import { Make } from "@rbxts/altmake/out";
import { RunService } from "@rbxts/services";
import Object from "@rbxts/object-utils";
import {
	createUnitFrame,
	MakeUnitCamera,
	UNIT_VIEWPORT_CAMERA_DISTANCE,
	UNIT_VIEWPORT_CAMERA_FOV,
} from "../Components/UnitFrame";
import { startOneTimeAnimationForUnit } from "shared/animhelp";

const sideCam = Make("Camera", {
	CFrame: CFrame.fromEulerAnglesYXZ(0, math.rad(180), 0).mul(new CFrame(0, 0.4, UNIT_VIEWPORT_CAMERA_DISTANCE + 1)),
	FieldOfView: UNIT_VIEWPORT_CAMERA_FOV,
});

const mainCam = Make("Camera", {
	CFrame: CFrame.fromEulerAnglesYXZ(0, math.rad(180), 0).mul(new CFrame(0, 0.2, UNIT_VIEWPORT_CAMERA_DISTANCE + 0.4)),
	FieldOfView: UNIT_VIEWPORT_CAMERA_FOV,
});

const unitService = Services.Get("unit");
const normalCam = MakeUnitCamera();

function formatTime(seconds: number) {
	const hours = math.floor(seconds / 3600);
	const minutes = math.floor((seconds % 3600) / 60);
	const secs = seconds % 60;

	return string.format("%02d:%02d:%02d", hours, minutes, secs);
}

export = class SummonMenuController extends BaseMenuController<SummonMenu, "main"> {
	private timerLabel;
	private bannerDesc;
	private ContentFrame;
	private Bottom;

	private summon1xBtn: ImageButton;
	private summon10xBtn: ImageButton;

	private mainBanner?: ActiveBanner;
	private currentFeatured: Map<string, { unitChar: Character; unitId: number }> = new Map();
	private isSummoning: boolean = false;

	private pulledUnitFrames: Array<{
		unitId: number;
		unitFrame: UnitFrame;
		unitChar: Character;
	}> = [];

	constructor() {
		super("Summon", "main");

		this.timerLabel = this.mainPanel.BannerReset.Time;
		this.bannerDesc = this.mainPanel.textspace.TextLabel;
		this.ContentFrame = this.mainPanel.Content;
		this.Bottom = this.mainPanel.AreaBottom;

		const btnGroup = this.Bottom.SummonButtonGroup;

		this.summon1xBtn = btnGroup["1x"].btn;
		this.summon10xBtn = btnGroup["10x"].btn;

		AnimateButton(this.summon1xBtn);
		AnimateButton(this.summon10xBtn);

		this.onInitialize();
	}

	protected override onInitialize(): void {
		this.summon10xBtn.Activated.Connect(() => this.doSummon(SummonUnitEnum.Multi));
		this.summon1xBtn.Activated.Connect(() => this.doSummon(SummonUnitEnum.Single));

		this.gui.pulledContainer.dismiss.Activated.Connect(() => this.dismissPulledUnits());

		this.ContentFrame.LeftUnit.LeftUnit.CurrentCamera = sideCam;
		this.ContentFrame.MiddleUnit.MiddleUnit.CurrentCamera = mainCam;
		this.ContentFrame.RightUnit.RightUnit.CurrentCamera = sideCam;
	}

	protected override async onShow() {
		this.janitor.Add(LobbyRemotes.Client.Get("BannerUpdate").Connect((banners) => this.onBannersUpdated(banners)));
		let elapsed = 0;
		this.janitor.Add(
			RunService.Heartbeat.Connect((dt) => {
				elapsed += dt;
				if (elapsed >= 1) {
					elapsed = 0;
					this.updateTimer();
				}
			}),
		);

		const requestedBanners = await LobbyRemotes.Client.Get("RequestBanners").CallServerAsync();
		if (requestedBanners) this.onBannersUpdated(requestedBanners);
	}

	protected override onHide() {
		this.janitor.Cleanup();
		this.currentFeatured.forEach(({ unitChar, unitId }) => {
			returUnitToPool(unitId, unitChar);
		});
		this.currentFeatured.clear();
	}

	private async doSummon(summonType: SummonUnitEnum) {
		if (!this.mainBanner) {
			print("no main");
			return;
		}
		if (this.isSummoning) {
			print("cant summon");
			return;
		}

		this.isSummoning = true;

		try {
			const pulledUnits = await LobbyRemotes.Client.Get("SummonUnit").CallServerAsync(
				summonType,
				this.mainBanner.BannerId,
			);
			if (pulledUnits) {
				this.handleSummonedUnits(pulledUnits);
			}
		} finally {
			task.wait(0.4);
			this.isSummoning = false;
		}
	}

	private onBannersUpdated(banners: ActiveBanner[]) {
		this.mainBanner = banners[0];
		if (!this.mainBanner) return;

		this.bannerDesc.Text = this.mainBanner.BannerDesc;
		this.renderFeaturedUnits(this.mainBanner.UnitPool.Featured);
	}

	private handleSummonedUnits(
		units: {
			unitId: number;
		}[],
	) {
		this.clearPulledUnits();
		print(`SummonedUnits:`, units);
		this.gui.pulledContainer.Visible = true;

		const unitframes = units.map((U) => createUnitFrame(U.unitId));

		unitframes.forEach((UF) => {
			UF.container.Parent = this.gui.pulledContainer.pulledFrame.List;
			UF.vf.CurrentCamera = normalCam;

			const unitFrame = UF;

			const [unitModel, isReused] = getUnitFromPool(UF.unitId);
			
			unitModel.Parent = UF.wm;
			unitModel.PivotTo(CFrame.identity);

			if (!isReused)
			startOneTimeAnimationForUnit(UF.unitId, unitModel);

			this.pulledUnitFrames.push({ unitFrame: UF, unitId: UF.unitId, unitChar: unitModel });

			task.wait(0.01);
		});
	}

	private dismissPulledUnits() {
		this.gui.pulledContainer.Visible = false;
		this.clearPulledUnits();
	}

	private clearPulledUnits() {
		this.pulledUnitFrames.forEach((PUF) => {
			returUnitToPool(PUF.unitId, PUF.unitChar);
			PUF.unitFrame.container.Destroy();
		});
		this.pulledUnitFrames.clear();
	}

	private renderFeaturedUnits(featuredIds: FeaturedUnitsType) {
		const viewports = [
			this.ContentFrame.LeftUnit.LeftUnit,
			this.ContentFrame.MiddleUnit.MiddleUnit,
			this.ContentFrame.RightUnit.RightUnit,
		];

		const infoholders = [this.ContentFrame.leftInfo, this.ContentFrame.mainInfo, this.ContentFrame.rightInfo];

		for (let i = 0; i < 3; i++) {
			const viewport = viewports[i];
			if (!viewport) return;
			const slot = i === 0 ? "Left" : i === 1 ? "Middle" : "Right";

			const unitId = featuredIds[slot];

			const currentFeaturedSlot = this.currentFeatured.get(slot);

			if (currentFeaturedSlot && currentFeaturedSlot.unitId === unitId) return;

			const worldModel = viewport.FindFirstChild("WorldModel") as WorldModel;
			if (!worldModel) return;

			if (currentFeaturedSlot) {
				returUnitToPool(currentFeaturedSlot.unitId, currentFeaturedSlot.unitChar);
			}

			worldModel.ClearAllChildren();

			const [unitModel, isReused] = getUnitFromPool(unitId);

			unitModel.Parent = worldModel;
			unitModel.PivotTo(CFrame.identity);

			if (!isReused)
				startOneTimeAnimationForUnit(unitId, unitModel);
			
			this.currentFeatured.set(slot, { unitChar: unitModel, unitId });

			const unitDb = findUnit(unitId);

			if (unitDb) {
				infoholders[i].unitName.Text = unitDb.Name;
				infoholders[i].rarityName.Text = Mappings.rarityNames[unitDb.Rarity];
			}
		}
	}

	updateTimer() {
		if (this.mainBanner) {
			const now = os.time();
			const endsAt = this.mainBanner.endsAt;

			const timeRemaining = math.max(0, endsAt - now);

			this.timerLabel.Text = `${formatTime(timeRemaining)}`;
		}
	}
};
