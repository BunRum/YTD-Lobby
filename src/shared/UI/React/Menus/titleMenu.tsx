import React, { useCallback, useEffect, useMemo, useRef, useState } from "@rbxts/react";
import {
	DefaultGradient1,
	DefaultStroke,
	DefaultStyle,
	GreenGradient,
	RedGradient,
	StyledButton,
	StyledWindow,
	StyledWindowTopBar,
	SearchBar,
	ContentFrame,
	ScrollingList,
} from "../Components/Styling";
import { Database, findTitle, getClientRemote, Services, UniversalRemotes } from "@yuri/universal";
import { Padding } from "../Components/Padding";
import { StateRequest, type UIMenuProps } from "../UIController/types";
import { useMenuScale } from "../Components/useMenuScale";
import { Theme } from "../Components/Theme";
import { RunService } from "@rbxts/services";
import { YuriClientCore } from "@yuri/universal/out/initializeClient";
import { __LOCALSTORAGE__ } from "@rbxts/react-globals/src";
import Log from "@rbxts/log/out";
import { LobbyRemotes } from "shared/Networking/remotes";
import { usePlayerDataSelector } from "../Hooks/usePlayerData";

interface TitleItemProps {
	titleId: number;
	Equipped: boolean;
	onEquip: (titleId: number) => void;
	onUnequip: () => void;
}

const TitleItem = React.memo((props: TitleItemProps) => {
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
			AutomaticSize={"None"}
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
					Position={new UDim2(0, 0, 0.162, 0)}
					Size={new UDim2(1, 0, 0.526, 0)}
				>
					<uiaspectratioconstraint
						AspectRatio={6.70666666667}
						AspectType={Enum.AspectType.FitWithinMaxSize}
						DominantAxis={Enum.DominantAxis.Width}
					/>
				</imagelabel>
				<textlabel AutoLocalize={false}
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
					<uistroke Thickness={4 / 30} StrokeSizingMode={"ScaledSize"} />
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
				onClick={() => {
					if (props.Equipped) {
						props.onUnequip();
					} else {
						props.onEquip(props.titleId);
					}
				}}
				BackgroundColor3={Color3.fromRGB(255, 255, 255)}
				AutoLocalize={false}
				Text={props.Equipped ? "Unequip" : "Equip"}
			>
				{props.Equipped ? <RedGradient /> : <GreenGradient />}
			</StyledButton>
		</frame>
	);
});

export function TitleMenu(props: UIMenuProps) {
	const [searchTarget, setSearch] = React.useState("");
	const isOpen = props.stateRequest === StateRequest.Open;

	const ownedTitles = usePlayerDataSelector((data) => data.Inventory.Titles);
	const equippedTitleId = usePlayerDataSelector((data) => data.currentTitle);

	const scale = useMenuScale(props.stateRequest);
	const windowRef = React.useRef<Frame>();

	const filteredTitles = useMemo(() => {
		const ownedTitleIds = new Set(ownedTitles.map((title) => title.titleId));
		const search = searchTarget.lower();

		return Database.Titles.filter((title) => {
			const owned = ownedTitleIds.has(title.titleId);
			if (!owned) return false;

			if (search.size() === 0) return true;
			return title.Name.lower().find(search) !== undefined;
		});
	}, [searchTarget, ownedTitles]);

	const changeTitle = useCallback((titleId?: number) => {
		LobbyRemotes.Client.Get("changeTitle").SendToServer(titleId);
	}, []);

	const handleUnequip = useCallback(() => {
		changeTitle(undefined);
	}, [changeTitle]);

	const paddingClose = 15;
	const closeButtonSize = 40;
	const Size = new Vector2(1100, 583);

	const renderedTitles = useMemo(() => {
		return filteredTitles.map((title) => (
			<TitleItem
				key={tostring(title.titleId)}
				titleId={title.titleId}
				onEquip={changeTitle}
				onUnequip={handleUnequip}
				Equipped={equippedTitleId === title.titleId}
			/>
		));
	}, [filteredTitles, equippedTitleId, changeTitle, handleUnequip]);

	return (
		<StyledWindow Size={Size} ref={windowRef} visible={scale.map((s) => s > 0) as unknown as boolean}>
			<uiscale Scale={scale} />

			<StyledWindowTopBar scaledHeight={0.15}>
				<SearchBar setSearch={setSearch} />
				<StyledButton
					key={"Close"}
					BackgroundTransparency={1}
					Image={"rbxassetid://82332372680731"}
					ScaleType={Enum.ScaleType.Fit}
					Size={new UDim2(0, closeButtonSize, 0, closeButtonSize)}
					AnchorPoint={new Vector2(1, 0.5)}
					Position={UDim2.fromScale(1 - math.abs(paddingClose) / Size.X, 0.5)}
					useStyling={"none"}
					onClick={props.Close}
					hoverGrowAmount={7}
					shrinkAmount={3}
				/>
			</StyledWindowTopBar>
			<ContentFrame topBarScaledHeight={0.155}>
				<scrollingframe
					key={"ScrollingFrame"}
					AnchorPoint={new Vector2(0.5, 0.5)}
					BackgroundTransparency={1}
					ClipsDescendants={false}
					Position={UDim2.fromScale(0.5, 0.5)}
					BorderSizePixel={0}
					ScrollBarImageColor3={Color3.fromRGB(180, 180, 180)}
					ScrollBarThickness={3}
					ScrollingDirection={Enum.ScrollingDirection.Y}
					Size={UDim2.fromScale(1, 0.94321)}
					AutomaticCanvasSize={Enum.AutomaticSize.Y}
					VerticalScrollBarInset={Enum.ScrollBarInset.Always}
					CanvasSize={new UDim2(0, 0, 0, 0)}
				>
					<uigridlayout
						HorizontalAlignment={"Center"}
						CellPadding={UDim2.fromScale(0, 0)}
						CellSize={UDim2.fromScale(0.973, 0.37)}
					/>
					{renderedTitles}
				</scrollingframe>
			</ContentFrame>
		</StyledWindow>
	);
}

export function TitleMenuRoot(props: UIMenuProps) {
	useEffect(() => {
		print("React UI: TitleMenuRoot mounted");
	}, []);
	return (
		<screengui
			key="Titles"
			ZIndexBehavior={Enum.ZIndexBehavior.Sibling}
			IgnoreGuiInset={true}
			ScreenInsets={Enum.ScreenInsets.None}
		>
			<TitleMenu {...props} />
		</screengui>
	);
}
