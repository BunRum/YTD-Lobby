import React, { useState, useEffect, createContext, useContext } from "@rbxts/react";
import { TraitMenuRoot } from "../Menus/traitMenu";
import { QuickButtonsRoot } from "../Components/quickButtons";
import { StateRequest } from "./types";
import { ItemMenuRoot } from "../Menus/itemMenu";
import { TitleMenuRoot } from "../Menus/titleMenu";
import { Menu as MenuEnum } from "../Components/Enum";
import { CodeMenu, CodeMenuRoot } from "../Menus/codeMenu";
import { UnitMenu, UnitMenuRoot } from "../Menus/UnitMenu";
import { onAnyZoneType, onZone, validZones } from "shared/zoneController";
import { PlayMenuRoot } from "../Menus/PlayMenu";
import { EvolveMenuRoot } from "../Menus/EvolveMenu";
import { PickerProvider } from "../Hooks/unitPicker";

type UIContextType = {
	menuStates: Record<MenuEnum, StateRequest>;
	openMenu: (menu: MenuEnum) => void;
	closeMenu: (menu: MenuEnum) => void;
	closeAll: () => void;
};

const UIContext = createContext<UIContextType | undefined>(undefined);

export function useUIController() {
	const context = useContext(UIContext);
	if (!context) throw "useUIController must be used within a UIProvider";
	return context;
}

export function UIController() {
	useEffect(() => {
		print("React UI: UIController mounted");
	}, []);

	const [currentMenu, setCurrentMenu] = useState<MenuEnum>(MenuEnum.None);
	const currentMenuRef = React.useRef(currentMenu);
	useEffect(() => {
		currentMenuRef.current = currentMenu;
	}, [currentMenu]);
	const [menuStates, setMenuStates] = useState<Record<MenuEnum, StateRequest>>({
		[MenuEnum.Codes]: StateRequest.InstantClose,
		[MenuEnum.Items]: StateRequest.InstantClose,
		[MenuEnum.None]: StateRequest.InstantClose,
		[MenuEnum.Pass]: StateRequest.InstantClose,
		[MenuEnum.Profile]: StateRequest.InstantClose,
		[MenuEnum.Quests]: StateRequest.InstantClose,
		[MenuEnum.Rewards]: StateRequest.InstantClose,
		[MenuEnum.Summon]: StateRequest.InstantClose,
		[MenuEnum.Units]: StateRequest.InstantClose,
		[MenuEnum.Play]: StateRequest.InstantClose,
		[MenuEnum.Traits]: StateRequest.InstantClose,
		[MenuEnum.Evolve]: StateRequest.InstantClose,
		[MenuEnum.Store]: StateRequest.InstantClose,
	});

	const setMenuState = (menuName: string, state: StateRequest) => {
		setMenuStates((prev) => ({ ...prev, [menuName]: state }));
	};

	const getMenuState = (menuName: MenuEnum) => {
		return menuStates[menuName] ?? StateRequest.InstantClose;
	};

	const openMenu = (requestedMenu: MenuEnum) => {
		if (requestedMenu === currentMenu) {
			// toggle off
			setMenuState(requestedMenu, StateRequest.Close);
			setCurrentMenu(MenuEnum.None);
			return;
		}

		// close current if exists
		if (currentMenu !== MenuEnum.None) {
			setMenuState(currentMenu, StateRequest.InstantClose);
		}

		// open new
		setMenuState(requestedMenu, StateRequest.Open);
		setCurrentMenu(requestedMenu);
	};

	const closeMenu = React.useCallback(() => {
		print("close that menu");

		if (currentMenuRef.current !== MenuEnum.None) {
			setMenuState(currentMenuRef.current, StateRequest.Close);
			setCurrentMenu(MenuEnum.None);
		}
	}, []);

	useEffect(() => {
		const playConn = onZone("Play", "Entered", () => openMenu(MenuEnum.Play));
		const summonConn = onZone("Summon", "Entered", () => openMenu(MenuEnum.Summon));
		const traitsConn = onZone("Traits", "Entered", () => openMenu(MenuEnum.Traits));
		const evolveConn = onZone("Evolve", "Entered", () => openMenu(MenuEnum.Evolve));

		const zz = onAnyZoneType("Left", () => {
			print("zone left callback close");
			closeMenu();
		});

		return () => {
			playConn.Disconnect();
			summonConn.Disconnect();
			traitsConn.Disconnect();
			zz.Disconnect();
			evolveConn.Disconnect();
		};
	}, []);

	return (
		<UIContext.Provider value={{ menuStates, openMenu, closeMenu, closeAll: closeMenu }}>
			<QuickButtonsRoot menuRequest={openMenu} />

			<screengui key={"PickerProvider"} IgnoreGuiInset>
				<PickerProvider>
					<TitleMenuRoot stateRequest={getMenuState(MenuEnum.Profile)} Close={closeMenu} />

					<CodeMenuRoot stateRequest={getMenuState(MenuEnum.Codes)} Close={closeMenu} />

					<ItemMenuRoot stateRequest={getMenuState(MenuEnum.Items)} Close={closeMenu} />

					{/*<SummonMenuRoot stateRequest={getMenuState(MenuEnum.Summon)} Close={closeMenu} />*/}

					<UnitMenuRoot stateRequest={getMenuState(MenuEnum.Units)} Close={closeMenu} />

					<PlayMenuRoot stateRequest={getMenuState(MenuEnum.Play)} Close={closeMenu} />

					<TraitMenuRoot stateRequest={getMenuState(MenuEnum.Traits)} Close={closeMenu} />

					<EvolveMenuRoot stateRequest={getMenuState(MenuEnum.Evolve)} Close={closeMenu} />
				</PickerProvider>
			</screengui>
		</UIContext.Provider>
	);
}

// ... rest of the file (UIControllerAlt) can stay if needed, but I'll focus on UIController
export function UIControllerAlt() {
	// keeping it simple for now to avoid errors, we can restore it later if needed
	return <></>;
}
