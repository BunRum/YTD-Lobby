import ReactRoblox from "@rbxts/react-roblox/src";
import React from "@rbxts/react/src";
import { CreateReactStory } from "@rbxts/ui-labs/src";
import { StateRequest } from "shared/UI/UIController/types";
import { SummonMenu } from "shared/UI/Menus/summonMenu";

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
				<SummonMenu stateRequest={StateRequest.Open} Close={() => {}} />
			</>
		);

		return component;
	},
);

export = story;
