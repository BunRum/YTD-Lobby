import { createRoot } from "@rbxts/react-roblox";
import { StrictMode } from "@rbxts/react";
import { Services } from "@yuri/universal";
import React from "@rbxts/react";
import { Make } from "@rbxts/altmake/out";
import { UIController } from "shared/UI/UIController";

const player = Services.Get("player").localPlayer;
const playerGui = player.WaitForChild("PlayerGui");

const reactUI = Make("ScreenGui", {
	Parent: playerGui,
	Name: "ReactUI",
});

const root = createRoot(reactUI);
root.render(
	<StrictMode>
		<UIController />
	</StrictMode>,
);
