export enum Menu {
	None = "None",
	Codes = "Codes",
	Profile = "Profile",
	Units = "Units",
	Items = "Items",
	Summon = "Summon",
	Pass = "Pass",
	Rewards = "Rewards",
	Quests = "Quests",
	Play = "Play",
	Traits = "Traits",
	Evolve = "Evolve",
	Store = "Store",
}

export type MenuKeys = Menu;
export type MenuValues = keyof typeof Menu;
