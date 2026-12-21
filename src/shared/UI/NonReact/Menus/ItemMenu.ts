import { BaseMenuController } from "../Components/BaseMenuController";
import { findItem, Services } from "@yuri/universal";
import {
	createItemFrame,
} from "../Components/UnitFrame";
import { YuriClientCore } from "@yuri/universal/out/initializeClient";
import { diffBy } from "shared/differ";
import Object from "@rbxts/object-utils";


const saveService = Services.Get("save");

export = class ItemMenuController extends BaseMenuController<ItemMenu, "Frame"> {
	/** item id to Item save data */
	myItems = new Map<
		number,
		{
			InstanceInList: Frame;
		}
	>();

	constructor() {
		super("Items", "Frame");

		this.mainPanel.Frame.Buttons.All.Activated.Connect(() => this.tabRequest("All"));
		this.mainPanel.Frame.Buttons.items.Activated.Connect(() => this.tabRequest("Items"));
		this.mainPanel.Frame.Buttons.Food.Activated.Connect(() => this.tabRequest("Food"));
		this.mainPanel.Frame.Buttons.Evo.Activated.Connect(() => this.tabRequest("Evo"));
		this.mainPanel.Frame.Buttons.Gifts.Activated.Connect(() => this.tabRequest("Gifts"));

		this.onInitialize();
	}

	lastData?: Yuri.Player.SaveData;
	protected onInitialize(): void {
		YuriClientCore.playerDataUpdated.Connect((newData) => {
			if (this.lastData) {
				const diff = diffBy(
					this.lastData.Inventory.Items,
					newData.Inventory.Items,
					(i) => i.itemId,
					Object.deepEquals,
				);

				for (const item of diff.added) {
					this.addItem(item);
				}
				for (const item of diff.removed) {
					this.removeItem(item.itemId);
				}
				for (const item of diff.modified) {
					this.itemModified(item.after);
				}
			}

			this.lastData = newData;
		});
		this.loadItems();
	}

	loadItems() {
		this.getSavedItems().forEach((itemSave) => this.addItem(itemSave));
		this.doSort();
	}

	addItem(itemSave: Yuri.Item.PlayerItem) {
		const itemFrame = createItemFrame(itemSave.itemId);
		itemFrame.container.Parent = this.mainPanel.Content.List;
		this.myItems.set(itemSave.itemId, {
			InstanceInList: itemFrame.container,
		});
	};

	removeItem(itemId: number) {
		const ui = this.myItems.get(itemId);
		ui?.InstanceInList.Destroy();
		this.myItems.delete(itemId);
	}

	itemModified({itemId, Quantity: newQuantity}: Yuri.Item.PlayerItem) {
		
	}

	tabRequest(tabName: "All" | "Items" | "Food" | "Evo" | "Gifts") {
		switch (tabName) {
			case "All":
				this.applyFilter((item) => true);
				break;
			case "Items":
				this.applyFilter((item) => true);
				break;
			case "Food":
				this.applyFilter((item) => findItem(item.itemId)?.itemType === Yuri.Item.Types.Food);
				break;
			case "Evo":
				this.applyFilter((item) => findItem(item.itemId)?.itemType === Yuri.Item.Types.EvoMaterial);
				break;
			case "Gifts":
				this.applyFilter((item) => findItem(item.itemId)?.itemType === Yuri.Item.Types.Gift);
				break;
		}
	}

	applyFilter(
		callback: (
			value: Yuri.Item.PlayerItem<Yuri.Item.Enum>,
			index: number,
			array: readonly Yuri.Item.PlayerItem<Yuri.Item.Enum>[],
		) => boolean,
	) {
		const savedItems = this.getSavedItems();

		const filteredItems = savedItems.filter(callback);
		const filteredSet = new Set<number>(filteredItems.map((i) => i.itemId));

		this.myItems.forEach((item, itemId) => {
			if (!filteredSet.has(itemId)) {
				item.InstanceInList.Visible = false;
			} else {
				item.InstanceInList.Visible = true;
			}
		});

		this.doSort();
	}

	doSort() {
		this.applySort((a, b) => {
			const dbA = findItem(a.itemId)!;
			const dbB = findItem(b.itemId)!;
			return dbA.Rarity > dbB.Rarity;
		});
	}

	applySort(comparator: (a: Yuri.Item.PlayerItem, b: Yuri.Item.PlayerItem) => boolean) {
		const savedItems = this.getSavedItems();

		const visibleItems = savedItems.filter((saveItem) => {
			const uiItem = this.myItems.get(saveItem.itemId);
			return uiItem?.InstanceInList.Visible === true;
		});

		visibleItems.sort(comparator);

		visibleItems.forEach((item, index) => {
			const uiItem = this.myItems.get(item.itemId);
			if (uiItem) {
				uiItem.InstanceInList.LayoutOrder = index;
			}
		});
	}

	getSavedItems(): Array<Yuri.Item.PlayerItem> {
		return saveService.getPlayerData().Inventory.Items;
	}
};
