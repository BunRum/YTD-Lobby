type UnitMenu = ScreenGui & {
	Canvas: Frame & {
		Top: Frame & {
			UIGradient: UIGradient;
			Close: ImageButton & {
				UIAspectRatioConstraint: UIAspectRatioConstraint;
			};
			UICorner: UICorner;
			Frame: Frame & {
				UICorner: UICorner;
				TextBox: TextBox & {
					UITextSizeConstraint: UITextSizeConstraint;
					UIStroke: UIStroke;
				};
			};
			UIAspectRatioConstraint: UIAspectRatioConstraint;
			UIStroke: UIStroke;
		};
		UIAspectRatioConstraint: UIAspectRatioConstraint;
		UIGradient: UIGradient;
		UIScale: UIScale;
		UICorner: UICorner;
		UIStroke: UIStroke;
		Content: Frame & {
			unitPreviewPanel: Frame & {
				UICorner: UICorner;
				UIStroke: UIStroke;
				UIAspectRatioConstraint: UIAspectRatioConstraint;
				Preview: Frame & {
					ViewportPreview: ViewportFrame;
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
							TextLabel: TextLabel & {
								UIStroke: UIStroke;
							};
							UIGradient: UIGradient;
						};
						Equip: ImageButton & {
							UICorner: UICorner;
							UIStroke: UIStroke;
							UIGradient: UIGradient;
							TextLabel: TextLabel & {
								UIStroke: UIStroke;
							};
						};
					};
				};
			};
			Units: Frame & {
				UICorner: UICorner;
				UIStroke: UIStroke;
				UIAspectRatioConstraint: UIAspectRatioConstraint;
				List: ScrollingFrame & {
					UIGridLayout: UIGridLayout;
				};
			};
		};
		Bottom: Frame & {
			UICorner: UICorner;
			UIStroke: UIStroke;
			UIGradient: UIGradient;
			UIAspectRatioConstraint: UIAspectRatioConstraint;
		};
	};
	TeamsContainer: Frame & {
		UIGradient: UIGradient;
		TeamList: ScrollingFrame & {
			UIGridLayout: UIGridLayout;
			Template: Folder;
			teamSlotContainer: Frame & {
				UICorner: UICorner;
				UIStroke: UIStroke;
				UIGradient: UIGradient;
				Content: Frame & {
					UnitListContainer: Frame & {
						UICorner: UICorner;
						UIStroke: UIStroke;
						UIGradient: UIGradient;
						List: Frame & {
							UIGridLayout: UIGridLayout;
						};
					};
					teamName: TextLabel & {
						UITextSizeConstraint: UITextSizeConstraint;
						UIStroke: UIStroke;
					};
					ImageButton: ImageButton & {
						UIAspectRatioConstraint: UIAspectRatioConstraint;
					};
				};
			};
		};
		UICorner: UICorner;
		UIStroke: UIStroke;
		Header: Frame & {
			UIGradient: UIGradient;
			Close: ImageButton & {
				UIAspectRatioConstraint: UIAspectRatioConstraint;
			};
			UICorner: UICorner;
			UIStroke: UIStroke;
			teamName: TextLabel & {
				UIStroke: UIStroke;
			};
		};
		Footer: Frame & {
			UICorner: UICorner;
			UIStroke: UIStroke;
			UIGradient: UIGradient;
		};
	};
};
