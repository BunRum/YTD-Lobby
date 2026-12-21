type SummonMenu = ScreenGui & {
	pulledContainer: Frame & {
		dismiss: TextButton;
		UIGradient: UIGradient;
		pulledFrame: Frame & {
			List: Frame & {
				UIGridLayout: UIGridLayout;
			};
			UIGradient: UIGradient;
			label: TextLabel & {
				["3"]: UIStroke;
			};
		};
	};
	index: Frame & {
		["1"]: UICorner;
		["3"]: UIAspectRatioConstraint;
	};
	main: Frame & {
		["1"]: UIAspectRatioConstraint;
		["2"]: UIScale;
		UICorner: UICorner;
		["4"]: UIGradient;
		textspace: Frame & {
			TextLabel: TextLabel & {
				UITextSizeConstraint: UITextSizeConstraint;
				UIStroke: UIStroke;
			};
		};
		decoration: Frame & {
			overlay: Frame & {
				UICorner: UICorner;
			};
			overlay2: Frame & {
				UICorner: UICorner;
			};
			BannerS: ImageLabel & {
				TextLabel: TextLabel & {
					UITextSizeConstraint: UITextSizeConstraint;
					UIStroke: UIStroke;
				};
			};
		};
		Dock: Frame & {
			TextLabel: TextLabel & {
				UITextSizeConstraint: UITextSizeConstraint;
				UIStroke: UIStroke;
			};
			UICorner: UICorner;
			UIStroke: UIStroke;
			AutoSellButtonFrame: Frame & {
				SellFable: ImageButton & {
					UICorner: UICorner;
					UIStroke: UIStroke;
					UIGradient: UIGradient;
					Lbl: TextLabel & {
						UITextSizeConstraint: UITextSizeConstraint;
						UIStroke: UIStroke;
					};
				};
				SellLeg: ImageButton & {
					UICorner: UICorner;
					UIStroke: UIStroke;
					UIGradient: UIGradient;
					Lbl: TextLabel & {
						UITextSizeConstraint: UITextSizeConstraint;
						UIStroke: UIStroke;
					};
				};
				SellEpic: ImageButton & {
					UICorner: UICorner;
					UIStroke: UIStroke;
					UIGradient: UIGradient;
					Lbl: TextLabel & {
						UITextSizeConstraint: UITextSizeConstraint;
						UIStroke: UIStroke;
					};
				};
				SellRare: ImageButton & {
					UICorner: UICorner;
					UIStroke: UIStroke;
					UIGradient: UIGradient;
					Lbl: TextLabel & {
						UITextSizeConstraint: UITextSizeConstraint;
						UIStroke: UIStroke;
					};
				};
			};
			UIGradient: UIGradient;
		};
		AreaBottom: Frame & {
			IndexB: Frame & {
				IndexB: ImageButton & {
					["1"]: UIScale;
					UIGradient: UIGradient;
					UICorner: UICorner;
					UIStroke: UIStroke;
					Lbl: TextLabel & {
						UITextSizeConstraint: UITextSizeConstraint;
						UIStroke: UIStroke;
					};
					["5"]: Frame;
				};
			};
			SummonButtonGroup: Frame & {
				["10x"]: Frame & {
					btn: ImageButton & {
						["5"]: Frame & {
							["5"]: TextLabel & {
								["1"]: UIStroke;
							};
						};
						["6"]: UIGradient;
						["2"]: UIStroke;
					};
					["2"]: Frame & {
						["2"]: Frame & {
							["2"]: Frame & {
								["1"]: UICorner;
								["3"]: Frame & {
									["1"]: Frame & {
										["1"]: UICorner;
										["2"]: UIGradient;
									};
									["4"]: TextLabel & {
										["1"]: UIStroke;
										["2"]: UITextSizeConstraint;
									};
									["3"]: Frame & {
										Mark0: Frame;
										Mark1: Frame;
										Mark2: Frame;
									};
									["2"]: UICorner;
								};
								["2"]: UIStroke;
							};
						};
					};
				};
				["1x"]: Frame & {
					btn: ImageButton & {
						["5"]: Frame & {
							["5"]: TextLabel & {
								["1"]: UIStroke;
							};
						};
						["6"]: UIGradient;
						["2"]: UIStroke;
					};
					["2"]: Frame & {
						["2"]: Frame & {
							["2"]: Frame & {
								["1"]: UICorner;
								["3"]: Frame & {
									["1"]: Frame & {
										["1"]: UICorner;
										["2"]: UIGradient;
									};
									["4"]: TextLabel & {
										["1"]: UIStroke;
										["2"]: UITextSizeConstraint;
									};
									["3"]: Frame & {
										Mark0: Frame;
										Mark1: Frame;
										Mark2: Frame;
									};
									["2"]: UICorner;
								};
								["2"]: UIStroke;
							};
						};
					};
				};
			};
		};
		UIStroke: UIStroke;
		Content: Frame & {
			MiddleUnit: Frame & {
				MiddleUnit: ViewportFrame & {
					MiddleUnit: UICorner;
					WorldModel: WorldModel;
				};
			};
			mainInfo: Frame & {
				unitName: TextLabel & {
					["1"]: UIStroke;
					["2"]: UITextSizeConstraint;
				};
				rarityName: TextLabel & {
					["1"]: UIStroke;
					["2"]: UITextSizeConstraint;
				};
			};
			RightUnit: Frame & {
				RightUnit: ViewportFrame & {
					RightUnit: UICorner;
					WorldModel: WorldModel;
				};
			};
			leftInfo: Frame & {
				unitName: TextLabel & {
					["1"]: UIStroke;
					["2"]: UITextSizeConstraint;
				};
				rarityName: TextLabel & {
					["1"]: UIStroke;
					["2"]: UITextSizeConstraint;
				};
			};
			LeftUnit: Frame & {
				LeftUnit: ViewportFrame & {
					LeftUnit: UICorner;
					WorldModel: WorldModel;
				};
			};
			rightInfo: Frame & {
				unitName: TextLabel & {
					["1"]: UIStroke;
					["2"]: UITextSizeConstraint;
				};
				rarityName: TextLabel & {
					["1"]: UIStroke;
					["2"]: UITextSizeConstraint;
				};
			};
		};
		BannerReset: ImageLabel & {
			LBl: TextLabel & {
				UITextSizeConstraint: UITextSizeConstraint;
				UIStroke: UIStroke;
			};
			Time: TextLabel & {
				["1"]: UIStroke;
				["2"]: UITextSizeConstraint;
			};
		};
	};
};
