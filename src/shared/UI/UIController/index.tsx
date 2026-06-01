import React, { useState } from "@rbxts/react/src";
import { BlankFrame } from "../Components/Styling";
import { TraitMenu, TraitMenuRoot } from "../Menus/traitMenu";
import { TitleMenuRoot, TitleMenuStyled } from "../Menus/titleMenu";
import { Function } from "@rbxts/net/out/server";
import { CreateQuickButtons, QuickButtonsRoot } from "../Components/quickButtons";
import { StateRequest } from "./types";
import { CodeMenu } from "../Menus/codeMenu";
import { ItemMenu, ItemMenuRoot } from "../Menus/itemMenu";
import { SummonMenu, SummonMenuRoot } from "../Menus/summonMenu";

export function UIController() {
	const [currentMenu, setCurrentMenu] = useState<string>("None");
	const [menuStates, setMenuStates] = useState<Record<string, StateRequest>>({});

	const setMenuState = (menuName: string, state: StateRequest) => {
		setMenuStates((prev) => ({ ...prev, [menuName]: state }));
	};

	const getMenuState = (menuName: string) => {
		return menuStates[menuName];
	};

	const menuRequest = (requestedMenu: string) => {
		if (requestedMenu === currentMenu) {
			// toggle off
			setMenuState(requestedMenu, StateRequest.Close);
			setCurrentMenu("None");
			return;
		}

		// close current if exists
		if (currentMenu !== "None") {
			setMenuState(currentMenu, StateRequest.InstantClose);
		}

		// open new
		setMenuState(requestedMenu, StateRequest.Open);
		setCurrentMenu(requestedMenu);
	};

	const closeRequest = () => {
		if (currentMenu !== "None") {
			setMenuState(currentMenu, StateRequest.Close);
			setCurrentMenu("None");
		}
	};
	return (
		<>
			<QuickButtonsRoot menuRequest={menuRequest} />
			<TitleMenuRoot stateRequest={getMenuState("Profile")} Close={closeRequest} />
			<TraitMenuRoot stateRequest={getMenuState("Units")} Close={closeRequest} />
			<ItemMenuRoot stateRequest={getMenuState("Items")} Close={closeRequest} />

			{/*{<SummonMenu stateRequest={getMenuState("Store")} Close={closeRequest} />}*/}
			<SummonMenuRoot stateRequest={getMenuState("Store")} Close={closeRequest} />
		</>
	);
}

export function UIControllerAlt() {
	const [currentMenu, setCurrentMenu] = useState<string>("None");
	const [menuStates, setMenuStates] = useState<Record<string, StateRequest>>({});

	const setMenuState = (menuName: string, state: StateRequest) => {
		setMenuStates((prev) => ({ ...prev, [menuName]: state }));
	};

	const getMenuState = (menuName: string) => {
		return menuStates[menuName];
	};

	const menuRequest = (requestedMenu: string) => {
		if (requestedMenu === currentMenu) {
			// toggle off
			setMenuState(requestedMenu, StateRequest.Close);
			setCurrentMenu("None");
			return;
		}

		// close current if exists
		if (currentMenu !== "None") {
			setMenuState(currentMenu, StateRequest.InstantClose);
		}

		// open new
		setMenuState(requestedMenu, StateRequest.Open);
		setCurrentMenu(requestedMenu);
	};

	const closeRequest = () => {
		if (currentMenu !== "None") {
			setMenuState(currentMenu, StateRequest.Close);
			setCurrentMenu("None");
		}
	};

	return (
		<>
			<CreateQuickButtons menuRequest={menuRequest} />

			<TitleMenuStyled stateRequest={getMenuState("Profile")} Close={closeRequest} />

			<TraitMenu
				unitSaveData={{
					unitId: 0,
					uniqueId: 0,
					unitLevel: 0,
					Trait: Unit.Trait.None,
					unitExp: 0,
					obtainedAt: 0,
				}}
				stateRequest={getMenuState("Units")}
				Close={closeRequest}
			/>

			<CodeMenu stateRequest={getMenuState("Codes")} Close={closeRequest} />

			<ItemMenu stateRequest={getMenuState("Items")} Close={closeRequest} />
		</>
	);
}
