type ItemDisplay = ScreenGui & {
	CanvasGroup: ImageLabel & {
		Top: Frame & {
			Close: ImageButton & {
				UIAspectRatioConstraint: UIAspectRatioConstraint;
			};
			UIGradient: UIGradient;
			Buttons: Folder;
			UICorner: UICorner;
			UIStroke: UIStroke;
			UIAspectRatioConstraint: UIAspectRatioConstraint;
			Frame: Frame & {
				UICorner: UICorner;
				TextBox: TextBox & {
					UITextSizeConstraint: UITextSizeConstraint;
					UIStroke: UIStroke;
				};
			};
		};
		Center: Frame & {
			Items: Frame & {
				UICorner: UICorner;
				UIStroke: UIStroke;
				List: ScrollingFrame & {
					UIGridLayout: UIGridLayout;
				};
			};
		};
		UIGradient: UIGradient;
		Bottom: Frame & {
			UICorner: UICorner;
			UIStroke: UIStroke;
			UIGradient: UIGradient;
			UIAspectRatioConstraint: UIAspectRatioConstraint;
		};
		UICorner: UICorner;
		UIStroke: UIStroke;
		UIAspectRatioConstraint: UIAspectRatioConstraint;
		UIScale: UIScale;
	};
}
