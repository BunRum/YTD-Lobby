import React, { useEffect } from "@rbxts/react";
import { findItem, Services } from "@yuri/universal";
import { RarityFrame } from "./RarityStuff";
import { Anchor, BlankFrame, ItemIcon } from "./Styling";
import { Theme } from "./Theme";
import { RunService } from "@rbxts/services";
import { ScaledFitText } from "./Text";

export function PlayerItem({ itemId }: { itemId: number }) {
	const [itemRarity, setItemRarity] = React.useState<Unit.Rarity>(Unit.Rarity.None);
	const [count, setCount] = React.useState<string>("");

	useEffect(() => {
		if (RunService.IsRunning()) {
			const plrData = Services.Get("save").Client().getData();
			print("Player data:", plrData);
			const itemCount = Services.Get("save").Shared.getFormattedItemCount(itemId, plrData);
			setCount(itemCount);
		} else {
			setCount("99");
		}

		const itemDB = findItem(itemId);
		if (!itemDB) {
			warn(`Item with ID ${itemId} not found in database.`);
			return;
		}
		setItemRarity(itemDB.Rarity);
	}, []);

	return (
		<RarityFrame Rarity={itemRarity}>
			<BlankFrame Size={UDim2.fromScale(0.8, 0.8)}>
				<ItemIcon itemId={itemId} />
			</BlankFrame>
			<textlabel AutoLocalize={false}
				Size={UDim2.fromScale(1, 0.28)}
				TextSize={30}
				Text={`x${count}`}
				Font={Theme.Fonts.FredokaOne}
				TextColor3={Color3.fromRGB(255, 255, 255)}
				BackgroundTransparency={1}
				AnchorPoint={Anchor.BottomRight}
				Position={UDim2.fromScale(1, 1)}
				TextXAlignment={"Right"}
				TextScaled={true}
			/>
		</RarityFrame>
	);
}
