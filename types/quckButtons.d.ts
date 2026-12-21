type quickButtons = ScreenGui & {
	Buttons: Frame & {
		["1"]: UIListLayout;
		["row-0"]: Frame & {
			["1"]: UIListLayout;
			Summon: ImageButton & {
				Summon: UIAspectRatioConstraint;
			};
			Units: ImageButton & {
				Units: UIAspectRatioConstraint;
			};
			["2"]: UIAspectRatioConstraint;
		};
		["row-1"]: Frame & {
			["1"]: UIListLayout;
			Items: ImageButton & {
				Items: UIAspectRatioConstraint;
			};
			Quests: ImageButton & {
				Quests: UIAspectRatioConstraint;
			};
			["2"]: UIAspectRatioConstraint;
		};
		Rewards: ImageButton & {
			Rewards: UIAspectRatioConstraint;
		};
		Pass: ImageButton & {
			Pass: UIAspectRatioConstraint;
		};
		["row-2"]: Frame & {
			["1"]: UIListLayout;
			Profile: ImageButton & {
				Profile: UIAspectRatioConstraint;
			};
			Codes: ImageButton & {
				Codes: UIAspectRatioConstraint;
			};
			["2"]: UIAspectRatioConstraint;
		};
	};
};
