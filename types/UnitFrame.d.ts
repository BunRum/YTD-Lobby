type UnitFrame = {
	container: Frame;
	outer: {
		outer: ImageLabel;
		glow: ImageLabel;
		outerGradient: UIGradient;
		glowGradient: UIGradient;
	};
	inner: ImageLabel;
	vf: ViewportFrame;
	wm: WorldModel;
};
