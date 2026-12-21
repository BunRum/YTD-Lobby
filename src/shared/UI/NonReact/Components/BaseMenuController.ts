// src/client/Controllers/BaseMenuController.ts
import { Players, TweenService } from "@rbxts/services";
import { Janitor } from "@rbxts/janitor";
import { Services } from "@yuri/universal";
const UIService = Services.Get("ui");
export abstract class BaseMenuController<S extends ScreenGui = ScreenGui, P extends keyof S = any> {
	public guiName: string;
	public isSpecial: boolean;
	protected gui: S;
	protected mainPanel: S[P] & Instance;
	protected uiScale?: UIScale;
	protected janitor = new Janitor();
	protected isVisible = false;

	constructor(guiName: string, panelName: string = "main", isSpecial: boolean = false) {
		const menu = UIService.getUI<S>(guiName).await()[1] as S;
		this.guiName = guiName;
		this.gui = menu;
		this.mainPanel = this.gui.WaitForChild(panelName) as S[P] & Instance;
		this.isSpecial = isSpecial;

		if (!isSpecial) {
			// Find or create the UIScale object
			let scaleObj = this.mainPanel.FindFirstChildOfClass("UIScale");
			if (!scaleObj) {
				scaleObj = new Instance("UIScale");
				scaleObj.Parent = this.mainPanel;
			}
			this.uiScale = scaleObj;
			this.uiScale.Scale = 0;
		}

		this.gui.Enabled = false;
	}

	public show() {
		if (this.isVisible) return;
		this.isVisible = true;
		this.gui.Enabled = true;

		if (this.uiScale) {
			const tweenInfo = new TweenInfo(0.1, Enum.EasingStyle.Quad, Enum.EasingDirection.Out);
			TweenService.Create(this.uiScale, tweenInfo, { Scale: 1 }).Play();
		}
		this.onShow();
	}

	public hide(instant = false) {
			if (!this.isVisible) return;
			this.isVisible = false;

		if (this.uiScale && instant === false) {
			const tweenInfo = new TweenInfo(0.1, Enum.EasingStyle.Quad, Enum.EasingDirection.In);
			const tween = TweenService.Create(this.uiScale, tweenInfo, { Scale: 0 });
			tween.Completed.Once(() => {
				if (!this.isVisible) {
					this.gui.Enabled = false;
				}
			});
			tween.Play();
		} else {
			this.gui.Enabled = false;
		}

		this.onHide(); // Trigger subclass logic
	}

	public destroy() {
		this.janitor.Destroy();
		this.gui.Destroy();
	}

	protected onInitialize() {}
	protected onShow() {}
	protected onHide() {}
}
