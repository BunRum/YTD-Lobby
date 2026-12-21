type PlayMenu = ScreenGui & {
	Frame: Frame & {
		["1"]: UIAspectRatioConstraint;
		["2"]: UIScale;
		UICorner: UICorner;
		UIGradient: UIGradient;
		ButtonArea: Frame & {
			Start: ImageButton & {
				["1"]: UICorner;
				Label: TextLabel & {
					["2"]: UIStroke;
				};
				["6"]: UIGradient;
				["2"]: UIStroke;
			};
		};
		Bottom: Frame & {
			UICorner: UICorner;
			UIStroke: UIStroke;
			["3"]: Frame & {
				["3"]: ImageButton & {
					["5"]: Frame & {
						["5"]: TextLabel & {
							["2"]: UIStroke;
						};
					};
					["2"]: UIStroke;
				};
			};
		};
		UIStroke: UIStroke;
		Feed: Frame & {
			divider: Frame;
			UICorner: UICorner;
			UIStroke: UIStroke;
			Acts: Frame & {
				ScrollingFrame: ScrollingFrame & {
					["1"]: UIGridLayout;
					Template: Folder & {
						Act: Frame & {
							["0"]: ImageButton & {
								["5"]: Frame & {
									["5"]: TextLabel & {
										["2"]: UIStroke;
									};
								};
								["2"]: UIStroke;
							};
						};
					};
				};
			};
			Stages: Frame & {
				ScrollingFrame: ScrollingFrame & {
					["1"]: UIGridLayout;
				};
			};
		};
		Info: Frame & {
			UICorner: UICorner;
			img: ImageLabel & {
				UICorner: UICorner;
			};
			UnitSlots: Frame & {
				UICorner: UICorner;
				UIStroke: UIStroke;
				UIGradient: UIGradient;
				["5"]: UIGridLayout;
			};
			UIStroke: UIStroke;
		};
	};
}
