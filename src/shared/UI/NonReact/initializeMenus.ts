import { onZone, onAnyZoneType } from "shared/zoneController";
import { BaseMenuController } from "./Components/BaseMenuController";

const path = $getModuleTree("./Menus");

function resolveModuleTree([root, parts]: [root: Instance, parts: string[]]) {
	let instance = root;
	for (const part of parts) {
		const child = instance.FindFirstChild(part);
		if (!child) {
			throw `Unable to find ${instance.GetFullName()}.${part}`;
		}
		instance = child;
	}
	return instance;
}

class UIControllerClass {
	private Menus = new Map<string, BaseMenuController>();
	private currentMenu?: string;

	Start() {
		const resolvedPathInstance = resolveModuleTree(path);
		resolvedPathInstance.GetChildren().forEach((C) => {
			if (classIs(C, "ModuleScript")) {
				task.spawn(() => {
					const classModule = require(C) as new () => BaseMenuController;
					const createdMenu = new classModule();
					this.Menus.set(createdMenu.guiName, createdMenu);
				});
			}
		});

		const playConn = onZone("Play", "Entered", () => this.openMenu("Play"));
		const summonConn = onZone("Summon", "Entered", () => this.openMenu("Summon"));
		const traitsConn = onZone("Traits", "Entered", () => this.openMenu("Traits"));
		const evolveConn = onZone("Evolve", "Entered", () => this.openMenu("Evolve"));

		const zz = onAnyZoneType("Left", () => {
			print("zone left callback close");
			this.closeMenu();
		});
	}

	openMenu(menuName: string) {
		print("Requested Menu:", menuName);
		if (menuName === this.currentMenu) {
			this.closeMenu();
			return;
		}

		if (this.currentMenu) {
			this.closeMenu(true);
		}

		this.Menus.get(menuName)?.show();
		this.currentMenu = menuName;
	}

	closeMenu(instant = false) {
		if (this.currentMenu) {
			this.Menus.get(this.currentMenu)?.hide(instant);
			this.currentMenu = undefined;
		}
	}
}
export const UIController = new UIControllerClass();
