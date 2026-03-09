import { Make } from "@rbxts/altmake/out";
import { RunService, Workspace } from "@rbxts/services";
import { findUnit, Mappings, Services, utilities } from "@yuri/universal";
import { registerMenu, UIMenu } from "shared/UIMenu";

const UIService = Services.Get("ui");
const saveService = Services.Get("save");
const unitService = Services.Get("unit");

class unitListManager extends UIMenu<"Units"> {
	uniqueIdToButton = new Map<number, GuiButton>();
	buttonToUniqueId = new Map<GuiButton, number>();
	uniqueIdToSaved = new Map<number, UnitSaveDataType>();

	selectedUnit?: number;
	unitViewport?: ViewportFrame;

	protected onInitialize() {
		print("initialized");
		this.Refresh();
	}

	private getUnits() {
		const Units = saveService.Client().getData().Units;
		const sorted = Units.sort(
			(a, b) => unitService.getRawUnit(a.unitId).Rarity > unitService.getRawUnit(b.unitId).Rarity,
		);
		return sorted;
	}

	private getUnitListObject() {
		return this.Menu.CanvasGroup.Units.List;
	}

	private clearUnitList() {
		for (const child of this.getUnitListObject().GetChildren()) {
			if (child.IsA("ImageButton")) {
				child.Destroy();
			}
		}
	}

	private getUnitViewer() {
		return this.Menu.CanvasGroup.unitPreview;
	}

	private clearUnitViewer() {
		this.getUnitViewer()
			.Preview.GetChildren()
			.forEach((C) => C.Destroy());
	}

	private Refresh() {
		const Units = this.getUnits();
		this.buttonToUniqueId.clear();
		this.uniqueIdToButton.clear();
		this.uniqueIdToSaved.clear();
		this.clearUnitList();

		Units.forEach((U) => {
			const unitFrame = UIService.createUnitFrame(U);
			if (!unitFrame) throw "error occured";

			const unitButton = Make("ImageButton", {
				Image: "",
				Transparency: 1,
				Parent: this.getUnitListObject(),
			});

			unitFrame.Parent = unitButton;

			this.uniqueIdToSaved.set(U.uniqueId, U);

			this.log(`Refresh - setting ${U.uniqueId} to `, U);

			this.handleUnitButton(unitButton, U.uniqueId);
		});
	}

	handleUnitButton(unitButton: GuiButton, uniqueId: number) {
		this.uniqueIdToButton.set(uniqueId, unitButton);
		this.buttonToUniqueId.set(unitButton, uniqueId);
		unitButton.Activated.Connect(() => this.selectUnit(uniqueId));
	}

	selectUnit(uniqueId: number) {
		this.selectedUnit = uniqueId;
		this.log("selectUnit", uniqueId);
		this.onSelect();
	}

	onSelect() {
		if (this.selectedUnit === undefined) return;

		const data = this.uniqueIdToSaved.get(this.selectedUnit);
		this.log(`data for ${this.selectedUnit}`, data);
		if (!data) {
			this.log(`data for selected unit not found, uniqueId: ${this.selectedUnit}`);
			return;
		}

		const selectedUnit_unitId = data.unitId;

		const databaseSelection = findUnit(selectedUnit_unitId);
		if (!databaseSelection) {
			this.log("onSelect - error: no database entry found for unitId", selectedUnit_unitId);
			return;
		}

		this.log("onSelect - displaying unit viewer for", databaseSelection.Name, `(unitId: ${selectedUnit_unitId})`);

		this.getUnitViewer().Header.unitName.Text = databaseSelection.Name;
		this.getUnitViewer().Header.rarityName.Text = Mappings.rarityNames[databaseSelection.Rarity];

		const unitViewport = UIService.createUnitViewport(selectedUnit_unitId);
		this.handlePreview(unitViewport);

		this.log("onSelect - unit viewer populated");
	}

	handlePreview(unitViewport: ViewportFrame) {
		this.unitViewport?.Destroy();
		this.unitViewport = unitViewport;
		const viewportCamera = unitViewport.CurrentCamera!;
		viewportCamera.FieldOfView = 90;
		unitViewport.Parent = this.getUnitViewer().Preview;

		const unitModel = unitViewport.FindFirstChildOfClass("WorldModel")?.FindFirstChildOfClass("Model") as
			| Character
			| undefined;
		const NeckMotor = unitModel?.Torso.Neck;
		const Head = unitModel?.FindFirstChild("Head") as Character["Head"] | undefined;
		if (!NeckMotor || !Head) return;

		const neckDefaultC0 = NeckMotor.C0;
		let targetC0 = neckDefaultC0;

		utilities.mousePosChanged.Connect((mousePos) => {
			const vpPos = unitViewport.AbsolutePosition;
			const vpSize = unitViewport.AbsoluteSize;

			const normalizedX = math.clamp(((mousePos.X - vpPos.X) / vpSize.X) * 2 - 1, -1, 1);
			const normalizedY = math.clamp(((mousePos.Y - vpPos.Y) / vpSize.Y) * 2 - 1, -1, 1);

			const pitch = normalizedY * math.rad(45);
			const yaw = math.clamp(normalizedX * normalizedY * math.rad(45), -math.rad(20), math.rad(20));
			const roll = normalizedX * math.rad(45);

			targetC0 = neckDefaultC0.mul(CFrame.Angles(pitch, yaw, roll));
		});

		RunService.RenderStepped.Connect((dt) => {
			NeckMotor.C0 = NeckMotor.C0.Lerp(targetC0, 1 - math.exp(-8 * dt));
		});
	}
}

(async () => {
	const UnitDisplayUI = await UIService.getUI<UnitsDisplayUI>("UnitsDisplayUI");

	const Menu = new unitListManager(UnitDisplayUI, "Units");
	registerMenu(Menu);
})();
