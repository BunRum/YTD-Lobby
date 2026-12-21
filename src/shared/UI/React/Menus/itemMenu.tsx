import React, { useEffect } from "@rbxts/react";
import { type UIMenuProps } from "../UIController/types";
import { YuriBannerAlt } from "../Components/Banner";
import { Anchor, BlankFrameAlt, StyledButton } from "../Components/Styling";
import { useMenuScale } from "../Components/useMenuScale";
import { Theme } from "../Components/Theme";
import { Database, findItem, Services } from "@yuri/universal";
import { RunService } from "@rbxts/services";
import { RarityFrame } from "../Components/RarityStuff";

const W_Width = 1000;
const W_Height = 564;
const Bar_Width = W_Width;
const Bar_Height = 107;
const Content_Height = W_Height - Bar_Height;
const Content_Width = W_Width;

export function ItemMenu(props: UIMenuProps) {
	const scale = useMenuScale(props.stateRequest);

	const [userItems, setUserItems] = React.useState<Yuri.Item.PlayerItem[]>([]);

	useEffect(() => {
		let Items: Yuri.Item.PlayerItem[] = [];
		if (RunService.IsRunning()) {
			const saveService = Services.Get("save");
			Items = saveService.Client().getData().Inventory.Items;
		} else {
			// Mock data for testing in Studio
			Items = Database.Items.map((I) =>
				identity<Yuri.Item.PlayerItem>({
					itemId: I.itemId,
					Quantity: 99,
				}),
			);
		}
		const sorted = Items.sort((a, b) => {
			const itemA = findItem(a.itemId);
			const itemB = findItem(b.itemId);

			if (!itemA || !itemB) return false;

			return itemA.Rarity < itemB.Rarity;
		});
		setUserItems(sorted);
	}, []);

	return (
		<frame
			key={"Frame"}
			AnchorPoint={new Vector2(0.5, 0.5)}
			BackgroundColor3={Color3.fromRGB(21, 126, 0)}
			Position={UDim2.fromScale(0.5, 0.5)}
			Size={UDim2.fromOffset(1000, 564)}
		>
			<uiscale key={"UIScale"} Scale={scale} />
			<uicorner key={"UICorner"} CornerRadius={Theme.Radii.Panel} />
			<uistroke key={"UIStroke"} Thickness={4} />
			<uigradient key={"UIGradient"} Color={Theme.Gradients.Gray} Rotation={90} />

			<frame
				key={"Frame"}
				AnchorPoint={new Vector2(0.5, 0)}
				BackgroundColor3={Color3.fromRGB(17, 103, 0)}
				Position={UDim2.fromScale(0.5, 0)}
				Size={UDim2.fromScale(Bar_Width / W_Width, Bar_Height / W_Height)}
			>
				<uicorner key={"UICorner"} CornerRadius={Theme.Radii.Panel} />

				<uigradient key={"UIGradient"} Color={Theme.Gradients.Gray} Rotation={90} />

				<uistroke key={"UIStroke"} Thickness={4} />
			</frame>

			{/* Content Frame */}
			<BlankFrameAlt
				AnchorPoint={new Vector2(0.5, 1)}
				Position={UDim2.fromScale(0.5, 1)}
				Size={UDim2.fromScale(1, Content_Height / W_Height)}
			>
				<scrollingframe
					key={"ScrollingFrame"}
					BackgroundTransparency={1}
					CanvasSize={new UDim2()}
					Size={UDim2.fromScale(1, 1)}
				/>

				<uilistlayout key={"UIListLayout"} FillDirection={"Horizontal"} />

				{userItems.map((I) => (
					<BlankFrameAlt Size={UDim2.fromOffset(75, 75)}>
						<RarityFrame Rarity={0} />
					</BlankFrameAlt>
				))}
			</BlankFrameAlt>

			<StyledButton
				BackgroundTransparency={1}
				Image={"rbxassetid://82332372680731"}
				key={"Close"}
				AnchorPoint={Anchor.Center}
				Position={UDim2.fromScale((W_Width - 50) / W_Width, (0 + 50) / W_Height)}
				Size={UDim2.fromScale(50 / W_Width, 50 / W_Height)}
				useStyling={"none"}
				onClick={props.Close}
			></StyledButton>

			<YuriBannerAlt
				Text="ITEMS"
				Position={UDim2.fromScale(-0.0832408, -0.0443262)}
				Size={UDim2.fromOffset(723, 62)}
				Color={Color3.fromRGB(26, 255, 0)}
			/>
		</frame>
	);
}

export function ItemMenuRoot(props: UIMenuProps) {
	return (
		<screengui key={"ItemMenuRoot"} ResetOnSpawn={false} ZIndexBehavior={Enum.ZIndexBehavior.Sibling} 
			IgnoreGuiInset={true}>
			<ItemMenu {...props} />
		</screengui>
	);
}
