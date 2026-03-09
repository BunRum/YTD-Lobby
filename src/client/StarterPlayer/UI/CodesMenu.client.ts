import { RunService } from "@rbxts/services";
import { Services } from "@yuri/universal";
import { registerMenu, UIMenu } from "shared/UIMenu";

const UIService = Services.Get("ui");

const SUCCESS_COLOR = Color3.fromRGB(0, 255, 0);
const FAIL_COLOR = Color3.fromRGB(255, 0, 0);
const VISIBLE_TIME = 1;

export class CodesMenuUI extends UIMenu<"Codes"> {
	inputText: string = "";
	SuccessStateThread?: RBXScriptConnection;

	protected startHandlers(): void {
		const Textbox = this.getTextBox();
		Textbox.FocusLost.Connect(() => this.textChanged(Textbox.Text));
		
		UIService.handleButton(this.getInner().Redeem, () => this.Redeem())
	
	}

	getInner() {
		return this.Menu.CanvasGroup.Frame
	}
	
	getTextBox() {
		return this.getInner().InputBox.TextBox;
	}

	textChanged(Text: string) {
		const FormattedText =
		this.inputText = Text;
	}
	
	Redeem() {
		this.CodeFailed();
	}
	
	getSuccessStateObject() {
		return this.getInner().SuccessState;
	}
	
	showSuccessState() {
		this.getSuccessStateObject().Visible = true;
		this.SuccessStateThread?.Disconnect();
		const startTime = os.clock();
		this.SuccessStateThread = RunService.Heartbeat.Connect(() => {
			if ((os.clock() - startTime) >= VISIBLE_TIME) {
				this.getSuccessStateObject().Visible = false;
			}
		})
	}
	
	CodeFailed() {
		this.showSuccessState()
		this.getSuccessStateObject().TextColor3 = FAIL_COLOR;
		this.getSuccessStateObject().Text = "Code Failed.";
	}
	
	CodeSuccess() {
		this.showSuccessState()
		this.getSuccessStateObject().TextColor3 = SUCCESS_COLOR;
		this.getSuccessStateObject().Text = "Code Success!";
	}
}

(async () => {
	const CodesMenu = await UIService.getUI<CodesMenu>("CodesMenu");

	const Menu = new CodesMenuUI(CodesMenu, "Codes");
	registerMenu(Menu)
})();
