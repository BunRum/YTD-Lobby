import { Make } from "@rbxts/altmake/out";
import { BaseMenuController } from "../Components/BaseMenuController";
import { Database, findByKey, Services, utilities } from "@yuri/universal";
import { LobbyRemotes } from "shared/Networking/remotes";
import { Theme } from "shared/UI/React/Components/Theme";

const saveService = Services.Get("save");

interface ActButtonOptions {
	title: string;
	parent: Instance;
}

function createActButton(options: ActButtonOptions) {
	const { title, parent } = options;

	const act = new Instance("Frame");
	act.BackgroundTransparency = 1;
	act.Name = "Act";
	act.Parent = parent;

	const button = new Instance("ImageButton");
	button.AnchorPoint = new Vector2(0.5, 0.5);
	button.AutoButtonColor = false;
	button.AutoLocalize = false;
	button.BackgroundColor3 = Color3.fromRGB(0, 0, 0);
	button.BackgroundTransparency = 0.7;
	button.BorderSizePixel = 0;
	button.Name = "0";
	button.Position = new UDim2(0.5, 0, 0.5, 0);
	button.Size = new UDim2(1, 0, 1, 0);
	button.Parent = act;

	const buttonScale = new Instance("UIScale");
	buttonScale.Name = "1";
	buttonScale.Parent = button;

	const buttonCorner = new Instance("UICorner");
	buttonCorner.BottomLeftRadius = new UDim(0, 20);
	buttonCorner.BottomRightRadius = new UDim(0, 20);
	buttonCorner.TopLeftRadius = new UDim(0, 20);
	buttonCorner.TopRightRadius = new UDim(0, 20);
	buttonCorner.CornerRadius = new UDim(0, 20);
	buttonCorner.Name = "1";
	buttonCorner.Parent = button;

	const buttonStroke = new Instance("UIStroke");
	buttonStroke.Name = "2";
	buttonStroke.Thickness = 4;
	buttonStroke.Parent = button;

	const contentFrame = new Instance("Frame");
	contentFrame.AnchorPoint = new Vector2(0.5, 0.5);
	contentFrame.BackgroundTransparency = 1;
	contentFrame.Name = "5";
	contentFrame.Position = new UDim2(0.5, 0, 0.5, 0);
	contentFrame.Size = new UDim2(1, 0, 0.4, 0);
	contentFrame.Parent = button;

	const titleLabel = new Instance("TextLabel");
	titleLabel.AnchorPoint = new Vector2(0.5, 0.5);
	titleLabel.AutoLocalize = false;
	titleLabel.BackgroundTransparency = 1;
	titleLabel.Font = Theme.Fonts.FredokaOne;
	titleLabel.Name = "5";
	titleLabel.Position = new UDim2(0.5, 0, 0.5, 0);
	titleLabel.Size = new UDim2(1, 0, 1, 0);
	titleLabel.Text = title;
	titleLabel.TextColor3 = Color3.fromRGB(255, 255, 255);
	titleLabel.TextScaled = true;
	titleLabel.TextWrapped = true;
	titleLabel.Parent = contentFrame;

	const titleStroke = new Instance("UIStroke");
	titleStroke.Name = "2";
	titleStroke.Thickness = 4;
	titleStroke.ApplyStrokeMode = Enum.ApplyStrokeMode.Contextual;
	titleStroke.Parent = titleLabel;

	return { act, button };
}

export = class PlayMenuController extends BaseMenuController<PlayMenu, "Frame"> {
	selectedAct?: [number, GuiButton];
	selectedStage?: [number, GuiButton];

	constructor() {
		super("Play", "Frame");

		this.mainPanel.ButtonArea.Start.Activated.Connect(() => this.Play());

		this.onInitialize();
	}

	protected onInitialize(): void {
		Database.Acts.forEach((A) => {
			const { button } = createActButton({ title: A.actName, parent: this.mainPanel.Feed.Acts.ScrollingFrame });
			button.Activated.Connect(() => this.updateSelectedAct(A.actId, button));
		});

		const asd = utilities.arrayRange(0, 6);
		asd.forEach((s) => {
			const { button } = createActButton({
				title: `Stage: ${s}`,
				parent: this.mainPanel.Feed.Stages.ScrollingFrame,
			});
			button.Activated.Connect(() => this.updateSelectedStage(s, button));
		});
	}

	updateSelectedAct(actId: number, actButton: GuiButton) {
		if (this.selectedAct && this.selectedAct[0] !== actId) {
			this.selectedAct[1].BackgroundTransparency = 0.7;
			this.selectedAct[1].BackgroundColor3 = Theme.Colors.Black;
		}
		actButton.BackgroundTransparency = 0.2;
		actButton.BackgroundColor3 = Color3.fromRGB(0, 255, 0);
		this.selectedAct = [actId, actButton];
	}

	updateSelectedStage(Stage: number, stageButton: GuiButton) {
		if (this.selectedStage && this.selectedStage[0] !== Stage) {
			this.selectedStage[1].BackgroundTransparency = 0.7;
			this.selectedStage[1].BackgroundColor3 = Theme.Colors.Black;
		}
		stageButton.BackgroundTransparency = 0.2;
		stageButton.BackgroundColor3 = Color3.fromRGB(0, 255, 0);
		this.selectedStage = [Stage, stageButton];
	}

	showInfo() {
		const confirmedAct = this.selectedAct;
		const confirmedStage = this.selectedStage;

		const textArea = new Instance("Frame");
		textArea.BackgroundTransparency = 1;
		textArea.Name = "TextArea";
		textArea.Position = UDim2.fromScale(0.0204499, 0.0260191);
		textArea.Size = UDim2.fromScale(0.754601, 0.34085);
		textArea.Parent = this.mainPanel.Info; // <- change to your actual parent

		const lineHeight = 41 / 132;

		// Line 1
		const actNameText = new Instance("TextLabel");
		actNameText.BackgroundTransparency = 1;
		actNameText.Text = `${confirmedAct && findByKey(Database.Acts, "actId", confirmedAct?.[0])?.actName}`;
		actNameText.Size = UDim2.fromScale(1, lineHeight);
		actNameText.Position = UDim2.fromScale(0, 0);
		actNameText.TextXAlignment = Enum.TextXAlignment.Left;
		actNameText.Parent = textArea;

		// Line 2
		const stageText = new Instance("TextLabel");
		stageText.BackgroundTransparency = 1;
		stageText.Text = `Stage ${confirmedStage?.[0]}`;
		stageText.Size = UDim2.fromScale(1, lineHeight);
		stageText.Position = UDim2.fromScale(0, lineHeight);
		stageText.TextXAlignment = Enum.TextXAlignment.Left;
		stageText.Parent = textArea;

		// Line 3
		const wavesText = new Instance("TextLabel");
		wavesText.BackgroundTransparency = 1;
		wavesText.Text = `Waves: 15`;
		wavesText.Size = UDim2.fromScale(1, lineHeight);
		wavesText.Position = UDim2.fromScale(0, lineHeight * 2);
		wavesText.TextXAlignment = Enum.TextXAlignment.Left;
		wavesText.Parent = textArea;
	}

	Play() {
		const confirmedAct = this.selectedAct;
		const confirmedStage = this.selectedStage;
		if (confirmedAct && confirmedStage)
			LobbyRemotes.Client.Get("PlayRequest").SendToServer(confirmedAct[0], confirmedStage[0]);
	}
};
