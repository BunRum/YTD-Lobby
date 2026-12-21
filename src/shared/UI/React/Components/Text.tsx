import React, { useEffect } from "@rbxts/react";
import { TextService } from "@rbxts/services";
import { Theme } from "./Theme";

export function ScaledFitText(props: React.InstanceProps<TextLabel>) {
	const textRef = React.useRef<TextLabel>();
	const [textBounds, setTextBounds] = React.useState<Vector2>();
	const [size, setSize] = React.useState<UDim2>();

	useEffect(() => {
		if (!textRef.current) return;

		task.defer(() => {
			if (!textRef.current) return;

			const parent = textRef.current.Parent as GuiObject;
			if (!parent) return;

			const parentSize = parent.AbsoluteSize;
			if (parentSize.X === 0 || parentSize.Y === 0) return;

			const text = typeIs(props.Text, "string") ? props.Text : "";
			const textSize = typeIs(props.TextSize, "number") ? props.TextSize : 14;

			const bounds = TextService.GetTextSize(text, textSize, Theme.Fonts.FredokaOneName, new Vector2(200, 200));
			print(`Text bounds for "${text}":`, bounds);
			const scaleX = bounds.X / parentSize.X;
			const scaleY = bounds.Y / parentSize.Y;
			print(`scaleX: ${scaleX}, scaleY: ${scaleY}`);
			setTextBounds(bounds);
			setSize(UDim2.fromScale(scaleX, scaleY));
		});
	}, [props.Text, props.TextSize]);

	return (
		<textlabel AutoLocalize={false} {...props} ref={textRef} Size={size}>
			{props.children}
		</textlabel>
	);
}

export function TextStroke({ fontSize, Thickness }: { fontSize: number; Thickness: number }) {
	const [scaledThickness, setScaledThickness] = React.useState<number>(0);

	useEffect(() => {
		const scale = Thickness / fontSize;
		setScaledThickness(scale);
	}, [fontSize, Thickness]);

	return <uistroke Thickness={scaledThickness} StrokeSizingMode={"ScaledSize"}></uistroke>;
}

export function Text(props: React.InstanceProps<TextLabel>) {
	return (
		<textlabel
			AutoLocalize={false}
			Font={Theme.Fonts.FredokaOne}
			TextColor3={Theme.Colors.White}
			TextScaled={true}
			BackgroundTransparency={1}
			BorderSizePixel={0}
			{...props}
		>
			{props.children}
		</textlabel>
	);
}
