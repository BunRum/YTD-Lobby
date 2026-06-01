import { Make } from "@rbxts/altmake/out";
import { RunService, Workspace } from "@rbxts/services";
import { findUnit, Mappings, Services, utilities } from "@yuri/universal";
import { registerMenu, UIMenu } from "shared/UIMenu";
import { Janitor } from "@rbxts/janitor";

const UIService = Services.Get("ui");
const saveService = Services.Get("save");
const unitService = Services.Get("unit");

class unitListManager extends UIMenu<"Units"> {
	uniqueIdToButton = new Map<number, GuiButton>();
	buttonToUniqueId = new Map<GuiButton, number>();
	uniqueIdToSaved = new Map<number, UnitSaveDataType>();

	selectedUnit?: number;
	// unitViewport?: ViewportFrame;

	previewTrash = new Janitor();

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

			this.Log(`Refresh - setting ${U.uniqueId} to `, U);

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
		this.Log("selectUnit", uniqueId);
		this.onSelect();
	}

	onSelect() {
		if (this.selectedUnit === undefined) return;

		const data = this.uniqueIdToSaved.get(this.selectedUnit);
		this.Log(`data for ${this.selectedUnit}`, data);
		if (!data) {
			this.Log(`data for selected unit not found, uniqueId: ${this.selectedUnit}`);
			return;
		}

		const selectedUnit_unitId = data.unitId;

		const databaseSelection = findUnit(selectedUnit_unitId);
		if (!databaseSelection) {
			this.Log("onSelect - error: no database entry found for unitId", selectedUnit_unitId);
			return;
		}

		this.Log("onSelect - displaying unit viewer for", databaseSelection.Name, `(unitId: ${selectedUnit_unitId})`);

		this.getUnitViewer().Header.unitName.Text = databaseSelection.Name;
		this.getUnitViewer().Header.rarityName.Text = Mappings.rarityNames[databaseSelection.Rarity];

		const unitViewport = UIService.createUnitViewport(selectedUnit_unitId);
		this.handlePreview(unitViewport);

		this.previewTrash.Add(unitViewport, "Destroy");

		this.Log("onSelect - unit viewer populated");
	}

	handlePreview(unitViewport: ViewportFrame) {
		this.previewTrash.Cleanup();

		const viewportCamera = unitViewport.CurrentCamera!;
		const worldModel = unitViewport.FindFirstChildOfClass("WorldModel")!;
		viewportCamera.FieldOfView = 90;
		unitViewport.Parent = this.getUnitViewer().Preview;

		const unitModel = worldModel.FindFirstChildOfClass("Model") as Character;
		const NeckMotor = (unitModel.Torso.FindFirstChild("Neck") ?? unitModel.Torso.FindFirstChild("Head")) as
			| Motor6D
			| undefined;
		const Head = unitModel?.FindFirstChild("Head") as Character["Head"] | undefined;
		if (!NeckMotor || !Head) return;

		const neckDefaultC0 = NeckMotor.C0;
		let targetC0 = neckDefaultC0;

		const p = Make("Part", {
			Anchored: true,
			Parent: worldModel,
			Size: Vector3.one,
			Transparency: 0.5,
		});

		const nosePart = Make("Part", {
			Anchored: true,
			Parent: worldModel,
			Size: Vector3.one.mul(0.1),
			Transparency: 0.5,
			Color: Color3.fromRGB(33, 212, 158),
		});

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
			const noseCFrame = headCFrame.mul(new CFrame(0, 0, -(headSize.Z / 2 + nosePart.Size.Z)));

			nosePart.CFrame = noseCFrame;

			const mouseWorldRay: Ray = viewportCamera.ViewportPointToRay(altRelativeX, altRelativeY, 5);

			const raycastParams = new RaycastParams();
			raycastParams.FilterDescendantsInstances = [worldModel];
			raycastParams.FilterType = Enum.RaycastFilterType.Include;
			const raycastResult = worldModel.Raycast(
				mouseWorldRay.Origin,
				mouseWorldRay.Direction.mul(100),
				raycastParams,
			);

			p.Position = raycastResult?.Position ?? mouseWorldRay.Origin.add(mouseWorldRay.Direction.mul(1));
			// if (raycastResult) {

			// }
			// this.Log("raycastResult {}", raycastResult);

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

			this.Log("normalizedX {} normalizedY {}", normalizedX, normalizedY);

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

	protected onClose(): void {
		this.Log("onClose - closing unit viewer");
		this.previewTrash.Cleanup();
	}
}

(async () => {
	const UnitDisplayUI = await UIService.getUI<UnitsDisplayUI>("UnitsDisplayUI");

	const Menu = new unitListManager(UnitDisplayUI, "Units");
	registerMenu(Menu);
})();
