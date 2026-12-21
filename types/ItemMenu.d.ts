type ItemMenu = ScreenGui & {
	Frame: Frame & {
		Close: ImageButton;
		UICorner: UICorner;
		Banner: ImageLabel & {
			TextLabel: TextLabel & {
				UITextSizeConstraint: UITextSizeConstraint;
				UIStroke: UIStroke;
			};
		};
		UIGradient: UIGradient;
		UIScale: UIScale;
		UIAspectRatioConstraint: UIAspectRatioConstraint;
		Frame: Frame & {
			Search: Frame & {
				["1"]: UICorner;
				["Search box"]: TextBox & {
					["1"]: UIStroke;
					["2"]: UITextSizeConstraint;
				};
				["2"]: UIStroke;
			};
			Buttons: Frame & {
				items: ImageButton & {
					TextLabel: TextLabel & {
						UITextSizeConstraint: UITextSizeConstraint;
						UIStroke: UIStroke;
					};
					UICorner: UICorner;
					UIStroke: UIStroke;
					UIAspectRatioConstraint: UIAspectRatioConstraint;
					UIGradient: UIGradient;
				};
				UIGridLayout: UIGridLayout;
				Food: ImageButton & {
					TextLabel: TextLabel & {
						UITextSizeConstraint: UITextSizeConstraint;
						UIStroke: UIStroke;
					};
					UICorner: UICorner;
					UIStroke: UIStroke;
					UIAspectRatioConstraint: UIAspectRatioConstraint;
					UIGradient: UIGradient;
				};
				Gifts: ImageButton & {
					TextLabel: TextLabel & {
						UITextSizeConstraint: UITextSizeConstraint;
						UIStroke: UIStroke;
					};
					UICorner: UICorner;
					UIStroke: UIStroke;
					UIAspectRatioConstraint: UIAspectRatioConstraint;
					UIGradient: UIGradient;
				};
				All: ImageButton & {
					TextLabel: TextLabel & {
						UITextSizeConstraint: UITextSizeConstraint;
						UIStroke: UIStroke;
					};
					UICorner: UICorner;
					UIStroke: UIStroke;
					UIAspectRatioConstraint: UIAspectRatioConstraint;
					UIGradient: UIGradient;
				};
				UIAspectRatioConstraint: UIAspectRatioConstraint;
				Evo: ImageButton & {
					TextLabel: TextLabel & {
						UITextSizeConstraint: UITextSizeConstraint;
						UIStroke: UIStroke;
					};
					UICorner: UICorner;
					UIStroke: UIStroke;
					UIAspectRatioConstraint: UIAspectRatioConstraint;
					UIGradient: UIGradient;
				};
			};
			UICorner: UICorner;
			UIStroke: UIStroke;
			UIGradient: UIGradient;
		};
		Content: Frame & {
			UIListLayout: UIListLayout;
			List: ScrollingFrame & {
				UIGridLayout: UIGridLayout;
			};
		};
		UIStroke: UIStroke;
	};
};
