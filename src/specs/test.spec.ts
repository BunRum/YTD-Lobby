// import { Make } from "@rbxts/altmake/out";
// import Object from "@rbxts/object-utils";
// import { StarterGui } from "@rbxts/services";
// import { describe, expect, it } from "@rbxts/zest/src";
// import { Services } from "@yuri/universal";

// type Rates = Array<[Unit.Rarity, number]>;


// const rr: Rates = [
// 	[Unit.Rarity.Rare, 43.99],
// 	[Unit.Rarity.Epic, 30],
// 	[Unit.Rarity.Legendary, 24.5],
// 	[Unit.Rarity.Sunset, 1.5],
// 	[Unit.Rarity.Secret, 0.01],
// ];

// const randomEngine = new Random();

// let amountofrolls = 0;
// const PITY_THRESHOLD = 400;

// // Unit

// function roll(rates: Rates = rr): Unit.Rarity {
// 	if (amountofrolls % PITY_THRESHOLD === 0) {
// 		amountofrolls++;
// 		return Unit.Rarity.Sunset;
// 	} else {
// 		amountofrolls++;
// 		const roll = randomEngine.NextNumber(0, 100);
// 		let acc = 0;
// 		for (let i = 0; i < rr.size(); i++) {
// 			const [rarity, chance] = rates[i];
// 			acc += chance;
// 			if (roll <= acc) {
// 				return rarity;
// 			}
// 		}

// 		error("unreachable");
// 	}
// }

// export = () => {
// 	it("Roll test", () => {
// 		const ui = Make("ScreenGui", {
// 			Parent: StarterGui,
// 			Children: [
// 				Make("Frame", {
// 					BackgroundTransparency: 1,
// 					Transparency: 1,
// 					AnchorPoint: new Vector2(0.5, 0.5),
// 					Position: UDim2.fromScale(0.5, 0.5),
// 					Size: UDim2.fromOffset(1000, 300),
// 					Children: [Make("UIGridLayout", {
// 						CellPadding: new UDim2(0, 35, 0, 35),
// 						CellSize: new UDim2(0, 150, 0, 150),
// 						FillDirectionMaxCells: 5,
// 						HorizontalAlignment: Enum.HorizontalAlignment.Center,
// 						VerticalAlignment: Enum.VerticalAlignment.Center
// 					})]
// 				}),
// 			],
// 		}) as ScreenGui & {
// 			Frame: Frame
// 			};
		
// 		for (let i = 0; i < 10; i++) {
// 			const rarityFrame = Services.Get("ui").createUnitRarityViewport(Unit.unitId.Kyoko);
// 			if (!rarityFrame) return;
// 			task.wait(0.1)
// 			rarityFrame.Parent = ui.Frame
// 		}
		
// 		const rerolls: Record<Unit.Rarity, number> = {
// 			[Unit.Rarity.Rare]: 0,
// 			[Unit.Rarity.Epic]: 0,
// 			[Unit.Rarity.Legendary]: 0,
// 			[Unit.Rarity.Sunset]: 0,
// 			[Unit.Rarity.Secret]: 0,
// 			[Unit.Rarity.None]: 0,
// 			[Unit.Rarity.Mythic]: 0,
// 			[Unit.Rarity.Exclusive]: 0
// 		};

// 		// for (let i = 0; i < 100_000; i++) {
// 		// 	const pull = roll();
// 		// 	rerolls[pull]++;
// 		// }

// 		print(`in 100,000 rolls you rolled`);
// 		print(rerolls);
// 		print(`times we hit pity was ${math.floor(amountofrolls / PITY_THRESHOLD)}`);
// 	});
// };
