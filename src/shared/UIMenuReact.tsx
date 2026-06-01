import { createRoot, Root } from "@rbxts/react-roblox";
import React, { StrictMode } from "@rbxts/react";

/**
 * UIMenuReact is a utility for mounting and unmounting React menus to PlayerGui.
 * Usage:
 *   UIMenuReact.open(<MyMenu ...props />)
 *   UIMenuReact.close()
 */
export namespace UIMenuReact {
	let root: Root | undefined;
	let screenGui: ScreenGui | undefined;

	export function open(element: React.Element) {
		const player = game.GetService("Players").LocalPlayer;
		if (!player) return;
		const playerGui = player.FindFirstChild("PlayerGui") as PlayerGui;
		if (!playerGui) return;

		if (!screenGui) {
			screenGui = new Instance("ScreenGui");
			screenGui.Name = "UIMenuReact";
			screenGui.IgnoreGuiInset = true;
			screenGui.ResetOnSpawn = false;
			screenGui.ZIndexBehavior = Enum.ZIndexBehavior.Sibling;
			screenGui.Parent = playerGui;
		}

		if (!root) {
			root = createRoot(screenGui);
		}

		root.render(<StrictMode>{element}</StrictMode>);
	}

	export function close() {
		if (root) {
			root.unmount();
			root = undefined;
		}
		if (screenGui) {
			screenGui.Destroy();
			screenGui = undefined;
		}
	}
}
