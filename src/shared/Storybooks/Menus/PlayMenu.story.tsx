import ReactRoblox from "@rbxts/react-roblox";
import React from "@rbxts/react";
import { CreateReactStory } from "@rbxts/ui-labs";
import { StateRequest } from "shared/UI/React/UIController/types";
import { UnitMenu } from "shared/UI/React/Menus/UnitMenu";
import { PlayMenu } from "shared/UI/React/Menus/PlayMenu";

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
				<PlayMenu stateRequest={StateRequest.Open} Close={() => {}} />
			</>
		);

		return component;
	},
);

export = story;
