import React from "@rbxts/react";
import { Theme } from "./Theme";

type BannerProps = {
	Text: string;
	AnchorPoint?: Vector2;
	Position?: UDim2;
	Size?: UDim2;
	Color?: Color3;
};

const BLANKBANNER = "rbxassetid://136527564253286";
export function YuriBannerAlt(props: BannerProps) {
	return (
		<imagelabel
			AnchorPoint={props.AnchorPoint}
			BackgroundTransparency={1}
			Image={BLANKBANNER}
			key={"Banner"}
			Position={props.Position}
			Size={props.Size}
			ImageColor3={props.Color}
		>
			<textlabel AutoLocalize={false}
				key={"TextLabel"}
				BackgroundTransparency={1}
				FontFace={Theme.Fonts.FredokaOneFace}
				Position={UDim2.fromScale(0.114219, 0.2)}
				Size={UDim2.fromScale(0.463869, 0.588235)}
				Text={props.Text}
				TextColor3={new Color3(1, 1, 1)}
				TextScaled={true}
				TextXAlignment={Enum.TextXAlignment.Left}
			>
				<uistroke key={"UIStroke"} StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize} Thickness={0.08} />

				<uitextsizeconstraint key={"UITextSizeConstraint"} MaxTextSize={50} />
			</textlabel>
		</imagelabel>
	);
}

export function YuriBanner(props: { Text: string }) {
	return (
		<imagelabel
			AnchorPoint={new Vector2(1, 0.5)}
			BackgroundTransparency={1}
			Image={"rbxassetid://95628053687437"}
			key={"Banner"}
			Position={UDim2.fromScale(0.574194, 0.0320988)}
			Size={UDim2.fromScale(0.63871, 0.185185)}
		>
			<textlabel
				AutoLocalize={false}
				key={"TextLabel"}
				BackgroundTransparency={1}
				FontFace={Theme.Fonts.FredokaOneFace}
				Position={UDim2.fromScale(0.114219, 0.2)}
				Size={UDim2.fromScale(0.463869, 0.588235)}
				Text={props.Text}
				TextColor3={new Color3(1, 1, 1)}
				TextScaled={true}
				TextXAlignment={Enum.TextXAlignment.Left}
			>
				<uistroke key={"UIStroke"} StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize} Thickness={0.08} />

				<uitextsizeconstraint key={"UITextSizeConstraint"} MaxTextSize={50} />
			</textlabel>

			<uigradient
				key={"UIGradient"}
				Color={
					new ColorSequence([
						new ColorSequenceKeypoint(0, Color3.fromRGB(255, 0, 4)),
						new ColorSequenceKeypoint(1, Color3.fromRGB(75, 147, 255)),
					])
				}
				Enabled={false}
				Rotation={90}
			/>

			<uiaspectratioconstraint key={"UIAspectRatioConstraint"} AspectRatio={6.6} />
		</imagelabel>
	);
}
