import React, { useCallback, useMemo, useState } from "@rbxts/react";
import { useMenuScale } from "../Components/useMenuScale";
import { StateRequest, UIMenuProps } from "../UIController/types";
import { Anchor, BlankFrame, StyledButtonAlt } from "../Components/Styling";
import { Theme } from "../Components/Theme";
import { PickerOption, useUnitPicker } from "../Hooks/unitPicker";
import { ClickableUnit } from "../Components/RarityStuff";

export function EvolveMenu(props: UIMenuProps) {
	const scale = useMenuScale(props.stateRequest);
	const [pickedUnit, setPickedUnit] = useState<UnitSaveDataType>();
	const openPicker = useUnitPicker();

	const handlePicker = useCallback(async () => {
		const awaitedUnit = await openPicker();
		print(`PickedUnit: `, awaitedUnit);
		setPickedUnit(awaitedUnit);
	}, []);

	const renderedPickedUnit = useMemo(() => {
		if (pickedUnit === undefined) return <></>;
		return <ClickableUnit unitSave={pickedUnit} isEquipped={false} isSelected={false} onClick={() => {}} />;
	}, [pickedUnit !== undefined]);

	return (
		<frame
			key={"Frame"}
			AnchorPoint={new Vector2(0.5, 0.5)}
			BackgroundColor3={new Color3(1, 1, 1)}
			Position={UDim2.fromScale(0.5, 0.5)}
			Size={UDim2.fromScale(0.476737, 0.379879)}
		>
			<uiscale Scale={scale} />
			<uicorner key={"UICorner"} CornerRadius={Theme.Radii.Panel} />
			<uiaspectratioconstraint AspectRatio={1.779} DominantAxis={"Width"} AspectType={"ScaleWithParentSize"} />

			<imagelabel
				BackgroundTransparency={1}
				Image={"rbxassetid://136527564253286"}
				ImageColor3={Color3.fromRGB(168, 92, 255)}
				key={"Banner"}
				Position={UDim2.fromScale(-0.0372628, -0.0534586)}
				Size={UDim2.fromScale(0.53931, 0.141553)}
				ZIndex={2}
			>
				<textlabel AutoLocalize={false}
					key={"TextLabel"}
					BackgroundTransparency={1}
					Font={Theme.Fonts.FredokaOne}
					Position={UDim2.fromScale(0.114219, 0.2)}
					Size={UDim2.fromScale(0.463869, 0.588235)}
					Text={"EVOLUTION"}
					TextColor3={new Color3(1, 1, 1)}
					TextScaled={true}
					TextXAlignment={Enum.TextXAlignment.Left}
				>
					<uistroke key={"UIStroke"} StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize} Thickness={0.08} />

					<uitextsizeconstraint key={"UITextSizeConstraint"} MaxTextSize={50} />
				</textlabel>
			</imagelabel>

			<uistroke key={"UIStroke"} StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize} Thickness={0.00913242} />

			<StyledButtonAlt
				key={"UnitLeft"}
				Position={UDim2.fromScale(0.0571432, 0.267123)}
				Size={UDim2.fromScale(0.212493, 0.390411)}
				onClick={handlePicker}
				BackgroundTransparency={1}
			>
				{renderedPickedUnit}
			</StyledButtonAlt>

			<frame
				key={"EvoUnitRight"}
				Position={UDim2.fromScale(0.356659, 0.267123)}
				Size={UDim2.fromScale(0.212493, 0.390411)}
			/>

			<frame
				AnchorPoint={new Vector2(0.5, 0.5)}
				BackgroundTransparency={1}
				key={"Sign"}
				Position={UDim2.fromScale(0.311905, 0.461187)}
				Size={UDim2.fromScale(0.0571619, 0.105023)}
			>
				<textlabel
					AutoLocalize={false}
					key={"TextLabel"}
					AnchorPoint={new Vector2(0.5, 0.5)}
					BackgroundTransparency={1}
					FontFace={new Font("rbxasset://fonts/families/FredokaOne.json")}
					Position={UDim2.fromScale(0.5, 0.5)}
					Size={UDim2.fromScale(0.862174, 0.862174)}
					Text={">"}
					TextColor3={new Color3(1, 1, 1)}
					TextScaled={true}
				>
					<uistroke key={"UIStroke"} Thickness={2} />

					<uitextsizeconstraint key={"UITextSizeConstraint"} MaxTextSize={39} />
				</textlabel>
			</frame>

			<frame
				BackgroundColor3={new Color3(1, 1, 1)}
				key={"itemBox"}
				Position={UDim2.fromScale(0.608296, 0.14726)}
				Size={UDim2.fromScale(0.341729, 0.627854)}
			>
				<uistroke key={"UIStroke"} StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize} Thickness={0.00913242} />

				<uicorner
					key={"UICorner"}
					BottomLeftRadius={new UDim(0, 20)}
					BottomRightRadius={new UDim(0, 20)}
					TopLeftRadius={new UDim(0, 20)}
					TopRightRadius={new UDim(0, 20)}
				/>

				<uigradient
					key={"UIGradient"}
					Color={
						new ColorSequence([
							new ColorSequenceKeypoint(0, Color3.fromRGB(127, 124, 208)),
							new ColorSequenceKeypoint(1, Color3.fromRGB(64, 25, 112)),
						])
					}
					Rotation={90}
					Transparency={
						new NumberSequence([
							new NumberSequenceKeypoint(0, 0),
							new NumberSequenceKeypoint(0.91791, 0),
							new NumberSequenceKeypoint(1, 0),
						])
					}
				/>
			</frame>

			<frame
				AnchorPoint={new Vector2(0.5, 0.5)}
				BackgroundColor3={Color3.fromRGB(91, 9, 139)}
				key={"previewMotif"}
				Position={UDim2.fromScale(0.311104, 0.19863)}
				Size={UDim2.fromScale(0.294508, 0.0502283)}
			>
				<textlabel
					AutoLocalize={false}
					key={"TextLabel"}
					AnchorPoint={new Vector2(0.5, 0.5)}
					BackgroundTransparency={1}
					FontFace={new Font("rbxasset://fonts/families/FredokaOne.json")}
					Position={UDim2.fromScale(0.5, 0.500002)}
					Size={UDim2.fromScale(0.968614, 1)}
					Text={"Preview"}
					TextColor3={new Color3(1, 1, 1)}
					TextScaled={true}
				>
					<uistroke key={"UIStroke"} Thickness={2} />
				</textlabel>

				<uicorner key={"UICorner"} CornerRadius={Theme.Radii.Panel} />

				<uistroke key={"UIStroke"} StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize} Thickness={0.1} />

				<uigradient
					key={"UIGradient"}
					Color={
						new ColorSequence([
							new ColorSequenceKeypoint(0, Color3.fromRGB(168, 17, 255)),
							new ColorSequenceKeypoint(1, Color3.fromRGB(130, 0, 71)),
						])
					}
					Enabled={false}
					Rotation={90}
				/>
			</frame>

			<StyledButtonAlt
				AnchorPoint={new Vector2(0.5, 0.5)}
				BackgroundColor3={Color3.fromRGB(252, 249, 255)}
				key={"matsButton"}
				Position={UDim2.fromScale(0.688382, 0.836758)}
				Text={"Materials"}
				Size={UDim2.fromScale(0.159059, 0.0547945)}
				useStyling={"manual"}
				strokeThickness={0.1}
				textStrokeThickness={0.1}
				useScaledStroke={true}
				useScaledTextStroke={true}
				textSize={UDim2.fromScale(1, 0.8)}
			>
				<uigradient
					key={"UIGradient"}
					Color={
						new ColorSequence([
							new ColorSequenceKeypoint(0, Color3.fromRGB(168, 17, 255)),
							new ColorSequenceKeypoint(1, Color3.fromRGB(78, 43, 130)),
						])
					}
					Rotation={90}
				/>
			</StyledButtonAlt>

			<StyledButtonAlt
				AnchorPoint={new Vector2(0.5, 0.5)}
				BackgroundColor3={Color3.fromRGB(252, 249, 255)}
				Text={"Other"}
				Position={UDim2.fromScale(0.87035, 0.836758)}
				Size={UDim2.fromScale(0.159059, 0.0547945)}
				useStyling={"manual"}
				strokeThickness={0.1}
				textStrokeThickness={0.1}
				useScaledStroke={true}
				useScaledTextStroke={true}
				textSize={UDim2.fromScale(1, 0.8)}
			>
				<uigradient
					Color={
						new ColorSequence([
							new ColorSequenceKeypoint(0, Color3.fromRGB(168, 17, 255)),
							new ColorSequenceKeypoint(1, Color3.fromRGB(78, 43, 130)),
						])
					}
					key={"altg"}
					Rotation={90}
				/>
			</StyledButtonAlt>

			<StyledButtonAlt
				AnchorPoint={new Vector2(0.5, 0.5)}
				BackgroundColor3={Color3.fromRGB(252, 249, 255)}
				key={"evoButton"}
				Text={"Evolve"}
				Position={UDim2.fromScale(0.31186, 0.825693)}
				Size={UDim2.fromScale(0.301964, 0.100457)}
				useStyling={"manual"}
				strokeThickness={0.07}
				textStrokeThickness={0.07}
				useScaledStroke={true}
				useScaledTextStroke={true}
				textSize={UDim2.fromScale(1, 0.9)}
				onClick={openPicker}
			>
				<uigradient
					key={"UIGradient"}
					Color={
						new ColorSequence([
							new ColorSequenceKeypoint(0, Color3.fromRGB(128, 0, 255)),
							new ColorSequenceKeypoint(1, Color3.fromRGB(161, 46, 255)),
						])
					}
					Rotation={90}
				/>
			</StyledButtonAlt>

			<textlabel
				AutoLocalize={false}
				key={"TextLabel"}
				AnchorPoint={new Vector2(0.5, 0.5)}
				BackgroundTransparency={1}
				FontFace={new Font("rbxasset://fonts/families/FredokaOne.json")}
				Position={UDim2.fromScale(0.310825, 0.941354)}
				Size={UDim2.fromScale(0.437494, 0.0611098)}
				Text={"Unit Evolution will consume the required materials."}
				TextColor3={Color3.fromRGB(175, 175, 175)}
				TextScaled={true}
			>
				<uistroke key={"UIStroke"} Thickness={0.075} StrokeSizingMode={"ScaledSize"} />

				<uitextsizeconstraint key={"UITextSizeConstraint"} MaxTextSize={16} />
			</textlabel>

			<uigradient
				Color={
					new ColorSequence([
						new ColorSequenceKeypoint(0, Color3.fromRGB(68, 5, 103)),
						new ColorSequenceKeypoint(0.861592, Color3.fromRGB(74, 35, 118)),
						new ColorSequenceKeypoint(1, Color3.fromRGB(38, 13, 76)),
					])
				}
				key={"coolpurp"}
				Rotation={90}
				Transparency={
					new NumberSequence([
						new NumberSequenceKeypoint(0, 0),
						new NumberSequenceKeypoint(0.91791, 0),
						new NumberSequenceKeypoint(1, 0),
					])
				}
			/>
		</frame>
	);
}

export function EvolveMenuRoot(props: UIMenuProps) {
	return (
		<screengui key="EvolveMenuRoot" ResetOnSpawn={false} ZIndexBehavior={Enum.ZIndexBehavior.Sibling} 
			IgnoreGuiInset={true}>
			<EvolveMenu {...props} />
		</screengui>
	);
}
