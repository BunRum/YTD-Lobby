import React, { useCallback, useEffect, useMemo, useRef, useState } from "@rbxts/react";
import { useMenuScale } from "../Components/useMenuScale";
import { StateRequest, UIMenuProps } from "../UIController/types";
import { Anchor, BlankButton, BlankFrame, GreenGradient, StyledButton, StyledButtonAlt } from "../Components/Styling";
import { updateTestPlayerData, usePlayerDataSelector } from "../Hooks/usePlayerData";
import { FadeDarkGradient } from "./traitMenu";
import { Make, Modify } from "@rbxts/altmake/out";
import { findUnit, Mappings } from "@yuri/universal";
import { EquipEnum, LobbyRemotes } from "shared/Networking/remotes";
import { RunService } from "@rbxts/services";
import { Environment } from "@rbxts/ui-labs";
import { MakeUnitCamera, UNIT_VIEWPORT_CAMERA_DISTANCE } from "shared/UI/NonReact/Components/UnitFrame";
import { SaveUnitFrame, UnitModel } from "../Components/RarityStuff";

type UnitProps = {
	unitSave: UnitSaveDataType;
	isEquipped: boolean;
	isSelected: boolean;
	onClick: (U: UnitSaveDataType) => void;
	cameraRef?: React.MutableRefObject<Camera | undefined>;
	shouldAnimate?: boolean;
};

const UnitPop = React.memo(
	(props: UnitProps) => {
		const [hoverScale, setHoverScale] = React.useBinding(0); // 0 = not hovered, 1 = hovered

		const transparency = React.joinBindings([hoverScale]).map(([hover]) => {
			const isHovered = hover > 0;
			return props.isEquipped
				? props.isSelected
					? 0.5
					: isHovered
						? 0.7
						: 0.8
				: props.isSelected
					? 0.5
					: isHovered
						? 0.8
						: 1;
		});

		return (
			<BlankButton
				Event={{
					MouseEnter: () => setHoverScale(1),
					MouseLeave: () => setHoverScale(0),
				}}
				onClick={() => props.onClick(props.unitSave)}
				Visible={props.shouldAnimate}
			>
				<SaveUnitFrame
					unitSaveData={props.unitSave}
					cameraRef={props.cameraRef}
					shouldAnimate={props.shouldAnimate}
				></SaveUnitFrame>
				<frame
					Size={UDim2.fromScale(1, 1)}
					BackgroundTransparency={transparency}
					BackgroundColor3={props.isEquipped ? Color3.fromRGB(0, 255, 0) : Color3.fromRGB(255, 255, 255)}
				>
					<uicorner CornerRadius={new UDim(0, 9)} />
				</frame>
			</BlankButton>
		);
	},
	(prevProps, nextProps) => {
		return (
			prevProps.isSelected === nextProps.isSelected &&
			prevProps.isEquipped === nextProps.isEquipped &&
			prevProps.shouldAnimate === nextProps.shouldAnimate &&
			prevProps.unitSave.uniqueId === nextProps.unitSave.uniqueId &&
			prevProps.unitSave.unitLevel === nextProps.unitSave.unitLevel
		);
	},
);

export function UnitMenu(props: UIMenuProps) {
	const scale = useMenuScale(props.stateRequest);
	const isOpen = props.stateRequest === StateRequest.Open;

	const playerUnits = usePlayerDataSelector((data) => data.Units);
	const equippedTeam = usePlayerDataSelector((data) => data.EquippedTeam);

	const [displayUnits, setDisplayUnits] = useState(playerUnits);

	useEffect(() => {
		if (isOpen) {
			setDisplayUnits(playerUnits);
		}
	}, [isOpen, playerUnits]);

	const [selectedUnit, setSelectedUnit] = useState<UnitSaveDataType>();
	const miniCamRef = useRef<Camera>();
	const unitCamRef = useRef<Camera>();
	const isSelectedEquipped = equippedTeam.some((U) => U === selectedUnit?.uniqueId);
	const selectedUnitDB = selectedUnit && findUnit(selectedUnit.unitId);

	const equippedSet = useMemo(() => {
		return new Set(equippedTeam);
	}, [equippedTeam]);

	const handleSelectedUnit = useCallback(() => {
		if (!selectedUnit) return;

		if (Environment.IsStory()) {
			print("NOT RUNNING UPDATING TEST");
			updateTestPlayerData((data) => {
				const index = data.EquippedTeam.indexOf(selectedUnit.uniqueId);

				if (index !== -1) {
					data.EquippedTeam.remove(index);
				} else {
					data.EquippedTeam.push(selectedUnit.uniqueId);
				}
			});

			return;
		}

		LobbyRemotes.Client.Get("equipUnit").SendToServer(
			selectedUnit.uniqueId,
			isSelectedEquipped ? EquipEnum.Unequip : EquipEnum.Equip,
		);
	}, [selectedUnit, isSelectedEquipped]);

	const handleUnitClick = useCallback((unit: UnitSaveDataType) => {
		setSelectedUnit(unit);
	}, []);

	useEffect(() => {
		if (!miniCamRef.current) miniCamRef.current = MakeUnitCamera();
		if (!unitCamRef.current) {
			unitCamRef.current = Make("Camera");
		}
		Modify(unitCamRef.current, {
			CFrame: CFrame.fromEulerAnglesYXZ(0, math.rad(180), 0).mul(
				new CFrame(0, 0.5, UNIT_VIEWPORT_CAMERA_DISTANCE + 0.4),
			),
			FieldOfView: 65,
		});
	}, []);

	const renderedUnits = useMemo(
		() =>
			displayUnits.map((U) => (
				<UnitPop
					key={tostring(U.uniqueId)}
					unitSave={U}
					isSelected={selectedUnit?.uniqueId === U.uniqueId}
					isEquipped={equippedSet.has(U.uniqueId)}
					onClick={handleUnitClick}
					cameraRef={miniCamRef}
					shouldAnimate={isOpen}
				/>
			)),
		[displayUnits, selectedUnit?.uniqueId],
	);

	return (
		<frame
			AnchorPoint={new Vector2(0.5, 0.5)}
			BackgroundColor3={Color3.fromRGB(127, 127, 127)}
			// ImageTransparency={1}
			key={"Canvas"}
			Position={UDim2.fromScale(0.5, 0.5)}
			Size={UDim2.fromScale(1000 / 1920, 564 / 1080)}
			Visible={scale.map((s) => s > 0)}
		>
			<uiscale key={"UIScale"} Scale={scale} />

			<uicorner
				key={"UICorner"}
				BottomLeftRadius={new UDim(0, 20)}
				BottomRightRadius={new UDim(0, 20)}
				TopLeftRadius={new UDim(0, 20)}
				TopRightRadius={new UDim(0, 20)}
			/>

			<uistroke key={"UIStroke"} StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize} Thickness={0.006} />

			{/* Top */}
			<frame
				AnchorPoint={new Vector2(0, 0)}
				BackgroundColor3={new Color3(1, 1, 1)}
				ClipsDescendants={true}
				key={"Top"}
				Position={UDim2.fromScale(0, 0)}
				Size={UDim2.fromScale(1, 0.156894)}
				ZIndex={2}
			>
				<uicorner
					key={"UICorner"}
					BottomLeftRadius={new UDim(0, 0)}
					BottomRightRadius={new UDim(0, 0)}
					TopLeftRadius={new UDim(0, 20)}
					TopRightRadius={new UDim(0, 20)}
				/>

				<uistroke
					key={"UIStroke"}
					StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
					Thickness={0.04}
					ZIndex={2}
				/>

				<uigradient
					key={"UIGradient"}
					Color={
						new ColorSequence([
							new ColorSequenceKeypoint(0, Color3.fromRGB(33, 0, 61)),
							new ColorSequenceKeypoint(1, Color3.fromRGB(88, 0, 163)),
						])
					}
					Rotation={90}
					Transparency={
						new NumberSequence([new NumberSequenceKeypoint(0, 0.68), new NumberSequenceKeypoint(1, 0.68)])
					}
				/>

				<folder key={"Buttons"} />

				<frame
					key={"Frame"}
					AnchorPoint={new Vector2(0.5, 0.5)}
					BackgroundColor3={new Color3()}
					BackgroundTransparency={0.3}
					Position={UDim2.fromScale(0.181081, 0.5)}
					Size={UDim2.fromScale(0.343243, 0.616162)}
				>
					<uicorner
						key={"UICorner"}
						BottomLeftRadius={new UDim(0, 20)}
						BottomRightRadius={new UDim(0, 20)}
						TopLeftRadius={new UDim(0, 20)}
						TopRightRadius={new UDim(0, 20)}
					/>

					<textbox AutoLocalize={false}
						key={"TextBox"}
						AnchorPoint={new Vector2(0.5, 0.5)}
						BackgroundTransparency={1}
						FontFace={new Font("rbxasset://fonts/families/FredokaOne.json")}
						PlaceholderColor3={Color3.fromRGB(178, 178, 178)}
						Position={UDim2.fromScale(0.435696, 0.5)}
						Size={UDim2.fromScale(0.816273, 0.816273)}
						Text={"search.."}
						TextColor3={Color3.fromRGB(158, 158, 158)}
						TextScaled={true}
						TextXAlignment={Enum.TextXAlignment.Left}
					>
						<uistroke
							key={"UIStroke"}
							StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
							Thickness={0.086}
						/>

						<uitextsizeconstraint key={"UITextSizeConstraint"} MaxTextSize={49} />
					</textbox>
				</frame>

				<imagebutton
					BackgroundTransparency={1}
					Image={"rbxassetid://82332372680731"}
					key={"Close"}
					Position={UDim2.fromScale(0.943243, 0.10101)}
					Size={UDim2.fromScale(0.0477477, 0.545455)}
					ZIndex={2}
					Event={{
						Activated: props.Close,
					}}
				>
					<uiaspectratioconstraint key={"UIAspectRatioConstraint"} />
				</imagebutton>

				<uiaspectratioconstraint key={"UIAspectRatioConstraint"} AspectRatio={11.2029} />
			</frame>

			{/* Center */}
			<BlankFrame
				AnchorPoint={Anchor.TopLeft}
				Position={UDim2.fromScale(0, 0.16)}
				Size={UDim2.fromScale(1, 1 - 0.101426 - 0.165)}
				BorderSizePixel={0}
			>
				<frame
					AnchorPoint={new Vector2(0.5, 0.5)}
					BackgroundColor3={new Color3()}
					BackgroundTransparency={0.63}
					ClipsDescendants={true}
					key={"unitPreview"}
					Position={UDim2.fromScale(0.816216, 0.5)}
					Size={UDim2.fromScale(0.345045, 0.95)}
					ZIndex={2}
				>
					<uicorner
						key={"UICorner"}
						BottomLeftRadius={new UDim(0, 20)}
						BottomRightRadius={new UDim(0, 20)}
						TopLeftRadius={new UDim(0, 20)}
						TopRightRadius={new UDim(0, 20)}
					/>

					<uistroke key={"UIStroke"} StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize} Thickness={0.011} />

					{selectedUnit !== undefined && (
						<>
							<UnitModel unitId={selectedUnit.unitId} cameraRef={unitCamRef}></UnitModel>

							<frame
								AnchorPoint={new Vector2(0.5, 0.5)}
								BackgroundTransparency={1}
								key={"Buttons"}
								Position={UDim2.fromScale(0.5, 0.919908)}
								Size={UDim2.fromScale(0.921671, 0.114416)}
								ZIndex={2}
							>
								<StyledButtonAlt
									hoverScale={1.1}
									shrinkScale={0.9}
									BackgroundColor3={new Color3(1, 1, 1)}
									Text={"Feed"}
									Position={UDim2.fromScale(0.679887, 0)}
									Size={UDim2.fromScale(0.320113, 1)}
									AspectDominant={Enum.DominantAxis.Height}
									useStyling={"manual"}
									textStrokeThickness={3.8 / 40}
									useScaledTextStroke={true}
									strokeThickness={0.08002825}
									useScaledStroke={true}
								></StyledButtonAlt>

								<StyledButtonAlt
									Size={UDim2.fromScale(0.652, 1)}
									Text={isSelectedEquipped ? "Unequip" : "Equip"}
									AspectRatio={4.19047619048}
									BackgroundColor3={
										isSelectedEquipped ? Color3.fromRGB(255, 0, 0) : Color3.fromHex("35F100")
									}
									hoverScale={1.1}
									shrinkScale={0.9}
									cornerRadius={new UDim(0, 15)}
									strokeThickness={0.087}
									useScaledStroke={true}
									textStrokeThickness={0.087}
									useScaledTextStroke={true}
									useStyling={"manual"}
									onClick={handleSelectedUnit}
								>
									<FadeDarkGradient />
								</StyledButtonAlt>
							</frame>

							<frame
								AnchorPoint={new Vector2(0.5, 0.5)}
								BackgroundColor3={Color3.fromRGB(252, 250, 255)}
								key={"Header"}
								Position={UDim2.fromScale(0.5, 0.125858)}
								Size={UDim2.fromScale(0.937337, 0.203661)}
								ZIndex={2}
							>
								<uigradient
									key={"UIGradient"}
									Color={
										new ColorSequence([
											new ColorSequenceKeypoint(0, Color3.fromRGB(255, 217, 0)),
											new ColorSequenceKeypoint(0.429066, Color3.fromRGB(255, 217, 0)),
											new ColorSequenceKeypoint(1, Color3.fromRGB(255, 60, 0)),
										])
									}
									Rotation={90}
								/>

								<uicorner
									key={"UICorner"}
									BottomLeftRadius={new UDim(0, 20)}
									BottomRightRadius={new UDim(0, 20)}
									TopLeftRadius={new UDim(0, 20)}
									TopRightRadius={new UDim(0, 20)}
								/>

								<imagebutton
									Active={false}
									BackgroundColor3={new Color3(1, 1, 1)}
									Image={"rbxassetid://117045376840756"}
									key={"Feed"}
									Position={UDim2.fromScale(0.693593, 0.219101)}
									Selectable={false}
									Size={UDim2.fromScale(0.278552, 0.561798)}
									ZIndex={2}
								>
									<uicorner
										key={"UICorner"}
										BottomLeftRadius={new UDim(0, 10)}
										BottomRightRadius={new UDim(0, 10)}
										TopLeftRadius={new UDim(0, 10)}
										TopRightRadius={new UDim(0, 10)}
									/>

									<uistroke
										key={"UIStroke"}
										StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
										Thickness={0.086}
									/>
								</imagebutton>

								<textlabel AutoLocalize={false}
									AnchorPoint={new Vector2(0.5, 0.5)}
									BackgroundTransparency={1}
									FontFace={new Font("rbxasset://fonts/families/FredokaOne.json")}
									key={"rarityName"}
									Position={UDim2.fromScale(0.327298, 0.286517)}
									Size={UDim2.fromScale(0.568245, 0.269663)}
									Text={`${Mappings.rarityNames[selectedUnitDB!.Rarity]}`}
									TextColor3={new Color3(1, 1, 1)}
									TextScaled={true}
									TextXAlignment={Enum.TextXAlignment.Left}
									ZIndex={2}
								>
									<uistroke
										key={"UIStroke"}
										StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
										Thickness={0.179}
									/>

									<uitextsizeconstraint key={"UITextSizeConstraint"} MaxTextSize={24} />
								</textlabel>

								<textlabel
									AutoLocalize={false}
									AnchorPoint={new Vector2(0.5, 0.5)}
									BackgroundTransparency={1}
									FontFace={new Font("rbxasset://fonts/families/FredokaOne.json")}
									key={"unitName"}
									Position={UDim2.fromScale(0.327298, 0.674157)}
									Size={UDim2.fromScale(0.568245, 0.348315)}
									Text={`${selectedUnitDB!.Name}`}
									TextColor3={new Color3(1, 1, 1)}
									TextScaled={true}
									TextXAlignment={Enum.TextXAlignment.Left}
									ZIndex={2}
								>
									<uistroke
										key={"UIStroke"}
										StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
										Thickness={0.139}
									/>

									<uitextsizeconstraint key={"UITextSizeConstraint"} MaxTextSize={31} />
								</textlabel>
							</frame>
						</>
					)}

					<uiaspectratioconstraint key={"UIAspectRatioConstraint"} AspectRatio={0.875706} />

					<frame
						AnchorPoint={new Vector2(0.5, 0.5)}
						BackgroundTransparency={1}
						key={"Preview"}
						Position={UDim2.fromScale(0.5, 0.5)}
						Size={UDim2.fromScale(1, 1)}
					/>
				</frame>

				<frame
					AnchorPoint={new Vector2(0.5, 0.5)}
					BackgroundColor3={new Color3()}
					BackgroundTransparency={0.63}
					key={"Units"}
					Position={UDim2.fromScale(0.321622, 0.5)}
					Size={UDim2.fromScale(0.613514, 0.95)}
					ZIndex={2}
				>
					<uicorner
						key={"UICorner"}
						BottomLeftRadius={new UDim(0, 20)}
						BottomRightRadius={new UDim(0, 20)}
						TopLeftRadius={new UDim(0, 20)}
						TopRightRadius={new UDim(0, 20)}
					/>

					<uistroke key={"UIStroke"} StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize} Thickness={0.01} />

					<scrollingframe
						AnchorPoint={new Vector2(0.5, 0.5)}
						AutomaticCanvasSize={Enum.AutomaticSize.Y}
						BackgroundTransparency={1}
						CanvasSize={new UDim2()}
						key={"List"}
						Position={UDim2.fromScale(0.5, 0.5)}
						ScrollBarThickness={3}
						Selectable={false}
						Size={UDim2.fromScale(0.95, 0.95)}
					>
						<uigridlayout
							key={"UIGridLayout"}
							CellSize={UDim2.fromScale(75 / 415, 75 / 267)}
							FillDirectionMaxCells={5}
							SortOrder={Enum.SortOrder.LayoutOrder}
							HorizontalAlignment={"Left"}
						/>
						{renderedUnits}
					</scrollingframe>

					<uiaspectratioconstraint key={"UIAspectRatioConstraint"} AspectRatio={1.55707} />
				</frame>
			</BlankFrame>

			{/* Bottom */}
			<frame
				AnchorPoint={new Vector2(0.5, 1)}
				BackgroundColor3={new Color3(1, 1, 1)}
				ClipsDescendants={true}
				key={"Bottom"}
				Position={UDim2.fromScale(0.5, 1)}
				Size={UDim2.fromScale(1, 0.101426)}
				ZIndex={2}
			>
				<uicorner
					key={"UICorner"}
					BottomLeftRadius={new UDim(0, 20)}
					BottomRightRadius={new UDim(0, 20)}
					TopLeftRadius={new UDim(0, 0)}
					TopRightRadius={new UDim(0, 0)}
				/>

				<uistroke
					key={"UIStroke"}
					StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
					Thickness={0.063}
					ZIndex={2}
				/>

				<uigradient
					key={"UIGradient"}
					Color={
						new ColorSequence([
							new ColorSequenceKeypoint(0, Color3.fromRGB(33, 0, 61)),
							new ColorSequenceKeypoint(1, Color3.fromRGB(88, 0, 163)),
						])
					}
					Rotation={90}
					Transparency={
						new NumberSequence([new NumberSequenceKeypoint(0, 0.68), new NumberSequenceKeypoint(1, 0.68)])
					}
				/>

				<uiaspectratioconstraint key={"UIAspectRatioConstraint"} AspectRatio={17.3294} />
			</frame>

			<uiaspectratioconstraint key={"UIAspectRatioConstraint"} AspectRatio={1.75766} />

			<uigradient
				key={"UIGradient"}
				Color={
					new ColorSequence([
						new ColorSequenceKeypoint(0, Color3.fromRGB(168, 17, 255)),
						new ColorSequenceKeypoint(1, Color3.fromRGB(130, 0, 71)),
					])
				}
				Rotation={90}
			/>
		</frame>
	);
}

export function UnitMenuRoot(props: UIMenuProps) {
	return (
		<screengui
			key={"UnitMenuRoot"}
			ResetOnSpawn={false}
			ZIndexBehavior={Enum.ZIndexBehavior.Sibling}
			IgnoreGuiInset={true}
		>
			<UnitMenu {...props} />
		</screengui>
	);
}
