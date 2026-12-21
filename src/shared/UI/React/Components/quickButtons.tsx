import React, { useCallback, useEffect, useMemo } from "@rbxts/react";
import Ripple from "@rbxts/ripple";
import Images from "@yuri/universal/ImageAssets/Images";
import { Menu } from "./Enum";

// (async () => {
// 	const { Buttons } = await Services.Get("ui").getUI<quckButtons>("quckButtons");

// 	const buttonMenuMap = [
// 		[Buttons.Units, "Units"],
// 		[Buttons.Codes, "Codes"],
// 		[Buttons.Items, "Items"],
// 	] as const;

// 	for (const [button, menuName] of buttonMenuMap) {
// 		button.Activated.Connect(async () => {
// 			(await getMenu(menuName)).Open();
// 		});
// 	}
// })();

type quickButtonInfo = {
	menuName: Menu;
	image: string;
	variant: "default" | "long";
};
const quickies: Array<quickButtonInfo> = [
	{ menuName: Menu.Pass, image: Images["QuickButtons/pass.png"], variant: "long" }, // 0
	{ menuName: Menu.Rewards, image: Images["QuickButtons/rewards.png"], variant: "long" }, // 1
	{ menuName: Menu.Units, image: Images["QuickButtons/units.png"], variant: "default" }, // 2
	{ menuName: Menu.Summon, image: Images["QuickButtons/store.png"], variant: "default" }, // 3
	{ menuName: Menu.Items, image: Images["QuickButtons/items.png"], variant: "default" }, // 4
	{ menuName: Menu.Quests, image: Images["QuickButtons/quests.png"], variant: "default" }, // 5
	{ menuName: Menu.Codes, image: Images["QuickButtons/codes.png"], variant: "default" }, // 6
	{ menuName: Menu.Profile, image: Images["QuickButtons/profile.png"], variant: "default" }, // 7
];

const customGrid = [
	// [0],
	// [1],
	[2, 3], // Row 1: Units, Store
	[4, 5], // Row 2: Items, Quests
	[6, 7], // Row 3: Codes
];

const SCALE_AMOUNT = 10;
const QuickBtn = React.memo((props: quickButtonInfo & { index: number; menuRequest: (Menu: Menu) => void }) => {
	const [scale, setScale] = React.useState(0);

	const onHoverTween = useMemo(
		() =>
			Ripple.createTween(scale, {
				duration: 0.2,
				easing: "quintOut",
			}),
		[],
	);

	useEffect(() => {
		const conn = onHoverTween.onChange((v) => setScale(v));
		return () => onHoverTween.destroy();
	}, [onHoverTween]);

	const handleActivated = useCallback(() => {
		print(`Button ${props.menuName} activated`);
		if (props.menuRequest) {
			props.menuRequest(props.menuName);
		}
	}, [props.menuName, props.menuRequest]);

	const handleMouseEnter = useCallback(() => {
		onHoverTween.stop();
		onHoverTween.setGoal(SCALE_AMOUNT);
		onHoverTween.start();
	}, [onHoverTween]);

	const handleMouseLeave = useCallback(() => {
		onHoverTween.stop();
		onHoverTween.setGoal(0);
		onHoverTween.start();
	}, [onHoverTween]);

	return (
		<imagebutton
			// key={props.menuName}
			AnchorPoint={new Vector2(0.5, 0.5)}
			BackgroundTransparency={1}
			Image={props.image}
			Position={new UDim2(0.5, 0, 0.5, 0)}
			ScaleType={Enum.ScaleType.Fit}
			// Size={new UDim2(0, 125, 0, 122)}
			Size={new UDim2(props.variant === "long" ? 1 : 0.5, scale, 1, scale)}
			Event={{
				Activated: handleActivated,
				MouseEnter: handleMouseEnter,
				MouseLeave: handleMouseLeave,
			}}
		>
			{props.variant === "default" ? (
				<uiaspectratioconstraint AspectRatio={1} AspectType={Enum.AspectType.FitWithinMaxSize} />
			) : (
				<uiaspectratioconstraint
					AspectRatio={3.125}
					AspectType={Enum.AspectType.FitWithinMaxSize}
					DominantAxis={Enum.DominantAxis.Width}
				/>
			)}
		</imagebutton>
	);
});
type quickProps = {
	menuRequest: (Menu: Menu) => void;
};

export function CreateQuickButtons(props: quickProps) {
	const [anchorX, setX] = React.useState(1);
	const [padding, setPadding] = React.useState(0);

	useEffect(() => {
		task.delay(1, () => {
			const transitionTween = Ripple.createTween(1, {
				duration: 1,
				easing: "quintOut",
			});
			transitionTween.setGoal(0);
			transitionTween.onChange((v) => setX(v));
			transitionTween.start();
			const paddingTween = Ripple.createTween(0, { duration: 1, easing: "quintOut" });
			paddingTween.setGoal(10);
			paddingTween.onChange((v) => setPadding(v));
			paddingTween.start();
		});
	}, []);

	// Custom grid rendering
	return (
		<frame
			key="Buttons"
			AnchorPoint={new Vector2(anchorX, 0.5)}
			// AutomaticSize={Enum.AutomaticSize.Y}
			BackgroundTransparency={1}
			Position={new UDim2(0, padding, 0.5, 0)}
			// Size={new UDim2(0.11, 0, 0.487, 0)}
			// Size={new UDim2(0, 250, 0, 546)}
			Size={UDim2.fromScale(250 / 1920, 546 / 1080)}
		>
			<uilistlayout
				FillDirection={Enum.FillDirection.Vertical}
				HorizontalAlignment={Enum.HorizontalAlignment.Center}
				VerticalAlignment={Enum.VerticalAlignment.Center}
				SortOrder={Enum.SortOrder.LayoutOrder}
			/>

			<QuickBtn
				key={quickies[0].menuName}
				menuName={quickies[0].menuName}
				image={quickies[0].image}
				index={0}
				variant={quickies[0].variant}
				menuRequest={props.menuRequest}
			/>

			<QuickBtn
				key={quickies[1].menuName}
				menuName={quickies[1].menuName}
				image={quickies[1].image}
				index={1}
				variant={quickies[1].variant}
				menuRequest={props.menuRequest}
			/>

			{customGrid.map((row, rowIdx) => (
				<frame
					key={`row-${rowIdx}`}
					BackgroundTransparency={1}
					Size={new UDim2(1, 0, 0.22344322344, 0)}
					// AutomaticSize={Enum.AutomaticSize.Y}
					LayoutOrder={rowIdx}
				>
					<uilistlayout
						FillDirection={Enum.FillDirection.Horizontal}
						HorizontalAlignment={Enum.HorizontalAlignment.Center}
						VerticalAlignment={Enum.VerticalAlignment.Center}
						SortOrder={Enum.SortOrder.LayoutOrder}
					/>
					<uiaspectratioconstraint
						AspectRatio={2}
						AspectType={"ScaleWithParentSize"}
						DominantAxis={"Width"}
					/>
					{row.map((buttonIdx, colIdx) => {
						const buttonInfo = quickies[buttonIdx];
						if (!buttonInfo) return undefined;
						return (
							<QuickBtn
								key={buttonInfo.menuName}
								menuName={buttonInfo.menuName}
								image={buttonInfo.image}
								index={buttonIdx}
								variant={buttonInfo.variant}
								menuRequest={props.menuRequest}
							/>
						);
					})}
				</frame>
			))}
		</frame>
	);
}

export function QuickButtonsRoot(props: quickProps) {
	useEffect(() => {
		print("React UI: QuickButtonsRoot mounted");
	}, []);
	return (
		<screengui
			key="quickButtons"
			IgnoreGuiInset={true}
			ResetOnSpawn={false}
			ScreenInsets={Enum.ScreenInsets.DeviceSafeInsets}
			ZIndexBehavior={Enum.ZIndexBehavior.Sibling}
		>
			<CreateQuickButtons {...props} />
		</screengui>
	);
}
