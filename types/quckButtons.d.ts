type quckButtons = ScreenGui & {
	Buttons: Frame & {
		UIListLayout: UIListLayout;
		Items: ImageButton & {
			UIAspectRatioConstraint: UIAspectRatioConstraint;
		};
		Codes: ImageButton & {
			UIAspectRatioConstraint: UIAspectRatioConstraint;
		};
		Units: ImageButton & {
			UIAspectRatioConstraint: UIAspectRatioConstraint;
		};
	};
}
