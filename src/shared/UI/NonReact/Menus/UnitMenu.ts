import {
	assetLoader,
	CharacterClass,
	findUnit,
	Mappings,
	Services,
	startOneTimeAnimation,
	utilities,
} from "@yuri/universal";
import { BaseMenuController } from "../Components/BaseMenuController";
import { createUnitFrame, MakeUnitCamera } from "../Components/UnitFrame";
import { RunService } from "@rbxts/services";
import { Make, Modify } from "@rbxts/altmake/out";
import { getUnitFromPool, returUnitToPool } from "shared/UnitParking";
import { AnimateButton } from "../Components/Button";
import { Janitor } from "@rbxts/janitor";
import Signal from "@rbxts/signal";
import { YuriClientCore } from "@yuri/universal/out/initializeClient";
import Object from "@rbxts/object-utils";
import { startOneTimeAnimationForUnit } from "shared/animhelp";

const normalCam = MakeUnitCamera();
const previewCam = Modify(MakeUnitCamera(), {
	FieldOfView: 90,
});

const UIService = Services.Get("ui");
const saveService = Services.Get("save");
const unitService = Services.Get("unit");

declare const enum menuChangedEnum {
	Open,
	Close,
}

export = class UnitMenuController extends BaseMenuController<UnitMenu, "Canvas"> {
	equipBtn: YuriButton;
	feedBtn: YuriButton;

	selectedUnit?: { uniqueId: string; unitId: number };

	menuChanged = new Signal<(signaltype: menuChangedEnum) => void>();

	myUnits: Map<
		string,
		{
			unitChar: Character;
			InstanceInList: Frame;
		}
	> = new Map();

	private createQueue: Array<{ unit: UnitSaveDataType }> = [];

	constructor() {
		super("Units", "Canvas");

		this.equipBtn = AnimateButton(this.getUnitPreview().Buttons.Equip).btn as YuriButton;
		this.feedBtn = AnimateButton(this.getUnitPreview().Buttons.Feed).btn as YuriButton;

		this.onInitialize();
	}

	lastData?: Yuri.Player.SaveData;
	protected override onInitialize(): void {
		this.startQueueHandler();
		YuriClientCore.playerDataUpdated.Connect((newData) => {
			if (this.lastData) {
				const previousIds = new Set(this.lastData.Units.map((u) => u.uniqueId));
				const currentIds = new Set(newData.Units.map((unit) => unit.uniqueId));

				const addedUnits = newData.Units.filter((unit) => !previousIds.has(unit.uniqueId));
				const removedUnits = this.lastData.Units.filter((unit) => !currentIds.has(unit.uniqueId));

				const previousUnits = new Map(this.lastData.Units.map((u) => [u.uniqueId, u]));

				const modifiedUnits = newData.Units.filter((u) => {
					const oldUnit = previousUnits.get(u.uniqueId);
					return oldUnit !== undefined && !Object.deepEquals(oldUnit, u);
				});

				addedUnits.forEach((U) => this.addToQueue(U));
			}
			this.lastData = newData;
		});

		const SaveUnits = this.getSaveUnits();

		SaveUnits.forEach((SU) => this.addToQueue(SU));
	}

	protected override async onShow() {
		this.menuChanged.Fire(menuChangedEnum.Open);
	}

	protected override onHide() {
		this.menuChanged.Fire(menuChangedEnum.Close);
	}

	private pendingAdds = new Set<string>();
	addToQueue(unitSave: UnitSaveDataType) {
		if (this.pendingAdds.has(unitSave.uniqueId)) return;

		this.pendingAdds.add(unitSave.uniqueId);
		this.createQueue.push({ unit: unitSave });
	}

	startQueueHandler() {
		RunService.Heartbeat.Connect(() => {
			const BATCH_SIZE = 10;

			for (let i = 0; i < BATCH_SIZE; i++) {
				const item = this.createQueue.shift();

				if (!item) {
					break;
				}

				this.createUnit(item.unit);
			}
		});
	}

	getSaveUnits() {
		const Units = saveService.getPlayerData().Units;
		const sorted = Units.sort(
			(a, b) => unitService.getRawUnit(a.unitId).Rarity > unitService.getRawUnit(b.unitId).Rarity,
		);
		return sorted;
	}

	private clearUnitList() {
		this.myUnits.forEach((MU, uniqueId) => {
			returUnitToPool(unitService.getUnitIdByUniqueId(uniqueId, saveService.getPlayerData())!, MU.unitChar);
			MU.InstanceInList.Destroy();
		});
		this.myUnits.clear();
	}

	Refresh() {
		this.clearUnitList();

		const SaveUnits = this.getSaveUnits();

		task.spawn(() => {
			let processed = 0;

			SaveUnits.forEach((SU, i) => {
				processed++;

				if (processed % 10 === 0) {
					task.wait();
				}

				this.createUnit(SU, i);
			});
		});
	}

	createUnit(SU: UnitSaveDataType, index?: number) {
		const unitFrame = createUnitFrame(SU.unitId);
		unitFrame.vf.CurrentCamera = normalCam;

		const unitButton = Make("ImageButton", {
			Image: "",
			Transparency: 1,
			Parent: this.getUnitListObject(),
		});
		unitFrame.container.Parent = unitButton;

		const newcontainer = AnimateButton(unitButton).newContainer;
		if (index) newcontainer.LayoutOrder = index;

		unitButton.Activated.Connect(() => this.selectUnit(SU.uniqueId));

		// const transformed = unitService.getTransformedUnit(SU)!;

		const [unitModel, isReused] = getUnitFromPool(SU.unitId);
		unitModel.Parent = unitFrame.wm;
		unitModel.PivotTo(CFrame.identity);

		if (!isReused) startOneTimeAnimationForUnit(SU.unitId, unitModel);

		this.myUnits.set(SU.uniqueId, {
			unitChar: unitModel,
			InstanceInList: newcontainer,
		});
	}

	unitAdded(uniqueId: string) {
		if (this.myUnits.has(uniqueId)) return;
		const playerData = saveService.getPlayerData();
		const unitSave = unitService.getUnitSaveDataByUniqueId(uniqueId, playerData)!;
		this.createUnit(unitSave);
		this.SortList();
	}

	updateUnit(uniqueId: string) {
		const currentEntry = this.myUnits.get(uniqueId);
		if (currentEntry) {
			const playerData = saveService.getPlayerData();
			returUnitToPool(unitService.getUnitIdByUniqueId(uniqueId, playerData)!, currentEntry.unitChar);
			const layourOrder = currentEntry.InstanceInList.LayoutOrder;
			currentEntry.InstanceInList.Destroy();
			const unitSave = unitService.getUnitSaveDataByUniqueId(uniqueId, playerData)!;
			this.createUnit(unitSave, layourOrder);
		}
	}

	SortList() {}

	getUnitListObject() {
		return this.mainPanel.Content.Units.List;
	}

	getUnitPreview() {
		return this.mainPanel.Content.unitPreviewPanel.Preview;
	}

	selectUnit(uniqueId: string) {
		if (this.selectedUnit && this.selectedUnit.uniqueId === uniqueId) return;

		this.selectedUnit = {
			uniqueId,
			unitId: unitService.getUnitDBDataByUniqueId(uniqueId, saveService.Client().getData())?.unitId!,
		};
		this.handleSelect();
	}

	previewTrash = new Janitor();

	handleSelect() {
		if (this.selectedUnit === undefined) return;
		const selectedUnit_unitId = this.selectedUnit.unitId;

		const databaseSelection = findUnit(selectedUnit_unitId);
		if (!databaseSelection) {
			return;
		}

		this.getUnitPreview().Header.unitName.Text = databaseSelection.Name;
		this.getUnitPreview().Header.rarityName.Text = Mappings.rarityNames[databaseSelection.Rarity];

		const unitViewport = Make("ViewportFrame", {
			CurrentCamera: previewCam,
			Size: UDim2.fromScale(1, 1),
			BackgroundTransparency: 1,
		});
		unitViewport.ZIndex = 0;
		unitViewport.Parent = this.getUnitPreview();
		const wm = Make("WorldModel", { Parent: unitViewport });

		const [unitModel, isReused] = getUnitFromPool(selectedUnit_unitId);

		unitModel.Parent = wm;
		unitModel.PivotTo(CFrame.identity);

		if (!isReused)
		startOneTimeAnimationForUnit(selectedUnit_unitId, unitModel);

		this.handlePreview(unitViewport);
	}
	handlePreview(unitViewport: ViewportFrame) {
		this.previewTrash.Cleanup();

		this.previewTrash.Add(unitViewport, "Destroy");

		const viewportCamera = unitViewport.CurrentCamera!;
		const worldModel = unitViewport.FindFirstChildOfClass("WorldModel")!;
		viewportCamera.FieldOfView = 90;

		const unitModel = worldModel.FindFirstChildOfClass("Model") as Character;
		const NeckMotor = (unitModel.Torso.FindFirstChild("Neck") ?? unitModel.Torso.FindFirstChild("Head")) as
			| Motor6D
			| undefined;
		const Head = unitModel?.FindFirstChild("Head") as Character["Head"] | undefined;
		if (!NeckMotor || !Head) return;

		const neckDefaultC0 = NeckMotor.C0;
		let targetC0 = neckDefaultC0;

		// const p = Make("Part", {
		// 	Anchored: true,
		// 	Parent: worldModel,
		// 	Size: Vector3.one,
		// 	Transparency: 0.5,
		// });

		// const nosePart = Make("Part", {
		// 	Anchored: true,
		// 	Parent: worldModel,
		// 	Size: Vector3.one.mul(0.1),
		// 	Transparency: 0.5,
		// 	Color: Color3.fromRGB(33, 212, 158),
		// });

		const vpPos = unitViewport.AbsolutePosition;
		const vpSize = unitViewport.AbsoluteSize;

		let altRelativeX = 0;
		let altRelativeY = 0;

		const mousePosEvent = utilities.mousePosChanged.Connect((mousePos) => {
			altRelativeX = math.clamp(mousePos.X - vpPos.X, 0, vpSize.X);
			altRelativeY = math.clamp(mousePos.Y - vpPos.Y, 0, vpSize.Y);
		});

		const renderSteppedEvent = RunService.RenderStepped.Connect((dt) => {
			// nose click

			// pretty much just get teh cframe of the head and shift it forward (look vector) by the size ? of the head

			const headCFrame = Head.CFrame;
			const headSize = Head.Size;

			// const noseCFrame = headCFrame.mul(new CFrame(0, 0, -(headSize.Z / 2 + nosePart.Size.Z)));
			// nosePart.CFrame = noseCFrame;

			const mouseWorldRay: Ray = viewportCamera.ViewportPointToRay(altRelativeX, altRelativeY, 5);

			const raycastParams = new RaycastParams();
			raycastParams.FilterDescendantsInstances = [worldModel];
			raycastParams.FilterType = Enum.RaycastFilterType.Include;
			const raycastResult = worldModel.Raycast(
				mouseWorldRay.Origin,
				mouseWorldRay.Direction.mul(100),
				raycastParams,
			);

			// p.Position = raycastResult?.Position ?? mouseWorldRay.Origin.add(mouseWorldRay.Direction.mul(1));

			let normalizedX: number = (altRelativeX / vpSize.X) * 2 - 1;
			let normalizedY: number = (altRelativeY / vpSize.Y) * 2 - 1;

			// relative * 2 just turns it from 0-1 to 0-2 and we subtract to make it -1 to 1

			/**
			 * (-1,-1) ----------- (1,-1)
				|                   |
				|        (0,0)      |
				|         •         |
				|                   |
				(-1,1) ------------ (1,1)

				little mental reminder
			*/

			// if (math.abs(normalizedX) <= 0.25) {
			// 	normalizedX = 0;
			// }

			// if (math.abs(normalizedY) <= 0.25) {
			// 	normalizedY = 0;
			// }

			// this.Log("normalizedX {} normalizedY {}", normalizedX, normalizedY);

			// if (math.abs(normalizedX) < 0.2 || math.abs(normalizedY) < 0.2) {
			// 	// ignore this area
			// }

			const pitch: number = normalizedY * math.rad(45);
			const yaw: number = math.clamp(normalizedX * normalizedY * math.rad(45), -math.rad(20), math.rad(20));
			const roll: number = normalizedX * math.rad(45);

			targetC0 = neckDefaultC0.mul(CFrame.Angles(pitch, yaw, roll));

			NeckMotor.C0 = NeckMotor.C0.Lerp(targetC0, 1 - math.exp(-8 * dt));
		});

		this.previewTrash.Add(mousePosEvent, "Disconnect");
		this.previewTrash.Add(renderSteppedEvent, "Disconnect");
	}
};
