// import { RunService } from "@rbxts/services";
// import { Services } from "@yuri/universal";
// import { registerMenu, UIMenu } from "shared/UIMenu";
// import { Janitor } from "@rbxts/janitor";

// const UIService = Services.Get("ui");

// const SUCCESS_COLOR = Color3.fromRGB(0, 255, 0);
// const FAIL_COLOR = Color3.fromRGB(255, 0, 0);
// const VISIBLE_TIME = 1;

// export class CodesMenuUI extends UIMenu<"Codes"> {
// 	inputText: string = "";
// 	SuccessStateThread?: RBXScriptConnection;
// 	private janitor = new Janitor();

// 	protected startHandlers(): void {
// 		const Textbox = this.getTextBox();
// 		const focusConn = Textbox.FocusLost.Connect(() => this.textChanged(Textbox.Text));
// 		this.janitor.Add(focusConn, "Disconnect");

// 		UIService.handleButton(this.getInner().Redeem, () => this.Redeem());
// 	}

// 	getInner() {
// 		return this.Menu.CanvasGroup.Frame;
// 	}

// 	getTextBox() {
// 		return this.getInner().InputBox.TextBox;
// 	}

// 	textChanged(Text: string) {
// 		const FormattedText = (this.inputText = Text);
// 	}

// 	Redeem() {
// 		this.CodeFailed();
// 	}

// 	getSuccessStateObject() {
// 		return this.getInner().SuccessState;
// 	}

// 	showSuccessState() {
// 		this.getSuccessStateObject().Visible = true;
// 		this.SuccessStateThread?.Disconnect();
// 		const startTime = os.clock();
// 		const conn = RunService.Heartbeat.Connect(() => {
// 			if (os.clock() - startTime >= VISIBLE_TIME) {
// 				this.getSuccessStateObject().Visible = false;
// 			}
// 		});
// 		this.SuccessStateThread = conn;
// 		this.janitor.Add(conn, "Disconnect");
// 	}

// 	CodeFailed() {
// 		this.showSuccessState();
// 		this.getSuccessStateObject().TextColor3 = FAIL_COLOR;
// 		this.getSuccessStateObject().Text = "Code Failed.";
// 	}

// 	CodeSuccess() {
// 		this.showSuccessState();
// 		this.getSuccessStateObject().TextColor3 = SUCCESS_COLOR;
// 		this.getSuccessStateObject().Text = "Code Success!";
// 	}

// 	protected onClose(): void {
// 		this.janitor.Cleanup();
// 		this.SuccessStateThread = undefined;
// 	}
// }

// (async () => {
// 	const CodesMenu = await UIService.getUI<CodesMenu>("CodesMenu");

// 	const Menu = new CodesMenuUI(CodesMenu, "Codes");
// 	registerMenu(Menu);
// })();
