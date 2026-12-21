import Object from "@rbxts/object-utils";
import { BaseMenuController } from "../Components/BaseMenuController";
import { AnimateButton } from "../Components/Button";
import { UIController } from "../initializeMenus";

export = class quickButtonsController extends BaseMenuController<quickButtons, "Buttons"> {
	private buttons;

	constructor() {
		super("quickButtons", "Buttons", true);

		this.buttons = {
			Summon: this.mainPanel["row-0"].Summon,
			Units: this.mainPanel["row-0"].Units,
			Items: this.mainPanel["row-1"].Items,
			Quests: this.mainPanel["row-1"].Quests,
			Profile: this.mainPanel["row-2"].Profile,
			Codes: this.mainPanel["row-2"].Codes,
			Rewards: this.mainPanel.Rewards,
			Pass: this.mainPanel.Pass,
		};

		this.onInitialize();
	}

	protected onInitialize(): void {
		this.show();

		for (const [name, btn] of Object.entries(this.buttons)) {
			AnimateButton(btn);
			const menuName = btn.GetAttribute("menuName") as string;
			btn.Activated.Connect(() => UIController.openMenu(menuName));
		}
	}
};
