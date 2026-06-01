import React, { useEffect } from "@rbxts/react/src";
import {
	DefaultGradient1,
	DefaultGradient2,
	DefaultStroke,
	DefaultStyle,
	GoldGradient,
	GreenGradient,
	RedGradient,
	StyledButton,
	StyledWindow,
	StyledWindowTopBar,
	SearchBar,
	ContentFrame,
	ScrollingList,
	DefaultCorner,
} from "../Components/Styling";
import { Database, findTitle } from "@yuri/universal";
import { Padding } from "../Components/Padding";
import { type UIMenuProps } from "../UIController/types";
import { useMenuScale } from "../Components/useMenuScale";
import { Theme } from "../Components/Theme";

interface TitleItemProps {
	titleId: number;
	Equipped: boolean;
	onEquip: () => void;
	onUnequip: () => void;
}

export function TitleItem(props: TitleItemProps) {
	const databsaeTitle = findTitle(props.titleId);
	const frameRef = React.useRef<Frame>();
	if (!databsaeTitle) return <></>;

	return (
		<frame
			ref={frameRef}
			key="Title"
			BackgroundColor3={Color3.fromRGB(216, 216, 202)}
			BorderSizePixel={0}
			Size={new UDim2(0.973, 0, 0.31, 0)}
		>
			<uiaspectratioconstraint AspectRatio={7.2972972973} DominantAxis={"Width"} />
			<DefaultStyle parentRef={frameRef} />
			<DefaultGradient1 />
			<frame
				key="TitleDisplay"
				AnchorPoint={new Vector2(0, 0.5)}
				BackgroundTransparency={1}
				Position={new UDim2(0.023, 0, 0.5, 0)}
				Size={new UDim2(0.492, 0, 0.899, 0)}
			>
				<imagelabel
					key="titleName"
					Image={databsaeTitle.LeftImagePath}
					BackgroundTransparency={1}
					ScaleType={Enum.ScaleType.Fit}
					// Font={Enum.Font.FredokaOne}
					Position={new UDim2(0, 0, 0.162, 0)}
					Size={new UDim2(1, 0, 0.526, 0)}
					// Text={databsaeTitle.Name}
					// TextColor3={Color3.fromRGB(255, 255, 255)}
					// TextScaled={true}
					// TextSize={64}
					// TextWrapped={true}
					// TextXAlignment={Enum.TextXAlignment.Left}
				>
					<uiaspectratioconstraint
						AspectRatio={6.70666666667}
						AspectType={Enum.AspectType.FitWithinMaxSize}
						DominantAxis={Enum.DominantAxis.Width}
					/>
					{/* <DefaultStroke /> */}
					{/* <GoldGradient /> */}
					{/* <uitextsizeconstraint MaxTextSize={64} /> */}
				</imagelabel>
				<textlabel
					key="TextLabel1"
					BackgroundTransparency={1}
					Font={Theme.Fonts.FredokaOne}
					Position={new UDim2(0, 0, 0.473, 0)}
					Size={new UDim2(1.003, 0, 0.481, 0)}
					Text={databsaeTitle.Description}
					TextColor3={Color3.fromRGB(125, 125, 125)}
					TextScaled={true}
					TextSize={32}
					TextWrapped={true}
					TextXAlignment={Enum.TextXAlignment.Left}
				>
					<DefaultStroke parentRef={React.useRef<GuiObject>()} />
					<uitextsizeconstraint MaxTextSize={32} />
				</textlabel>
				<uilistlayout
					SortOrder={Enum.SortOrder.LayoutOrder}
					VerticalAlignment={Enum.VerticalAlignment.Center}
				/>
			</frame>
			<StyledButton
				key="Equip"
				AnchorPoint={new Vector2(0.5, 0.5)}
				Position={new UDim2(0.8, 0, 0.5, 0)}
				Size={new UDim2(0.303, 0, 0.5, 0)}
				AspectRatio={4.41891891892}
				// scaleAmount={10}
				onClick={() => {
					if (props.Equipped) {
						props.onUnequip();
					} else {
						props.onEquip();
					}
				}}
				BackgroundColor3={Color3.fromRGB(255, 255, 255)}
				Text={props.Equipped ? "Unequip" : "Equip"}
			>
				{props.Equipped ? <RedGradient /> : <GreenGradient />}
			</StyledButton>
		</frame>
	);
}

export function TitleMenuStyled(props: UIMenuProps) {
	const [searchTarget, setSearch] = React.useState("");
	const [filteredTitles, setFilteredTitles] = React.useState<databaseTitle[]>([]);
	const [equippedTitleId, setEquippedTitleId] = React.useState<number | undefined>();
	const windowRef = React.useRef<Frame>();

	useEffect(() => {
		const databaseTitles = Database.Titles;
		const search = searchTarget.lower();
		let filtered =
			search.size() > 0
				? databaseTitles.filter((title) => title.Name.lower().match(search)[0] !== undefined)
				: databaseTitles;
		setFilteredTitles([...filtered]);
	}, [searchTarget, equippedTitleId]);

	const paddingClose = 5;
	const Size = new Vector2(1100, 583);

	const scale = useMenuScale(props.stateRequest);

	return (
		<StyledWindow Size={Size} ref={windowRef}>
			<uiscale Scale={scale} />
			<StyledButton
				key={"Close"}
				BackgroundTransparency={1}
				Image={"rbxassetid://82332372680731"}
				ScaleType={Enum.ScaleType.Fit}
				Size={new UDim2(0, 54, 0, 54)}
				AnchorPoint={new Vector2(1, 0)}
				Position={UDim2.fromScale(1 - paddingClose / Size.X, 0 + paddingClose / Size.Y)}
				useStyling={"none"}
				onClick={props.Close}
			/>
			<StyledWindowTopBar scaledHeight={0.15}>
				<SearchBar setSearch={setSearch} />
			</StyledWindowTopBar>
			<ContentFrame
				topBarScaledHeight={0.155}
				// BackgroundTransparency={0.7}
				// BackgroundColor3={Color3.fromRGB(33, 33, 33)}
			>
				<ScrollingList>
					<Padding Y={15} />

					{filteredTitles.map((title) => (
						<>
							<TitleItem
								titleId={title.titleId}
								onEquip={() => setEquippedTitleId(title.titleId)}
								onUnequip={() => setEquippedTitleId(undefined)}
								Equipped={equippedTitleId === title.titleId}
							/>
							<Padding Y={15} />
						</>
					))}
				</ScrollingList>
			</ContentFrame>
		</StyledWindow>
	);
}

export function TitleMenuRoot(props: UIMenuProps) {
	return (
		<screengui
			key="Titles"
			ZIndexBehavior={Enum.ZIndexBehavior.Sibling}
			IgnoreGuiInset={true}
			ScreenInsets={Enum.ScreenInsets.None}
		>
			<TitleMenuStyled {...props} />
		</screengui>
	);
}
