import { TweenService } from "@rbxts/services";
import Signal from "@rbxts/signal";
import Log from "@rbxts/log";

interface Menus {
	Units: UnitsDisplayUI;
	Codes: CodesMenu;
	Items: ItemDisplay;
}

type MenuUIObject = ScreenGui & {
	CanvasGroup: GuiObject & {
		UIScale: UIScale;
	};
};

export type MenuKeys = keyof Menus;
export type MenuKeyToValue<MK extends MenuKeys> = Menus[MK];

export type MenuValues = {
	[K in MenuKeys]: MenuKeyToValue<K>;
}[MenuKeys];
	
type MenuKeyFromValue<V> = {
	[K in MenuKeys]: Menus[K] extends V ? K : never;
}[MenuKeys];

const registeredMenus = new Map<MenuKeys, UIMenu<MenuKeys>>();

export const menuAdded = new Signal<(menuName: MenuKeys) => void>();

export function isMenuRegistered<M extends MenuKeys>(menuName: M): boolean {
	return registeredMenus.has(menuName);
}

export function registerMenu<MK extends MenuKeys>(Menu: UIMenu<MK>) {
	registeredMenus.set(Menu.Name, Menu);
	Menu.Initialize();
	menuAdded.Fire(Menu.Name);
}

export function getMenu<MK extends MenuKeys>(menuName: MK): Promise<UIMenu<MK>> {
	const existingMenu = registeredMenus.get(menuName) as UIMenu<MK> | undefined;

	if (existingMenu) {
		return Promise.resolve(existingMenu);
	}

	// if (existing) return Promise.resolve(existing);

	return new Promise((resolve) => {
		const connection = menuAdded.Connect((addedMenu) => {
			if (addedMenu === menuName) {
				connection.Disconnect();
				resolve(registeredMenus.get(menuName)! as UIMenu<MK>);
			}
		});
	});
}

export function allMenus() {
	return registeredMenus;
}

type wiringData = Array<{
	ListenerCallback: () => unknown; // when this is called it sends the output to the outputHandler
	outputHandler: (...args: unknown[]) => void;
	// Pipe Connector to Output
}>;

const OPEN_CLOSE_TWEEN = new TweenInfo(0.1, Enum.EasingStyle.Cubic);

let lastMenuOpened: MenuKeys | undefined;

function menuOpened<MK extends MenuKeys>(menuName: MK) {
	if (lastMenuOpened && lastMenuOpened !== menuName) {
		const previous = registeredMenus.get(lastMenuOpened);
		previous?.InstantClose();
	}

	lastMenuOpened = menuName;
}

function menuClosed<MK extends MenuKeys>(menuName: MK) {}

export abstract class UIMenu<MK extends MenuKeys> {
	isOpened: boolean = false;
	isClosed: boolean = true;

	protected Log!: (template: string, ...args: unknown[]) => void;

	constructor(
		protected Menu: MenuKeyToValue<MK>,
		public readonly Name: MK,
	) {
		Menu.Enabled = false;
		this.setupLogger();
	}

	private setupLogger() {
		const loggerLogic = (template: string, ...args: unknown[]) => {
			Log.Info(`[UIMenu:${this.Name}] ${template}`, ...args);
		};

		this.Log = loggerLogic;
	}

	public Initialize(): void {
		const closeButton = this.Menu.GetDescendants().find((D) => D.HasTag("closeButton"));

		if (closeButton && closeButton.IsA("ImageButton")) {
			closeButton.Activated.Connect(() => this.Close());
		}

		this.handleWiring?.();
		this.onInitialize?.();
		this.startHandlers?.();
		this.Render?.(); // for
	}

	protected onInitialize?(): void;

	protected onOpen?(): void;
	protected onClose?(): void;
	protected startHandlers?(): void;

	private OpenSettings() {
		menuOpened(this.Name);
		this.Menu.Enabled = true;
		this.isOpened = true;
		this.isClosed = false;

		this.onOpen?.();
	}

	public Open() {
		if (this.isOpened) {
			this.Close();
			return;
		}

		this.Menu.CanvasGroup.UIScale.Scale = 0;

		TweenService.Create(this.Menu.CanvasGroup.UIScale, OPEN_CLOSE_TWEEN, { Scale: 1 }).Play();

		this.OpenSettings();
	}

	public InstantOpen() {
		if (this.isOpened) {
			this.Close();
			return;
		}

		this.Menu.CanvasGroup.UIScale.Scale = 1;
		this.OpenSettings();
	}

	private CloseSettings() {
		this.isClosed = true;
		this.isOpened = false;
		this.onClose?.();
		menuClosed(this.Name);
	}

	public Close() {
		if (this.isClosed) return;
		this.CloseSettings();

		this.Menu.CanvasGroup.UIScale.Scale = 1;

		const closeTween = TweenService.Create(this.Menu.CanvasGroup.UIScale, OPEN_CLOSE_TWEEN, { Scale: 0 });

		closeTween.Play();
		closeTween.Completed.Once(() => (this.Menu.Enabled = false));
	}

	public InstantClose() {
		if (this.isClosed) return;

		this.CloseSettings();

		this.Menu.CanvasGroup.UIScale.Scale = 0;
		this.Menu.Enabled = false;
	}

	protected getWiring?(): wiringData;

	protected handleWiring() {}

	protected Render?(): void;
}
