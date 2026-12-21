import { Make } from "@rbxts/altmake/out";
import { Animate } from "shared/UI/testAnimHelp";
export function AnimateButton(btn: GuiButton) {
	const btngroup: Frame = Make("Frame", {
		Parent: btn.Parent,
		Size: btn.Size,
		BackgroundTransparency: 1,
		Position: btn.Position,
		LayoutOrder: btn.LayoutOrder,
		AnchorPoint: btn.AnchorPoint,
	});
	btn.Parent = btngroup;
	btn.Size = UDim2.fromScale(1, 1);
	btn.AnchorPoint = new Vector2(0.5, 0.5);
	btn.Position = UDim2.fromScale(0.5, 0.5);	
	btn.AutoButtonColor = false;

	const btnscale = btn.FindFirstChildOfClass("UIScale") ?? Make("UIScale", { Parent: btn });

	const animator = new Animate({ initialState: 1, initialDuration: 0.2 }, (v) => {
		btnscale.Scale = v;
	});

	let hovered = false;
	let pressed = false;

	const updateScale = () => {
		if (pressed) {
			animator.to(0.95, 0.12);
		} else if (hovered) {
			animator.to(1.05, 0.2);
		} else {
			animator.to(1, 0.2);
		}
	};

	btn.MouseEnter.Connect(() => {
		hovered = true;
		updateScale();
	});

	btn.MouseLeave.Connect(() => {
		hovered = false;
		updateScale();
	});

	btn.InputBegan.Connect((input) => {
		if (input.UserInputType === Enum.UserInputType.MouseButton1) {
			pressed = true;
			updateScale();
		}
	});

	btn.InputEnded.Connect((input) => {
		if (input.UserInputType === Enum.UserInputType.MouseButton1) {
			pressed = false;
			updateScale();
		}
	});

	return { btn, newContainer: btngroup };
}
