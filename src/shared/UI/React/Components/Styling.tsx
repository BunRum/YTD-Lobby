import Ripple from "@rbxts/ripple";
import { Janitor } from "@rbxts/janitor";

import React, { useEffect, useLayoutEffect } from "@rbxts/react";
import { RunService, TextService, Workspace } from "@rbxts/services";
import { findItem, findTrait } from "@yuri/universal";
import { Theme } from "./Theme";

export namespace Anchor {
	export const Center = new Vector2(0.5, 0.5);
	export const Left = new Vector2(0, 0.5);
	export const Right = new Vector2(1, 0.5);

	export const Bottom = new Vector2(0.5, 1);
	export const Top = new Vector2(0.5, 0);

	export const TopLeft = new Vector2(0, 0);
	export const TopRight = new Vector2(1, 0);

	export const BottomLeft = new Vector2(0, 1);
	export const BottomRight = new Vector2(1, 1);
}

export function YuriModal() {
	const frameRef = React.useRef<Frame>();
	return (
		<frame
			ref={frameRef}
			AnchorPoint={new Vector2(0.5, 0.5)}
			Position={UDim2.fromScale(0.5, 0.5)}
			Size={UDim2.fromScale(0.17, 0.15)}
		>
			<DefaultGradient1 />
			<DefaultStyle parentRef={frameRef} />
			<StyledButton Text="Confirm" Size={UDim2.fromOffset(100, 50)} AspectRatio={4.41891891892}>
				<GreenGradient />
			</StyledButton>
			{/* <StyledButton Text="Decline" Size={UDim2.fromOffset(100, 50)} AspectRatio={4.41891891892} /> */}
		</frame>
	);
}

export interface SearchBarProps {
	setSearch: React.Dispatch<React.SetStateAction<string>>;
	searchCallback?: (text: string) => void;
	AnchorPoint?: Vector2;
	Position?: UDim2;
	positionX?: number;
}

export function TextBoxBar({ positionX = 0.023, setSearch, searchCallback, AnchorPoint, Position }: SearchBarProps) {
	const searchRef = React.useRef<TextBox>();
	const frameRef = React.useRef<Frame>();
	useEffect(() => {
		const jan = new Janitor();
		const conn = searchRef.current?.GetPropertyChangedSignal("Text").Connect(() => {
			const text = searchRef.current?.Text ?? "";
			setSearch(text);
			searchCallback?.(text);
		});
		if (conn) jan.Add(conn, "Disconnect");

		return () => {
			jan.Cleanup();
		};
	}, [searchRef.current]);

	return (
		<frame
			ref={frameRef}
			BackgroundColor3={Color3.fromRGB(0, 0, 0)}
			BackgroundTransparency={0.55}
			BorderSizePixel={0}
			Size={new UDim2(1, 0, 1, 0)}
		>
			<DefaultStyle parentRef={frameRef} />
			<textbox
				ref={searchRef}
				key={"Search box"}
				AnchorPoint={new Vector2(0.5, 0.5)}
				AutoLocalize={false}
				BackgroundTransparency={1}
				Font={Theme.Fonts.FredokaOne}
				PlaceholderColor3={Color3.fromRGB(132, 132, 132)}
				PlaceholderText="Search by name..."
				Position={new UDim2(0.5, 0, 0.5, 0)}
				Size={new UDim2(0.9, 0, 1, 0)}
				Text={""}
				TextColor3={Color3.fromRGB(255, 255, 255)}
				TextScaled={true}
				TextSize={34}
				TextWrapped={true}
				TextXAlignment={Enum.TextXAlignment.Left}
			>
				<uistroke Thickness={4} />
				<uitextsizeconstraint MaxTextSize={34} />
			</textbox>
		</frame>
	);
}

export function SearchBar({ positionX = 0.023, setSearch, searchCallback, AnchorPoint, Position }: SearchBarProps) {
	const searchRef = React.useRef<TextBox>();

	useEffect(() => {
		const jan = new Janitor();
		const conn = searchRef.current?.GetPropertyChangedSignal("Text").Connect(() => {
			const text = searchRef.current?.Text ?? "";
			setSearch(text);
			searchCallback?.(text);
		});
		if (conn) jan.Add(conn, "Disconnect");

		return () => {
			jan.Cleanup();
		};
	}, [searchRef.current]);

	const frameRef = React.useRef<Frame>();
	return (
		<frame
			ref={frameRef}
			AnchorPoint={AnchorPoint ?? new Vector2(0, 0.5)}
			BackgroundColor3={Color3.fromRGB(0, 0, 0)}
			BackgroundTransparency={0.55}
			BorderSizePixel={0}
			Position={Position ?? new UDim2(positionX, 0, 0.5, 0)}
			Size={new UDim2(0.343, 0, 0.68, 0)}
		>
			<DefaultStyle parentRef={frameRef} />
			<textbox
				ref={searchRef}
				key={"Search box"}
				AnchorPoint={new Vector2(0.5, 0.5)}
				AutoLocalize={false}
				BackgroundTransparency={1}
				Font={Theme.Fonts.FredokaOne}
				PlaceholderColor3={Color3.fromRGB(132, 132, 132)}
				PlaceholderText="Search by name..."
				Position={new UDim2(0.5, 0, 0.5, 0)}
				Size={new UDim2(0.9, 0, 1, 0)}
				Text={""}
				TextColor3={Color3.fromRGB(255, 255, 255)}
				TextScaled={true}
				TextSize={34}
				TextWrapped={true}
				TextXAlignment={Enum.TextXAlignment.Left}
			>
				<uistroke Thickness={4} />
				<uitextsizeconstraint MaxTextSize={34} />
			</textbox>
		</frame>
	);
}

// StyledWindow: A scalable window frame with default style and gradient
interface StyledWindowProps {
	Size: Vector2; // offset size (width, height)
	AnchorPoint?: Vector2;
	Position?: UDim2;
	visible?: boolean;
	Color?: Color3;
	children?: React.ReactNode;
	[key: string]: unknown;
}

export function StyledWindow({
	Size,
	AnchorPoint = new Vector2(0.5, 0.5),
	Position = new UDim2(0.5, 0, 0.5, 0),
	Color = Color3.fromRGB(163, 163, 163),
	visible = true,
	children,
}: StyledWindowProps) {
	// Scale to screen using 1920x1080 as base
	// const screen = game.GetService("Workspace").CurrentCamera?.ViewportSize ?? new Vector2(1920, 1080);
	const scaleX = Size.X / 1920;
	const scaleY = Size.Y / 1080;

	const frameRef = React.useRef<Frame>();
	return (
		<frame
			ref={frameRef}
			Size={new UDim2(scaleX, 0, scaleY, 0)}
			AnchorPoint={AnchorPoint}
			Position={Position}
			BackgroundColor3={Color}
			BorderSizePixel={0}
			Visible={visible}
		>
			<DefaultStyle parentRef={frameRef} />
			<DefaultGradient2 />
			<uiaspectratioconstraint AspectRatio={Size.X / Size.Y} AspectType={Enum.AspectType.FitWithinMaxSize} />
			{children}
		</frame>
	);
}

// StyledWindowTopBar: Optional top bar for StyledWindow
interface StyledWindowTopBarProps {
	// Height: number; // offset height
	// winRef: React.RefObject<Frame>;
	// windowHeight: number;
	scaledHeight: number;
	children?: React.ReactNode;
	[key: string]: unknown;
}

export function StyledWindowTopBar(props: StyledWindowTopBarProps) {
	// const [scaledHeight, setScaledHeight] = React.useState(0);

	// useEffect(() => {
	// 	if (props.winRef) {
	// 		// const absSizeY = props.winRef.current?..Y ?? 500;
	// 		const scaledHeight = props.Height / props.windowHeight;
	// 		setScaledHeight(scaledHeight);
	// 	}
	// }, [props.winRef]);

	const frameRef = React.useRef<Frame>();
	return (
		<frame
			ref={frameRef}
			Size={new UDim2(1, 0, props.scaledHeight, 0)}
			BackgroundColor3={Color3.fromRGB(216, 216, 202)}
			BorderSizePixel={0}
		>
			<DefaultStyle parentRef={frameRef} />
			<DefaultGradient1 />

			{props.children}
		</frame>
	);
}

type ContentFrameProps = React.InstanceProps<Frame> & {
	topBarScaledHeight?: number;
	children?: React.ReactNode;
};

export function ContentFrame(props: ContentFrameProps) {
	return (
		<frame
			BackgroundTransparency={1}
			ClipsDescendants={true}
			Position={new UDim2(0, 0, props.topBarScaledHeight ?? 0, 0)}
			Size={new UDim2(1, 0, 1 - (props.topBarScaledHeight ?? 0), 0)}
		>
			{props.children}
		</frame>
	);
}

export function ScrollingList(
	props: { listProps?: React.InstanceProps<UIListLayout>; scrollProps?: React.InstanceProps<ScrollingFrame> } & {
		children?: React.ReactNode;
	},
) {
	return (
		<frame
			BackgroundTransparency={0.7}
			BackgroundColor3={Color3.fromRGB(33, 33, 33)}
			AnchorPoint={new Vector2(0.5, 0.5)}
			// AutomaticSize={Enum.AutomaticSize.Y}
			Position={new UDim2(0.5, 0, 0.5, 0)}
			Size={new UDim2(0.99, 0, 0.98, 0)}
			ClipsDescendants={true}
		>
			<DefaultCorner parentRef={React.useRef<Frame>()} />
			<scrollingframe
				AnchorPoint={new Vector2(0.5, 0.5)}
				AutomaticCanvasSize={Enum.AutomaticSize.Y}
				Position={new UDim2(0.5, 0, 0.5, 0)}
				Size={new UDim2(0.98, 0, 0.96, 0)}
				BackgroundTransparency={1}
				BorderSizePixel={0}
				ScrollingDirection={Enum.ScrollingDirection.Y}
				CanvasSize={new UDim2(0, 0, 0, 0)}
				ClipsDescendants={false}
				ScrollBarThickness={4}
				Selectable={false}
				{...props.scrollProps}
			>
				<uilistlayout
					HorizontalAlignment={Enum.HorizontalAlignment.Center}
					SortOrder={Enum.SortOrder.LayoutOrder}
					VerticalFlex={"SpaceBetween"}
					{...props.listProps}
				/>
				{props.children}
			</scrollingframe>
		</frame>
	);
}

type parentRefProp = {
	parentRef: React.RefObject<GuiObject>;
};

export function DefaultCorner({ parentRef }: parentRefProp) {
	const [cornerRadius, setCornerRadius] = React.useState(0);

	// useEffect(() => {
	// 	const instance = parentRef.current;

	// 	const updateCornerRadius = () => {
	// 		print("Updating corner radius");
	// 		if (!parentRef.current) return;
	// 		const absSize = parentRef.current.AbsoluteSize;
	// 		const minDimension = math.min(absSize.X, absSize.Y);
	// 		const perc = minDimension * 0.2;
	// 		setCornerRadius(20 / minDimension);
	// 	};

	// 	const connection = instance?.GetPropertyChangedSignal("AbsoluteSize").Connect(updateCornerRadius);
	// }, [parentRef]);

	return (
		<>
			<uicorner CornerRadius={Theme.Radii.Panel} />
			{/* <uicorner CornerRadius={new UDim(cornerRadius, 0)} /> */}
		</>
	);
}

export function DefaultStroke({ parentRef }: parentRefProp) {
	const [thickness, setThickness] = React.useState(0);

	useLayoutEffect(() => {
		const uiElement = parentRef.current;

		const updateThickness = () => {
			if (!uiElement) {
				return;
			}

			let newThickness = 0;

			if ((classIs(uiElement, "TextLabel") || classIs(uiElement, "TextBox")) && !uiElement.TextScaled) {
				newThickness = 4 / uiElement.TextSize;
			} else {
				const { X, Y } = uiElement.AbsoluteSize;
				// print("Updating stroke thickness for", uiElement.GetFullName(), "with size", X, Y);
				newThickness = 4 / math.min(X, Y);
			}

			setThickness(newThickness);
		};

		updateThickness();

		const connections: RBXScriptConnection[] = [];

		if (uiElement) {
			connections.push(uiElement.GetPropertyChangedSignal("AbsoluteSize").Connect(updateThickness));

			if (classIs(uiElement, "TextLabel") || classIs(uiElement, "TextBox")) {
				connections.push(uiElement.GetPropertyChangedSignal("TextSize").Connect(updateThickness));
			}
		}

		return () => {
			for (const connection of connections) {
				connection.Disconnect();
			}
		};
	}, [parentRef.current]);

	return <uistroke Thickness={4} StrokeSizingMode={Enum.StrokeSizingMode.FixedSize} />;
}

export function DefaultStyle({ parentRef }: parentRefProp) {
	return (
		<>
			<DefaultCorner parentRef={parentRef} />
			<DefaultStroke parentRef={parentRef} />
		</>
	);
}

export function DefaultGradient1() {
	return (
		<>
			<uigradient Color={Theme.Gradients.PurpleSoft} Rotation={90} Transparency={Theme.Transparency.PurpleSoft} />
		</>
	);
}
type StyledButtonProps = React.InstanceProps<ImageButton> & {
	shrinkAmount?: number;
	hoverGrowAmount?: number;
	scaleAmount?: number;
	onClick?: () => void;
	children?: React.ReactNode;
	Text?: string;
	AspectRatio?: number;
	AspectDominant?: Enum.DominantAxis;
	useStyling?: "default" | "manual" | "none";
	useScaledStroke?: boolean;
	strokeThickness?: number;
	cornerRadius?: UDim;

	textSize?: UDim2;
	textStrokeThickness?: number;
	useScaledTextStroke?: boolean;
};

export function StyledButton(props: StyledButtonProps) {
	const {
		scaleAmount = 10,
		onClick,
		children,
		Size,
		Position,
		AnchorPoint,
		useStyling = "default",
		useScaledStroke,
		strokeThickness,
		cornerRadius,
	} = props;
	const imageButtonRef = React.useRef<ImageButton>();
	const textRef = React.useRef<TextLabel>();
	const [scale, setScale] = React.useBinding(0);
	const [hovered, setHovered] = React.useState(false);
	const [pressed, setPressed] = React.useState(false);
	const animRef = React.useRef<
		| {
				goal: number;
				duration: number;
				start: number;
				from: number;
				conn?: RBXScriptConnection;
		  }
		| undefined
	>(undefined);

	const animateScale = (goal: number, duration = 0.2) => {
		const now = tick();
		if (!animRef.current) {
			animRef.current = { goal, duration, start: now, from: scale.getValue() };
			animRef.current.conn = RunService.Heartbeat.Connect(() => {
				const a = animRef.current;
				if (!a) return;
				const alpha = math.clamp((tick() - a.start) / a.duration, 0, 1);
				const eased = 1 - math.pow(1 - alpha, 5);
				setScale(a.from + (a.goal - a.from) * eased);
				if (alpha >= 1) {
					setScale(a.goal);
					if (animRef.current === a) {
						animRef.current?.conn?.Disconnect();
						animRef.current = undefined;
					}
				}
			});
		} else {
			const a = animRef.current;
			if (!a) return;
			animRef.current.goal = goal;
			animRef.current.duration = duration;
			animRef.current.start = now;
			animRef.current.from = scale.getValue();
		}
	};

	// Ensure any running heartbeat animation is disconnected on unmount
	React.useEffect(() => {
		return () => {
			animRef.current?.conn?.Disconnect();
			animRef.current = undefined;
		};
	}, []);

	React.useEffect(() => {
		if (pressed) {
			// Shrink on press
			animateScale(-(props.shrinkAmount ?? scaleAmount), 0.12);
		} else if (hovered) {
			// Grow on hover
			animateScale(props.hoverGrowAmount ?? scaleAmount, 0.2);
		} else {
			// Normal state
			animateScale(0, 0.2);
		}
	}, [hovered, pressed]);

	const aspectRatio = props.AspectRatio ?? 1;

	return (
		<frame
			Size={Size}
			Position={Position}
			AnchorPoint={AnchorPoint}
			BackgroundTransparency={1}
			LayoutOrder={props.LayoutOrder}
		>
			<imagebutton
				ref={imageButtonRef}
				Size={scale.map((s) => new UDim2(1, s, 1, s))}
				Position={new UDim2(0.5, 0, 0.5, 0)}
				AnchorPoint={new Vector2(0.5, 0.5)}
				BackgroundTransparency={props.BackgroundTransparency ?? 0}
				BorderSizePixel={0}
				AutoButtonColor={false}
				BackgroundColor3={props.BackgroundColor3 ?? Color3.fromRGB(255, 255, 255)}
				Image={props.Image}
				ScaleType={props.ScaleType}
				Event={{
					MouseEnter: () => setHovered(true),
					MouseLeave: () => {
						setHovered(false);
						setPressed(false);
					},
					InputBegan: (_rbx: ImageButton, input: InputObject) => {
						if (
							input.UserInputType === Enum.UserInputType.MouseButton1 ||
							input.UserInputType === Enum.UserInputType.Touch
						) {
							setPressed(true);
						}
					},
					InputEnded: (_rbx: ImageButton, input: InputObject) => {
						if (
							input.UserInputType === Enum.UserInputType.MouseButton1 ||
							input.UserInputType === Enum.UserInputType.Touch
						) {
							setPressed(false);
						}
					},
					Activated: () => onClick?.(),
				}}
			>
				{useStyling === "manual" && (
					<>
						<uicorner CornerRadius={cornerRadius ?? new UDim(0, 15)} />
						<uistroke
							Thickness={strokeThickness ?? 4}
							StrokeSizingMode={
								useScaledStroke ? Enum.StrokeSizingMode.ScaledSize : Enum.StrokeSizingMode.FixedSize
							}
						/>
					</>
				)}
				{useStyling === "default" && <DefaultStyle parentRef={imageButtonRef} />}

				{props.AspectRatio !== undefined && (
					<uiaspectratioconstraint
						AspectRatio={aspectRatio}
						AspectType={Enum.AspectType.FitWithinMaxSize}
						DominantAxis={props.AspectDominant}
					/>
				)}

				<frame
					AnchorPoint={new Vector2(0.5, 0.5)}
					Position={new UDim2(0.5, 0, 0.5, 0)}
					Size={props.textSize ?? new UDim2(1, 0, 0.662, 0)}
					BackgroundTransparency={1}
				>
					{props.Text !== undefined && (
						<textlabel
							AutoLocalize={false}
							ref={textRef}
							AnchorPoint={new Vector2(0.5, 0.5)}
							BackgroundTransparency={1}
							Font={Theme.Fonts.FredokaOne}
							Position={new UDim2(0.5, 0, 0.5, 0)}
							Size={new UDim2(1, 0, 1, 0)}
							Text={props.Text}
							TextColor3={Color3.fromRGB(255, 255, 255)}
							TextScaled={true}
							TextSize={14}
							TextWrapped={true}
						>
							{useStyling === "manual" && (
								<uistroke
									Thickness={props.textStrokeThickness ?? 4}
									StrokeSizingMode={
										props.useScaledTextStroke
											? Enum.StrokeSizingMode.ScaledSize
											: Enum.StrokeSizingMode.FixedSize
									}
								/>
							)}
							{useStyling === "default" && <DefaultStroke parentRef={textRef} />}
						</textlabel>
					)}
				</frame>

				{children}
			</imagebutton>
		</frame>
	);
}

export type styledAltProps = React.InstanceProps<ImageButton> & {
	hoverScale?: number;
	shrinkScale?: number;

	forceMaxScale?: boolean;

	onClick?: () => void;
	children?: React.ReactNode;
	Text?: string;

	AspectRatio?: number;
	AspectDominant?: Enum.DominantAxis;

	useStyling?: "default" | "manual" | "none";

	useScaledStroke?: boolean;
	strokeThickness?: number;
	cornerRadius?: UDim;

	textSize?: UDim2;
	textStrokeThickness?: number;
	useScaledTextStroke?: boolean;
};

export function StyledButtonAlt(props: styledAltProps) {
	const {
		onClick,
		children,
		Size,
		Position,
		AnchorPoint,
		useStyling = "default",
		useScaledStroke,
		strokeThickness,
		cornerRadius,
	} = props;

	const imageButtonRef = React.useRef<ImageButton>();
	const textRef = React.useRef<TextLabel>();

	const [uiScale, setUiScale] = React.useBinding(1);
	const [hovered, setHovered] = React.useState(false);
	const [pressed, setPressed] = React.useState(false);

	const animRef = React.useRef<
		| {
				goal: number;
				duration: number;
				start: number;
				from: number;
				conn?: RBXScriptConnection;
		  }
		| undefined
	>(undefined);

	const animateScale = (goal: number, duration = 0.2) => {
		const now = tick();

		if (!animRef.current) {
			animRef.current = {
				goal,
				duration,
				start: now,
				from: uiScale.getValue(),
			};

			animRef.current.conn = RunService.Heartbeat.Connect(() => {
				const a = animRef.current;
				if (!a) return;

				const alpha = math.clamp((tick() - a.start) / a.duration, 0, 1);
				const eased = 1 - math.pow(1 - alpha, 5);

				setUiScale(a.from + (a.goal - a.from) * eased);

				if (alpha >= 1) {
					setUiScale(a.goal);

					if (animRef.current === a) {
						a.conn?.Disconnect();
						animRef.current = undefined;
					}
				}
			});
		} else {
			const a = animRef.current;

			animRef.current.goal = goal;
			animRef.current.duration = duration;
			animRef.current.start = now;
			animRef.current.from = uiScale.getValue();
		}
	};

	React.useEffect(() => {
		return () => {
			animRef.current?.conn?.Disconnect();
			animRef.current = undefined;
		};
	}, []);

	React.useEffect(() => {
		if (props.forceMaxScale) {
			animateScale(props.hoverScale ?? 1.05, 0.2);
			return;
		}

		if (pressed) {
			animateScale(props.shrinkScale ?? 0.95, 0.12);
		} else if (hovered) {
			animateScale(props.hoverScale ?? 1.05, 0.2);
		} else {
			animateScale(1, 0.2);
		}
	}, [hovered, pressed, props.forceMaxScale]);

	const aspectRatio = props.AspectRatio ?? 1;

	return (
		<frame
			Size={Size}
			Position={Position}
			AnchorPoint={AnchorPoint}
			BackgroundTransparency={1}
			LayoutOrder={props.LayoutOrder}
		>
			<imagebutton
				AutoLocalize={false}
				ref={imageButtonRef}
				Size={UDim2.fromScale(1, 1)}
				Position={UDim2.fromScale(0.5, 0.5)}
				AnchorPoint={new Vector2(0.5, 0.5)}
				BackgroundTransparency={props.BackgroundTransparency ?? 0}
				BorderSizePixel={0}
				AutoButtonColor={false}
				BackgroundColor3={props.BackgroundColor3 ?? Color3.fromRGB(255, 255, 255)}
				Image={props.Image}
				ScaleType={props.ScaleType}
				Event={{
					MouseEnter: () => setHovered(true),

					MouseLeave: () => {
						setHovered(false);
						setPressed(false);
					},

					InputBegan: (_rbx, input) => {
						if (
							input.UserInputType === Enum.UserInputType.MouseButton1 ||
							input.UserInputType === Enum.UserInputType.Touch
						) {
							setPressed(true);
						}
					},

					InputEnded: (_rbx, input) => {
						if (
							input.UserInputType === Enum.UserInputType.MouseButton1 ||
							input.UserInputType === Enum.UserInputType.Touch
						) {
							setPressed(false);
						}
					},

					Activated: () => onClick?.(),
				}}
			>
				<uiscale Scale={uiScale} />

				{useStyling === "manual" && (
					<>
						<uicorner CornerRadius={cornerRadius ?? new UDim(0, 15)} />
						<uistroke
							Thickness={strokeThickness ?? 4}
							StrokeSizingMode={
								useScaledStroke ? Enum.StrokeSizingMode.ScaledSize : Enum.StrokeSizingMode.FixedSize
							}
						/>
					</>
				)}

				{useStyling === "default" && <DefaultStyle parentRef={imageButtonRef} />}

				{props.AspectRatio !== undefined && (
					<uiaspectratioconstraint
						AspectRatio={aspectRatio}
						AspectType={Enum.AspectType.FitWithinMaxSize}
						DominantAxis={props.AspectDominant}
					/>
				)}

				<frame
					AnchorPoint={new Vector2(0.5, 0.5)}
					Position={UDim2.fromScale(0.5, 0.5)}
					Size={props.textSize ?? new UDim2(1, 0, 0.662, 0)}
					BackgroundTransparency={1}
				>
					{props.Text !== undefined && (
						<textlabel
							AutoLocalize={false}
							ref={textRef}
							AnchorPoint={new Vector2(0.5, 0.5)}
							BackgroundTransparency={1}
							Font={Theme.Fonts.FredokaOne}
							Position={UDim2.fromScale(0.5, 0.5)}
							Size={UDim2.fromScale(1, 1)}
							Text={props.Text}
							TextColor3={Color3.fromRGB(255, 255, 255)}
							TextScaled
							TextWrapped
						>
							{useStyling === "manual" && (
								<uistroke
									Thickness={props.textStrokeThickness ?? 4}
									StrokeSizingMode={
										props.useScaledTextStroke
											? Enum.StrokeSizingMode.ScaledSize
											: Enum.StrokeSizingMode.FixedSize
									}
								/>
							)}

							{useStyling === "default" && <DefaultStroke parentRef={textRef} />}
						</textlabel>
					)}
				</frame>

				{children}
			</imagebutton>
		</frame>
	);
}

type BlankButtonProps = React.InstanceProps<ImageButton> & {
	onClick?: () => void;
	children?: React.ReactNode;
};

export function BlankButton(props: BlankButtonProps) {
	const { onClick, children, Event } = props;

	return (
		<imagebutton
			{...props}
			AutoButtonColor={false}
			BackgroundTransparency={1}
			Event={{
				...Event,
				Activated: () => {
					onClick?.();
				},
			}}
		>
			{children}
		</imagebutton>
	);
}

type BlankFrameProps = React.InstanceProps<Frame> & {
	children?: React.ReactNode;
};

export const BlankFrame = React.memo((props: BlankFrameProps) => {
	return (
		<frame BackgroundTransparency={1} AnchorPoint={Anchor.Center} Position={UDim2.fromScale(0.5, 0.5)} {...props}>
			{props.children}
		</frame>
	);
});

export const BlankFrameAlt = React.memo((props: BlankFrameProps) => {
	return (
		<frame BackgroundTransparency={1} {...props}>
			{props.children}
		</frame>
	);
});

export const DefaultGradient2 = React.memo(() => {
	return (
		<>
			<uigradient Color={Theme.Gradients.PurpleStrong} Rotation={90} />
		</>
	);
});

export const GoldGradient = React.memo(() => {
	return (
		<>
			<uigradient Color={Theme.Gradients.Gold} Rotation={90} />
		</>
	);
});

export const GreenGradient = React.memo(() => {
	return (
		<>
			<uigradient Color={Theme.Gradients.Green} Rotation={90} />
		</>
	);
});

export const RedGradient = React.memo(() => {
	return (
		<>
			<uigradient Color={Theme.Gradients.Red} Rotation={90} />
		</>
	);
});

export function LesbianGradient() {
	return (
		<>
			<uigradient Color={Theme.Gradients.Lesbian} Rotation={90} />
		</>
	);
}

// trait icon res is 69x69, 1:1 aspect ratio
export function TraitIcon(props: { traitId: Unit.Trait | number }) {
	const dbTrait = findTrait(props.traitId);
	if (!dbTrait) {
		return <frame Size={UDim2.fromScale(1, 1)} BackgroundColor3={Color3.fromRGB(255, 0, 255)} />;
	}

	return (
		<imagelabel Size={UDim2.fromScale(1, 1)} Image={dbTrait.iconPath} BackgroundTransparency={1}>
			<uiaspectratioconstraint AspectRatio={1} AspectType={"ScaleWithParentSize"} />
		</imagelabel>
	);
}

export function ItemIcon(props: { itemId: number }) {
	const dbItem = findItem(props.itemId);
	if (!dbItem) {
		return <frame Size={UDim2.fromScale(1, 1)} BackgroundColor3={Color3.fromRGB(255, 0, 255)} />;
	}

	return (
		<imagelabel Size={UDim2.fromScale(1, 1)} Image={dbItem.imagePath} BackgroundTransparency={1}>
			<uiaspectratioconstraint AspectRatio={1} AspectType={"ScaleWithParentSize"} />
		</imagelabel>
	);
}

function lightenColor(color: Color3, amount: number) {
	return color.Lerp(Color3.fromRGB(255, 255, 255), amount);
}

export function FadeLightGradient(props: { Color?: Color3; LightAmount?: number; Rotation?: number }) {
	const color = props.Color ?? Color3.fromRGB(255, 255, 255);
	const lightColor = lightenColor(color, props.LightAmount ?? 0.25);

	return (
		<uigradient
			Color={new ColorSequence([new ColorSequenceKeypoint(0, color), new ColorSequenceKeypoint(1, lightColor)])}
			Rotation={props.Rotation ?? 90}
		/>
	);
}

export const ScaleUI = {
	stroke: (px: number) => px / 1080,
	radius: (px: number) => new UDim(px / 1080, 0),
	textStroke: (px: number) => px / 1080,
};

export const getFontWidth = (text: string, font: CastsToEnum<Enum.Font>, textSize: number) => {
	return TextService.GetTextSize(text, textSize, font, new Vector2(math.huge, math.huge)).X;
};
