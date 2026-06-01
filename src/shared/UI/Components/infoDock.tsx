import React, { useEffect } from "@rbxts/react/src";
import Ripple from "@rbxts/ripple";
import { Theme } from "./Theme";

export function InfoDock() {
	const [anchorY, setAnchorY] = React.useState(0);
	const [padding, setPadding] = React.useState(0);

	// const sizeY = 0.1;
	// const startingY = 1 + sizeY;

	// const [posY, setY] = React.useState(startingY);

	// --- Animation on mount ---
	useEffect(() => {
		task.delay(1, () => {
			const transitionTween = Ripple.createTween(0, {
				duration: 1,
				easing: "quintOut",
			});
			const paddingTween = Ripple.createTween(0, {
				duration: 1,
				easing: "quintOut",
			});
			transitionTween.setGoal(1);
			paddingTween.setGoal(-10);
			transitionTween.onChange((v) => setAnchorY(v));
			paddingTween.onChange((v) => setPadding(v));
			transitionTween.start();
			paddingTween.start();
		});
	}, []);

	// --- Wave animation for gradient offset ---
	const [waveOffset, setWaveOffset] = React.useState(0);
	useEffect(() => {
		let running = true;
		let t = 0;
		const update = () => {
			if (!running) return;
			t += 1 / 60;
			const speed = 0.5; // lower is slower
			const offset = math.sin(t * math.pi * speed) * 0.5 + 0.5; // oscillates between 0 and 1
			setWaveOffset(offset);
			task.delay(1 / 60, update);
		};
		update();
		return () => {
			running = false;
		};
	}, []);

	// --- Render ---
	return (
		<frame
			key="Bottom"
			AnchorPoint={new Vector2(0.5, anchorY)}
			BackgroundTransparency={1}
			Position={new UDim2(0.5, 0, 1, padding)}
			Size={new UDim2(0.43, 0, 0.033, 0)}
		>
			{/* <uipadding PaddingBottom={new UDim(0, 10)} /> */}
			<uiaspectratioconstraint
				AspectRatio={25.057}
				AspectType={Enum.AspectType.FitWithinMaxSize}
				DominantAxis={Enum.DominantAxis.Width}
			/>
			{/* Outer bar frame */}
			<frame key="BarOuter" BackgroundColor3={Color3.fromRGB(0, 0, 0)} Size={new UDim2(1, 0, 1, 0)}>
				<uicorner CornerRadius={new UDim(0.526, 0)} />
				<uistroke
					Color={Color3.fromRGB(178, 62, 228)}
					StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
					Thickness={0.079}
					Transparency={0.25}
				/>
				{/* Inner bar frame */}
				<frame
					key="BarInner"
					AnchorPoint={new Vector2(0.5, 0.5)}
					BackgroundColor3={Color3.fromRGB(41, 41, 42)}
					ClipsDescendants={true}
					Position={new UDim2(0.5, 0, 0.5, 0)}
					Size={new UDim2(0.991, 0, 0.737, 0)}
				>
					{/* Progress bar with animated gradient offset */}

					{/* <frame
						key={"wrapper"}
						AnchorPoint={new Vector2(0, 0.5)}
						BackgroundColor3={Color3.fromRGB(197, 69, 253)}
						BorderSizePixel={0}
						Position={new UDim2(0, 0, 0.5, 0)}
						Size={new UDim2(1, 0, 1, 0)}
					>

					</frame> */}

					<frame
						key="Bar"
						AnchorPoint={new Vector2(0, 0.5)}
						BackgroundColor3={Color3.fromRGB(197, 69, 253)}
						BorderSizePixel={0}
						Position={new UDim2(0, 0, 0.5, 0)}
						Size={new UDim2(1, 0, 1, 0)}
					>
						<uicorner CornerRadius={new UDim(0.714, 0)} />

						{/* <frame
							Size={UDim2.fromScale(1, 1)}
							BackgroundColor3={Color3.fromRGB(89, 89, 89)}
							ZIndex={2}
							Transparency={0.8}
						>
							<uicorner CornerRadius={new UDim(0.714, 0)} />
							<uigradient
								Color={
									new ColorSequence([
										new ColorSequenceKeypoint(0, Color3.fromRGB(255, 255, 255)),
										new ColorSequenceKeypoint(1, Color3.fromRGB(115, 115, 115)),
										// new ColorSequenceKeypoint(1, Color3.fromRGB(255, 255, 255)),
									])
								}
								Offset={new Vector2(waveOffset, 0)}
							/>
						</frame> */}

						<frame
							Size={UDim2.fromScale(1, 1)}
							BackgroundColor3={Color3.fromRGB(0, 0, 0)}
							ZIndex={2}
							Transparency={0.6}
						>
							<uicorner CornerRadius={new UDim(0.714, 0)} />
							<uigradient
								// Color={
								// 	new ColorSequence([
								// 		new ColorSequenceKeypoint(0, Color3.fromRGB(255, 255, 255)),
								// 		new ColorSequenceKeypoint(1, Color3.fromRGB(0, 0, 0)),
								// 	])
								// }
								Transparency={
									new NumberSequence([
										new NumberSequenceKeypoint(0, 1),
										// new NumberSequenceKeypoint(0.5, 0),
										new NumberSequenceKeypoint(1, 0),
									])
								}
								Rotation={90}
							/>
						</frame>
					</frame>

					<uicorner CornerRadius={new UDim(0.714, 0)} />
					<frame
						key="marks"
						AnchorPoint={new Vector2(0.5, 0.5)}
						BackgroundTransparency={1}
						Position={new UDim2(0.5, 0, 0.5, 0)}
						Size={new UDim2(0.991, 0, 1, 0)}
						ZIndex={2}
					>
						{/* Render 3 marks using a for loop instead of map */}
						{(() => {
							const marks = [];
							const count = 5;
							for (let i = 0; i < count; i++) {
								const x = (i + 1) / (count + 1);
								marks.push(
									<frame
										key={`Mark${i}`}
										AnchorPoint={new Vector2(0.5, 0.5)}
										BackgroundTransparency={0.4}
										BackgroundColor3={Color3.fromRGB(89, 0, 130)}
										BorderSizePixel={0}
										Position={new UDim2(x, 0, 0.5, 0)}
										Size={new UDim2(0.005, 0, 1, 0)}
										ZIndex={2}
									/>,
								);
							}
							return marks;
						})()}
					</frame>
					{/* Text label with outline and inner stroke */}
					<textlabel
						key="Text"
						AnchorPoint={new Vector2(0.5, 0.5)}
						BackgroundTransparency={1}
						Font={Theme.Fonts.FredokaOne}
						Position={new UDim2(0.5, 0, 0.5, 0)}
						Size={new UDim2(0.991, 0, 0.868, 0)}
						Text="Level 100 (5,000/12,500)"
						TextColor3={Color3.fromRGB(255, 255, 255)}
						TextScaled={true}
						TextSize={21}
						TextWrapped={true}
						ZIndex={3}
					>
						<uistroke
							key="OuterStroke"
							StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
							Thickness={0.14}
						/>
						<textlabel
							key="InnerText"
							AnchorPoint={new Vector2(0.5, 0.5)}
							BackgroundTransparency={1}
							Font={Theme.Fonts.FredokaOne}
							Position={new UDim2(0.5, 0, 0.5, 0)}
							Size={new UDim2(1, 0, 1, 0)}
							Text="Level 100 (5,000/12,500)"
							TextColor3={Color3.fromRGB(255, 255, 255)}
							TextScaled={true}
							TextSize={21}
							TextWrapped={true}
							ZIndex={3}
						>
							<uistroke
								key="InnerStroke"
								Color={Color3.fromRGB(214, 10, 255)}
								StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
								Thickness={0.062}
								Transparency={0.5}
							/>
						</textlabel>
					</textlabel>
				</frame>
			</frame>
		</frame>
	);
}
