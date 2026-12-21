import React from "@rbxts/react";

interface GradientTextLabelProps {
	text: string;
	position?: UDim2;
	size?: UDim2;
	anchorPoint?: Vector2;
	fontFace?: Font;
	textColor3?: Color3;
	textStrokeColor3?: Color3;
	gradient: ColorSequence;
	gradientRotation?: number;
	maxTextSize?: number;
	textScaled?: boolean;
	textXAlignment?: Enum.TextXAlignment;
	[key: string]: unknown;
}

export function GradientTextLabel(props: GradientTextLabelProps) {
	const {
		text,
		position,
		size,
		anchorPoint,
		fontFace,
		textColor3 = new Color3(1, 1, 1),
		textStrokeColor3 = new Color3(1, 1, 1),
		gradient,
		gradientRotation = 90,
		maxTextSize = 32,
		textScaled = true,
		textXAlignment,
	} = props;

	return (
		<textlabel
			AutoLocalize={false}
			Text={text}
			Position={position}
			Size={size}
			AnchorPoint={anchorPoint}
			FontFace={fontFace}
			TextColor3={textColor3}
			TextStrokeColor3={textStrokeColor3}
			TextScaled={textScaled}
			TextXAlignment={textXAlignment}
			BackgroundTransparency={1}
			{...props}
		>
			<uistroke Thickness={4} />
			<uigradient Color={gradient} Rotation={gradientRotation} />
			<uitextsizeconstraint MaxTextSize={maxTextSize} />
		</textlabel>
	);
}
