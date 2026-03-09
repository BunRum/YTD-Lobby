type CodesMenu = ScreenGui & {
	CanvasGroup: CanvasGroup & {
		UIAspectRatioConstraint: UIAspectRatioConstraint;
		Frame: Frame & {
			Close: ImageButton & {
				UIAspectRatioConstraint: UIAspectRatioConstraint;
			};
			UICorner: UICorner;
			SuccessState: TextLabel & {
				UIStroke: UIStroke;
			};
			InputBox: Frame & {
				UICorner: UICorner;
				UIStroke: UIStroke;
				TextBox: TextBox & {
					UITextSizeConstraint: UITextSizeConstraint;
					UIStroke: UIStroke;
				};
			};
			UIGradient: UIGradient;
			Redeem: ImageButton & {
				UICorner: UICorner;
				UIStroke: UIStroke;
				UIGradient: UIGradient;
				TextLabel: TextLabel & {
					UIStroke: UIStroke;
				};
			};
			UIStroke: UIStroke;
			Bottom: Frame & {
				UICorner: UICorner;
			};
			TextLabel: TextLabel & {
				UIStroke: UIStroke;
			};
		};
		Banner: ImageLabel & {
			TextLabel: TextLabel & {
				UIStroke: UIStroke;
			};
		};
		UIScale: UIScale;
	};
}
