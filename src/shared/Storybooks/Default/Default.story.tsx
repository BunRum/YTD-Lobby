import ReactRoblox from "@rbxts/react-roblox/src";
import React from "@rbxts/react/src";
import { CreateReactStory } from "@rbxts/ui-labs/src";
import { CreateQuickButtons } from "../../UI/Components/quickButtons";
import { InfoDock } from "../../UI/Components/infoDock";
import { TitleMenuStyled } from "../../UI/Menus/titleMenu";
import { UIController, UIControllerAlt } from "shared/UI/UIController";
import { ItemMenu } from "shared/UI/Menus/itemMenu";
import { StateRequest } from "shared/UI/UIController/types";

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
