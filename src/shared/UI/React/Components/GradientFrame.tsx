import React from "@rbxts/react";

interface GradientFrameProps {
	children?: React.ReactNode;
	anchorPoint?: Vector2;
	backgroundColor3?: Color3;
	position?: UDim2;
	size?: UDim2;
	cornerRadius?: UDim;
	gradient: ColorSequence;
	gradientRotation?: number;
	strokeThickness?: number;
	[key: string]: unknown;
}

export function GradientFrame(props: GradientFrameProps) {
	const {
		children,
		anchorPoint,
		backgroundColor3 = Color3.fromRGB(254, 254, 254),
		position,
		size,
		cornerRadius = new UDim(0.2, 0),
		gradient,
		gradientRotation = 90,
		strokeThickness = 0.04,
	} = props;

	return (
		<frame AnchorPoint={anchorPoint} BackgroundColor3={backgroundColor3} Position={position} Size={size} {...props}>
			<uicorner CornerRadius={cornerRadius} />
			<uistroke StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize} Thickness={strokeThickness} />
			<uigradient Color={gradient} Rotation={gradientRotation} />
			{children}
		</frame>
	);
}
