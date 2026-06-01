import React from "@rbxts/react/src";
import { YuriBanner } from "../Components/Banner";
import { GradientTextLabel } from "../Components/GradientTextLabel";
import {
	Anchor,
	StyledButton,
	GreenGradient,
	SearchBar,
	BlankFrame,
	TextBoxBar,
	BlankFrameAlt,
	DefaultGradient2,
} from "../Components/Styling";
import { type UIMenuProps } from "../UIController/types";
import { useMenuScale } from "../Components/useMenuScale";
import { Theme } from "../Components/Theme";

export function CodeMenu(props: UIMenuProps) {
	const [search, setSearch] = React.useState("");

	const scale = useMenuScale(props.stateRequest);

	return (
		<canvasgroup
			key={"CanvasGroup"}
			AnchorPoint={new Vector2(0.5, 0.5)}
			BackgroundTransparency={1}
			Position={UDim2.fromScale(0.5, 0.5)}
			Size={UDim2.fromScale(0.397425, 0.341935)}
		>
			<uiscale key={"UIScale"} Scale={scale} />
			<frame
				key={"Frame"}
				AnchorPoint={new Vector2(0.5, 0.5)}
				BackgroundColor3={new Color3(1, 1, 1)}
				Position={UDim2.fromScale(0.5, 0.556579)}
				Size={UDim2.fromScale(0.892737, 0.843808)}
			>
				<uicorner key={"UICorner"} CornerRadius={new UDim(0.0445104, 0)} />

				<DefaultGradient2 />

				<uistroke key={"UIStroke"} StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize} Thickness={0.012} />

				<imagebutton
					BackgroundTransparency={1}
					Image={"rbxassetid://82332372680731"}
					key={"Close"}
					Position={UDim2.fromScale(0.939925, 0.0296736)}
					Size={UDim2.fromScale(0.0475594, 0.11276)}
					ZIndex={2}
				>
					<uiaspectratioconstraint key={"UIAspectRatioConstraint"} />
				</imagebutton>

				<frame
					AnchorPoint={new Vector2(0, 1)}
					BackgroundColor3={Color3.fromRGB(83, 1, 49)}
					key={"Bottom"}
					Position={UDim2.fromScale(0, 1)}
					Size={UDim2.fromScale(1, 0.195846)}
				>
					<uicorner key={"UICorner"} CornerRadius={new UDim(0, 10)} />
				</frame>

				<imagebutton
					AnchorPoint={new Vector2(0.5, 1)}
					AutoButtonColor={false}
					BackgroundColor3={new Color3(1, 1, 1)}
					key={"Redeem"}
					Position={UDim2.fromScale(0.499374, 0.970326)}
					Size={UDim2.fromScale(0.299124, 0.136499)}
				>
					<uicorner key={"UICorner"} CornerRadius={new UDim(0, 15)} />

					<GreenGradient />

					<uistroke key={"UIStroke"} StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize} Thickness={0.087} />

					<textlabel
						key={"TextLabel"}
						AnchorPoint={new Vector2(0.5, 0.5)}
						BackgroundTransparency={1}
						FontFace={Theme.Fonts.FredokaOneFace}
						Position={UDim2.fromScale(0.5, 0.5)}
						Size={UDim2.fromScale(0.5375, 1)}
						Text={"Redeem"}
						TextColor3={new Color3(1, 1, 1)}
						TextScaled={true}
					>
						<uistroke
							key={"UIStroke"}
							StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
							Thickness={0.087}
						/>

						<uitextsizeconstraint key={"UITextSizeConstraint"} MaxTextSize={40} />
					</textlabel>
				</imagebutton>

				<textlabel
					key={"TextLabel"}
					AnchorPoint={new Vector2(0.5, 0.5)}
					BackgroundTransparency={1}
					FontFace={Theme.Fonts.FredokaOneFace}
					Position={UDim2.fromScale(0.499374, 0.281899)}
					Size={UDim2.fromScale(0.862328, 0.127596)}
					Text={"Join the Yuri Tower Defense server for new codes!   "}
					TextColor3={new Color3(1, 1, 1)}
					TextScaled={true}
				>
					<uistroke key={"UIStroke"} StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize} Thickness={0.093} />

					<uitextsizeconstraint key={"UITextSizeConstraint"} MaxTextSize={33} />
				</textlabel>

				<BlankFrameAlt
					key={"aqesuoem sblc"}
					// AnchorPoint={Anchor.Center}
					// Position={UDim2.fromScale(0.5, 0.5)}
					// Size={UDim2}
					Position={UDim2.fromScale(0.105131, 0.468843)}
					Size={UDim2.fromScale(0.769712, 0.225519)}
				>
					<TextBoxBar setSearch={setSearch} />
				</BlankFrameAlt>

				<textlabel
					AnchorPoint={new Vector2(0.5, 0.5)}
					BackgroundTransparency={1}
					FontFace={Theme.Fonts.FredokaOneFace}
					key={"SuccessState"}
					Position={UDim2.fromScale(0.489362, 0.406528)}
					Size={UDim2.fromScale(0.862328, 0.074184)}
					Text={"Code Failed."}
					TextColor3={Color3.fromRGB(255, 0, 0)}
					TextScaled={true}
					Visible={false}
				>
					<uistroke key={"UIStroke"} StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize} Thickness={0.16} />

					<uitextsizeconstraint key={"UITextSizeConstraint"} MaxTextSize={25} />
				</textlabel>
			</frame>

			<imagelabel
				AnchorPoint={new Vector2(0, 0.5)}
				BackgroundTransparency={1}
				Image={"rbxassetid://78346653835556"}
				key={"Banner"}
				Position={UDim2.fromScale(0, 0.111842)}
				Size={UDim2.fromScale(0.47933, 0.21283)}
			>
				<textlabel
					key={"TextLabel"}
					BackgroundTransparency={1}
					FontFace={Theme.Fonts.FredokaOneFace}
					Position={UDim2.fromScale(0.114219, 0.2)}
					Size={UDim2.fromScale(0.463869, 0.588235)}
					Text={"Codes"}
					TextColor3={new Color3(1, 1, 1)}
					TextScaled={true}
					TextXAlignment={Enum.TextXAlignment.Left}
				>
					<uistroke key={"UIStroke"} StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize} Thickness={0.08} />

					<uitextsizeconstraint key={"UITextSizeConstraint"} MaxTextSize={50} />
				</textlabel>
			</imagelabel>

			<uiscale key={"UIScale"} />

			<uiaspectratioconstraint key={"UIAspectRatioConstraint"} AspectRatio={2.24097} />
		</canvasgroup>
	);
}

export function CodeMenuRoot(props: UIMenuProps) {
	return (
		<screengui
			key="CodeMenuRoot"
			IgnoreGuiInset={true}
			ResetOnSpawn={false}
			ZIndexBehavior={Enum.ZIndexBehavior.Sibling}
		>
			<CodeMenu {...props} />
		</screengui>
	);
}
