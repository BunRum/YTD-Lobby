import { ReplicatedStorage } from "@rbxts/services";
import { Storybook } from "@rbxts/ui-labs/src";

const defaultRoot = ReplicatedStorage.FindFirstChild("TS")?.FindFirstChild("Storybooks")?.FindFirstChild("Default")!;
const MenuRoots = ReplicatedStorage.FindFirstChild("TS")?.FindFirstChild("Storybooks")?.FindFirstChild("Menus")!;

const storybook: Storybook = {
	name: "Stories",
	storyRoots: [defaultRoot, MenuRoots],
	groupRoots: true,
};

export = storybook;
