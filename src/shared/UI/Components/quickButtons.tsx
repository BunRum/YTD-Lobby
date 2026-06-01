import React, { useEffect } from "@rbxts/react";
import { Services, YuriApi } from "@yuri/universal";
import { getMenu, MenuKeys } from "shared/UIMenu";
import Ripple from "@rbxts/ripple";
import { CreateReactStory } from "@rbxts/ui-labs";
import ReactRoblox from "@rbxts/react-roblox/src";
import Images from "@yuri/universal/ImageAssets/Images";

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
	menuName: MenuKeys | string;
	image: string;
	variant: "default" | "long";
};
const quickies: Array<quickButtonInfo> = [
	{ menuName: "Pass", image: Images["QuickButtons/pass.png"], variant: "long" }, // 0
	{ menuName: "Rewards", image: Images["QuickButtons/rewards.png"], variant: "long" }, // 1
	{ menuName: "Units", image: Images["QuickButtons/units.png"], variant: "default" }, // 2
	{ menuName: "Store", image: Images["QuickButtons/store.png"], variant: "default" }, // 3
	{ menuName: "Items", image: Images["QuickButtons/items.png"], variant: "default" }, // 4
	{ menuName: "Quests", image: Images["QuickButtons/quests.png"], variant: "default" }, // 5
	{ menuName: "Codes", image: Images["QuickButtons/codes.png"], variant: "default" }, // 6
	{ menuName: "Profile", image: Images["QuickButtons/profile.png"], variant: "default" }, // 7
];

const customGrid = [
	// [0],
	// [1],
	[2, 3], // Row 1: Units, Store
	[4, 5], // Row 2: Items, Quests
	[6, 7], // Row 3: Codes
];

const SCALE_AMOUNT = 10;
function QuickBtn(props: quickButtonInfo & { index: number; menuRequest: (Menu: MenuKeys | string) => void }) {
	const [scale, setScale] = React.useState(0);

	const onHoverTween = Ripple.createTween(scale, {
		duration: 0.2,
		easing: "quintOut",
	});
	onHoverTween.onChange((v) => setScale(v));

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
				Activated: () => {
					print(`Button ${props.menuName} activated`);
					// getMenu(props.menuName as MenuKeys).then((menu) => menu.Open());
					if (props.menuRequest) {
						props.menuRequest(props.menuName);
					}
				},
				MouseEnter: () => {
					onHoverTween.stop();
					onHoverTween.setGoal(SCALE_AMOUNT);
					onHoverTween.start();
				},
				MouseLeave: () => {
					onHoverTween.stop();
					onHoverTween.setGoal(0);
					onHoverTween.start();
				},
			}}
		>
			{(() => {
				if (props.variant === "default") {
					return <uiaspectratioconstraint AspectRatio={1} AspectType={Enum.AspectType.FitWithinMaxSize} />;
				} else {
					return (
						<uiaspectratioconstraint
							AspectRatio={3.125}
							AspectType={Enum.AspectType.FitWithinMaxSize}
							DominantAxis={Enum.DominantAxis.Width}
						/>
					);
				}
			})()}
		</imagebutton>
	);
}
type quickProps = {
	menuRequest: (Menu: string) => void;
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
			Size={new UDim2(0, 250, 0, 546)}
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
