import ReactRoblox from "@rbxts/react-roblox/src";
import React from "@rbxts/react/src";
import { CreateReactStory } from "@rbxts/ui-labs/src";
import { CreateQuickButtons } from "../../UI/Components/quickButtons";
import { InfoDock } from "../../UI/Components/infoDock";
import { TitleMenuStyled } from "../../UI/Menus/titleMenu";
import { UnitViewport, UnitViewportAlt } from "shared/UI/Components/RarityStuff";
import { Anchor, StyledWindow } from "shared/UI/Components/Styling";
import { TraitMenu } from "shared/UI/Menus/traitMenu";
import { StateRequest } from "shared/UI/UIController/types";

const story = CreateReactStory(
	{
		react: React,
		reactRoblox: ReactRoblox,
		controls: {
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
				<TraitMenu stateRequest={StateRequest.Open} unitSaveData={testSave} Close={() => {}} />
			</>
		);

		return component;
	},
);

export = story;
