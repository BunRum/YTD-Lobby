import ReactRoblox from "@rbxts/react-roblox/src";
import React from "@rbxts/react/src";
import { CreateReactStory } from "@rbxts/ui-labs/src";
import { CreateQuickButtons } from "../../UI/Components/quickButtons";
import { InfoDock } from "../../UI/Components/infoDock";
import { TitleMenuStyled } from "../../UI/Menus/titleMenu";
import { UnitViewport, UnitViewportAlt } from "shared/UI/Components/RarityStuff";
import { Anchor, BlankFrame, StyledWindow } from "shared/UI/Components/Styling";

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
			uniqueId: 0,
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
						<UnitViewport unitSaveData={testSave} Radius={props.controls.Radius} />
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
