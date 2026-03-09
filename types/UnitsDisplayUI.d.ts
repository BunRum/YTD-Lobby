type UnitsDisplayUI = ScreenGui & {
	CanvasGroup: ImageLabel & {
		Bottom: Frame & {
			UICorner: UICorner;
			UIStroke: UIStroke;
			UIGradient: UIGradient;
			UIAspectRatioConstraint: UIAspectRatioConstraint;
		};
		UICorner: UICorner;
		UIAspectRatioConstraint: UIAspectRatioConstraint;
		Units: Frame & {
			UICorner: UICorner;
			UIStroke: UIStroke;
			UIAspectRatioConstraint: UIAspectRatioConstraint;
			List: ScrollingFrame & {
				UIGridLayout: UIGridLayout;
			};
		};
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
		UIGradient: UIGradient;
		UIScale: UIScale;
		UIStroke: UIStroke;
		unitPreview: Frame & {
			Header: Frame & {
				UIGradient: UIGradient;
				UICorner: UICorner;
				unitName: TextLabel & {
					UITextSizeConstraint: UITextSizeConstraint;
					UIStroke: UIStroke;
				};
				Feed: ImageButton & {
					UICorner: UICorner;
					UIStroke: UIStroke;
				};
				rarityName: TextLabel & {
					UITextSizeConstraint: UITextSizeConstraint;
					UIStroke: UIStroke;
				};
			};
			Buttons: Frame & {
				Feed: ImageButton & {
					UICorner: UICorner;
					UIStroke: UIStroke;
				};
				Equip: ImageButton & {
					UICorner: UICorner;
					UIStroke: UIStroke;
				};
			};
			UICorner: UICorner;
			UIStroke: UIStroke;
			UIAspectRatioConstraint: UIAspectRatioConstraint;
			Preview: Frame;
		};
	};
}
