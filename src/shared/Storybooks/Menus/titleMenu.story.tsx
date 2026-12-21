import ReactRoblox from "@rbxts/react-roblox";
import React from "@rbxts/react";
import { CreateReactStory } from "@rbxts/ui-labs";
import { StateRequest } from "shared/UI/React/UIController/types";
import { TitleMenu } from "shared/UI/React/Menus/titleMenu";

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
				<TitleMenu stateRequest={StateRequest.Open} Close={() => {}} />
			</>
		);

		return component;
	},
);

export = story;
