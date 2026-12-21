import ReactRoblox from "@rbxts/react-roblox";
import React from "@rbxts/react";
import { CreateReactStory } from "@rbxts/ui-labs";
import { StateRequest } from "shared/UI/React/UIController/types";
import { UnitMenu } from "shared/UI/React/Menus/UnitMenu";
import { EvolveMenu } from "shared/UI/React/Menus/EvolveMenu";
import { PickerProvider } from "shared/UI/React/Hooks/unitPicker";

const story = CreateReactStory(
	{
		react: React,
		reactRoblox: ReactRoblox,
		controls: {
			unitId: 0,
		},
	},
	(props) => {
		const component = (
			<>
				<PickerProvider>
					<EvolveMenu stateRequest={StateRequest.Open} Close={() => {}} />
				</PickerProvider>
			</>
		);

		return component;
	},
);

export = story;
