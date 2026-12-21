// import { findItem, Services } from "@yuri/universal";
// import { registerMenu, UIMenu } from "shared/UIMenu";

// const UIService = Services.Get("ui");
// const saveService = Services.Get("save");

// class ItemList extends UIMenu<"Items"> {
// 	protected onInitialize() {
// 		print("initialized");
// 		this.Refresh();
// 	}

// 	private getItems() {
// 		const Items = saveService.Client().getData().Inventory.Items;
// 		// const sorted = Items.sort((a, b) => findItem(a.itemId).Rarity < findItem(b.itemId).Rarity);
// 		return Items;
// 	}

// 	private getListObject() {
// 		return this.Menu.CanvasGroup.Center.Items.List;
// 	}

// 	private clearUnitList() {
// 		for (const child of this.getListObject().GetChildren()) {
// 			if (child.IsA("ImageButton")) {
// 				child.Destroy();
// 			}
// 		}
// 	}
	

// 	private Refresh() {
// 		this.clearUnitList();
// 		const Items = this.getItems();

// 		Items.forEach((Item) => {
// 			try {
// 				const itemFrame = UIService.createItemFrame(Item.itemId, Item.Quantity);
// 				if (!itemFrame) throw "error occured";
// 				itemFrame.Parent = this.getListObject();
// 			} catch (err) {
// 				error(err)
// 			}
// 		});

// 		// UIService.createRarityFrame(Unit.Rarity.None).Parent = this.getListObject();
// 	}
// }

// (async () => {
// 	const ItemDisplay = await UIService.getUI<ItemDisplay>("ItemDisplay");

// 	const Menu = new ItemList(ItemDisplay, "Items");
// 	registerMenu(Menu)
// })();
