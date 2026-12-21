import ReactRoblox from "@rbxts/react-roblox";
import React from "@rbxts/react";
import { CreateReactStory } from "@rbxts/ui-labs";
import { TraitMenu } from "shared/UI/React/Menus/traitMenu";
import { StateRequest } from "shared/UI/React/UIController/types";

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
			uniqueId: "",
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
