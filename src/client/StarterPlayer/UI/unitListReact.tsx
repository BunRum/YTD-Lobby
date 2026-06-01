import React, { useEffect, useState } from "@rbxts/react";
import { Database, findUnit, Mappings, utilities } from "@yuri/universal";
import { DefaultGradient1, DefaultGradient2 } from "shared/UI/Components/Styling";
import { Theme } from "shared/UI/Components/Theme";

// const saveService = Services.Get("save");
const TEMP_DATA: Yuri.Player.SaveData = {
	EquippedTeam: utilities.arrayRange(0, 5),
	Teams: [],
	Inventory: {
		Items: Database.Items.map((I) =>
			identity<Yuri.Item.PlayerItem>({
				itemId: I.itemId,
				Quantity: 999989999999,
			}),
		),
		Titles: Database.Titles.map((T) =>
			identity<saveTitle>({
				titleId: T.titleId,
				obtainedAt: 0,
			}),
		),
	},
	Units: Database.Units.map((U, I) =>
		identity<UnitSaveDataType>({
			uniqueId: I,
			unitId: U.unitId,
			Trait: Unit.Trait.Bookworm,
			unitExp: 0,
			unitLevel: 60,
			obtainedAt: 0,
		}),
	),
	currentTitle: TitleId.Owner,
	Level: 999999,
	levelEXP: 0,
	gameConfig: {},
};
// const unitService = Services.Get("unit");

export function UnitList() {
	const [units, setUnits] = useState<Array<UnitSaveDataType>>([]);
	const [selectedUnit, setSelectedUnit] = useState<number | undefined>(undefined);
	const [unitName, setUnitName] = useState<string>("Name");
	const [rarityName, setRarityName] = useState<string>("Rarity");

	useEffect(() => {
		// Fetch and sort units on mount
		const data = TEMP_DATA; // In actual implementation, fetch from saveService.Client().getData()
		if (data && data.Units) {
			// const sorted = data.Units.sort(
			// 	(a, b) => (new UnitService).getRawUnit(a.unitId).Rarity > (new UnitService).getRawUnit(b.unitId).Rarity,
			// );
			setUnits(data.Units);
		}
	}, []);

	useEffect(() => {
		if (selectedUnit !== undefined) {
			const data = units.find((u) => u.uniqueId === selectedUnit);
			if (!data) return;
			const databaseSelection = findUnit(data.unitId);
			if (!databaseSelection) return;
			setUnitName(databaseSelection.Name);
			setRarityName(Mappings.rarityNames[databaseSelection.Rarity]);
			// TODO: mimic preview logic if possible in React
		}
	}, [selectedUnit]);

	return (
		// <screengui
		// 	key="UnitsDisplayUI"
		// 	Enabled={true}
		// 	IgnoreGuiInset={true}
		// 	ResetOnSpawn={false}
		// 	ScreenInsets={Enum.ScreenInsets.DeviceSafeInsets}
		// 	ZIndexBehavior={Enum.ZIndexBehavior.Sibling}
		// >
		<imagelabel
			key="CanvasGroup"
			AnchorPoint={new Vector2(0.5, 0.5)}
			BackgroundColor3={Color3.fromRGB(127, 127, 127)}
			BorderSizePixel={0}
			ImageTransparency={1}
			Position={new UDim2(0.5, 0, 0.5, 0)}
			Size={new UDim2(0.458, 0, 0.53, 0)}
		>
			<frame
				key="Top"
				AnchorPoint={new Vector2(0.5, 0.5)}
				BackgroundColor3={Color3.fromRGB(255, 255, 255)}
				BorderSizePixel={0}
				ClipsDescendants={true}
				Position={new UDim2(0.5, 0, 0.081, 0)}
				Size={new UDim2(1, 0, 0.157, 0)}
				ZIndex={2}
			>
				<uicorner CornerRadius={Theme.Radii.Panel} />
				<uistroke StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize} Thickness={0.04} ZIndex={2} />
				<DefaultGradient1 />
				<frame
					AnchorPoint={new Vector2(0.5, 0.5)}
					BackgroundColor3={Color3.fromRGB(0, 0, 0)}
					BackgroundTransparency={0.3}
					BorderSizePixel={0}
					Position={new UDim2(0.181, 0, 0.5, 0)}
					Size={new UDim2(0.343, 0, 0.616, 0)}
				>
					<uicorner CornerRadius={Theme.Radii.Panel} />
					<textbox
						AnchorPoint={new Vector2(0.5, 0.5)}
						BackgroundTransparency={1}
						Font={Theme.Fonts.FredokaOne}
						Position={new UDim2(0.436, 0, 0.5, 0)}
						Size={new UDim2(0.816, 0, 0.816, 0)}
						Text="search.."
						TextColor3={Color3.fromRGB(158, 158, 158)}
						TextScaled
						TextWrapped
						TextXAlignment={Enum.TextXAlignment.Left}
					>
						<uistroke StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize} Thickness={0.086} />
						<uitextsizeconstraint MaxTextSize={49} />
					</textbox>
				</frame>
				<imagebutton
					key="Close"
					BackgroundTransparency={1}
					Image="rbxassetid://82332372680731"
					Position={new UDim2(0.943, 0, 0.101, 0)}
					Size={new UDim2(0.048, 0, 0.545, 0)}
					ZIndex={2}
				>
					<uiaspectratioconstraint />
				</imagebutton>
				<uiaspectratioconstraint AspectRatio={11.203} />
			</frame>
			<frame
				key="Bottom"
				AnchorPoint={new Vector2(0.5, 0.5)}
				BackgroundColor3={Color3.fromRGB(255, 255, 255)}
				BorderSizePixel={0}
				ClipsDescendants={true}
				Position={new UDim2(0.5, 0, 0.948, 0)}
				Size={new UDim2(1, 0, 0.101, 0)}
				ZIndex={2}
			>
				<uicorner CornerRadius={Theme.Radii.Panel} />
				<uistroke StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize} Thickness={0.063} ZIndex={2} />
				<DefaultGradient1 />
				<uiaspectratioconstraint AspectRatio={17.329} />
			</frame>
			<frame
				key="unitPreview"
				AnchorPoint={new Vector2(0.5, 0.5)}
				BackgroundColor3={Color3.fromRGB(0, 0, 0)}
				BackgroundTransparency={0.63}
				BorderSizePixel={0}
				ClipsDescendants={true}
				Position={new UDim2(0.816, 0, 0.526, 0)}
				Size={new UDim2(0.345, 0, 0.693, 0)}
				ZIndex={2}
			>
				<uicorner CornerRadius={Theme.Radii.Panel} />
				<uistroke StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize} Thickness={0.011} />
				<frame
					key="Buttons"
					AnchorPoint={new Vector2(0.5, 0.5)}
					BackgroundTransparency={1}
					Position={new UDim2(0.5, 0, 0.92, 0)}
					Size={new UDim2(0.922, 0, 0.114, 0)}
					ZIndex={2}
				>
					<imagebutton
						key="Feed"
						Active={false}
						BackgroundColor3={Color3.fromRGB(255, 255, 255)}
						BorderSizePixel={0}
						Image="rbxassetid://79981560398601"
						Position={new UDim2(0.68, 0, 0, 0)}
						Selectable={false}
						Size={new UDim2(0.32, 0, 1, 0)}
						ZIndex={2}
					>
						<uicorner CornerRadius={Theme.Radii.Small} />
						<uistroke StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize} Thickness={0.086} />
					</imagebutton>
					<imagebutton
						key="Equip"
						Active={false}
						BackgroundColor3={Color3.fromRGB(255, 255, 255)}
						BorderSizePixel={0}
						Image="rbxassetid://76052344297300"
						ScaleType={Enum.ScaleType.Fit}
						Selectable={false}
						Size={new UDim2(0.652, 0, 1, 0)}
						ZIndex={2}
					>
						<uicorner CornerRadius={Theme.Radii.Small} />
						<uistroke StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize} Thickness={0.086} />
					</imagebutton>
				</frame>
				<frame
					key="Header"
					AnchorPoint={new Vector2(0.5, 0.5)}
					BackgroundColor3={Color3.fromRGB(252, 250, 255)}
					Position={new UDim2(0.5, 0, 0.126, 0)}
					Size={new UDim2(0.937, 0, 0.204, 0)}
					ZIndex={2}
				>
					<uigradient
						Color={
							new ColorSequence([
								new ColorSequenceKeypoint(0, Color3.fromRGB(255, 217, 0)),
								new ColorSequenceKeypoint(0.429, Color3.fromRGB(255, 217, 0)),
								new ColorSequenceKeypoint(1, Color3.fromRGB(255, 60, 0)),
							])
						}
						Rotation={90}
					/>
					<uicorner CornerRadius={Theme.Radii.Panel} />
					<imagebutton
						key="Feed"
						Active={false}
						BackgroundColor3={Color3.fromRGB(255, 255, 255)}
						BorderSizePixel={0}
						Image="rbxassetid://117045376840756"
						Position={new UDim2(0.694, 0, 0.219, 0)}
						Selectable={false}
						Size={new UDim2(0.279, 0, 0.562, 0)}
						ZIndex={2}
					>
						<uicorner CornerRadius={Theme.Radii.Small} />
						<uistroke StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize} Thickness={0.086} />
					</imagebutton>
					<textlabel
						key="rarityName"
						AnchorPoint={new Vector2(0.5, 0.5)}
						BackgroundTransparency={1}
						Font={Theme.Fonts.FredokaOne}
						Position={new UDim2(0.327, 0, 0.287, 0)}
						Size={new UDim2(0.568, 0, 0.27, 0)}
						Text={rarityName}
						TextColor3={Color3.fromRGB(255, 255, 255)}
						TextScaled
						TextWrapped
						TextXAlignment={Enum.TextXAlignment.Left}
						ZIndex={2}
					>
						<uistroke StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize} Thickness={0.179} />
						<uitextsizeconstraint MaxTextSize={24} />
					</textlabel>
					<textlabel
						key="unitName"
						AnchorPoint={new Vector2(0.5, 0.5)}
						BackgroundTransparency={1}
						Font={Theme.Fonts.FredokaOne}
						Position={new UDim2(0.327, 0, 0.674, 0)}
						Size={new UDim2(0.568, 0, 0.348, 0)}
						Text={unitName}
						TextColor3={Color3.fromRGB(255, 255, 255)}
						TextScaled
						TextWrapped
						TextXAlignment={Enum.TextXAlignment.Left}
						ZIndex={2}
					>
						<uistroke StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize} Thickness={0.139} />
						<uitextsizeconstraint MaxTextSize={31} />
					</textlabel>
				</frame>
				<uiaspectratioconstraint AspectRatio={0.876} />
				<frame
					key="Preview"
					AnchorPoint={new Vector2(0.5, 0.5)}
					BackgroundTransparency={1}
					Position={new UDim2(0.5, 0, 0.5, 0)}
					Size={new UDim2(1, 0, 1, 0)}
				/>
			</frame>
			<frame
				key="Units"
				AnchorPoint={new Vector2(0.5, 0.5)}
				BackgroundColor3={Color3.fromRGB(0, 0, 0)}
				BackgroundTransparency={0.63}
				BorderSizePixel={0}
				Position={new UDim2(0.322, 0, 0.526, 0)}
				Size={new UDim2(0.614, 0, 0.693, 0)}
				ZIndex={2}
			>
				<uicorner CornerRadius={Theme.Radii.Panel} />
				<uistroke StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize} Thickness={0.01} />
				<scrollingframe
					key="List"
					AnchorPoint={new Vector2(0.5, 0.5)}
					AutomaticCanvasSize={Enum.AutomaticSize.Y}
					BackgroundTransparency={1}
					CanvasSize={new UDim2(0, 0, 0, 0)}
					Position={new UDim2(0.5, 0, 0.5, 0)}
					ScrollBarThickness={0}
					Selectable={false}
					Size={new UDim2(0.95, 0, 0.95, 0)}
				>
					<uigridlayout
						CellSize={new UDim2(0, 115, 0, 115)}
						FillDirectionMaxCells={5}
						SortOrder={Enum.SortOrder.LayoutOrder}
					/>
					{units.map((unit) => (
						<imagebutton
							key={unit.uniqueId}
							Size={new UDim2(0, 115, 0, 115)}
							BackgroundTransparency={1}
							Event={{
								MouseButton1Click: () => setSelectedUnit(unit.uniqueId),
							}}
						>
							{/* TODO: Render unitFrame or preview here if possible */}
						</imagebutton>
					))}
				</scrollingframe>
				<uiaspectratioconstraint AspectRatio={1.557} />
			</frame>
			<uiscale />
			<uiaspectratioconstraint AspectRatio={1.758} />
			<DefaultGradient2 />
		</imagelabel>
	);
}
