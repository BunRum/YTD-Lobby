import ReactRoblox from "@rbxts/react-roblox";
import React from "@rbxts/react";
import { CreateReactStory } from "@rbxts/ui-labs";
import { InfoDock } from "../../UI/React/Components/infoDock";
import { UIControllerAlt } from "shared/UI/React/UIController";

const story = CreateReactStory(
	{
		react: React,
		reactRoblox: ReactRoblox,
		controls: {},
	},
	(props) => {
		const component = (
			<>
				<InfoDock />
				<UIControllerAlt />
				{/* <TitleMenu/> */}
				{/* <TitleMenuStyled /> */}
				{/* <YuriModal /> */}
				{/* <UnitList/> */}
			</>
		);

		return component;
	},
);

export = story;
