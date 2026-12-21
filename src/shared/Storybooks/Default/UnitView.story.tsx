import ReactRoblox from "@rbxts/react-roblox";
import React, { useRef } from "@rbxts/react";
import { CreateReactStory } from "@rbxts/ui-labs";
import { CreateQuickButtons } from "../../UI/React/Components/quickButtons";
import { InfoDock } from "../../UI/React/Components/infoDock";
import { SaveUnitFrame, UnitFrame, UnitViewportAlt } from "shared/UI/React/Components/RarityStuff";
import { Anchor, BlankFrame, StyledWindow } from "shared/UI/React/Components/Styling";

const story = CreateReactStory(
	{
		react: React,
		reactRoblox: ReactRoblox,
		controls: {
			Radius: 0,
			unitId: 0,
		},
	},
	(props) => {
		const testSave: UnitSaveDataType = {
			unitId: props.controls.unitId,
			uniqueId: "",
			unitLevel: 0,
			Trait: Unit.Trait.None,
			unitExp: 0,
			obtainedAt: 0,
		};

		const component = (
			<>
				{/*<StyledWindow AnchorPoint={Anchor.Center} Size={new Vector2(1100, 600)}>*/}

				<BlankFrame
					Position={UDim2.fromScale(0.5, 0.5)}
					AnchorPoint={Anchor.Center}
					Size={UDim2.fromOffset(500, 200)}
				>
					<uilistlayout
						HorizontalAlignment={"Center"}
						FillDirection={"Horizontal"}
						Padding={new UDim(0, 15)}
					/>

					<BlankFrame Size={UDim2.fromOffset(200, 200)}>
						<SaveUnitFrame unitSaveData={testSave} />
					</BlankFrame>

					<BlankFrame Size={UDim2.fromOffset(200, 200)}>
						<UnitViewportAlt unitSaveData={testSave} />
					</BlankFrame>
				</BlankFrame>

				{/*</StyledWindow>*/}
			</>
		);

		return component;
	},
);

export = story;
