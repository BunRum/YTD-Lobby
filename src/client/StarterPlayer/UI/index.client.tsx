// import { YuriClientCore } from "@yuri/universal/out/initializeClient";

import { UIController } from "shared/UI/NonReact/initializeMenus";

// YuriClientCore.InitializedWait();

// import { createRoot } from "@rbxts/react-roblox";
// import { Services } from "@yuri/universal";
// import React from "@rbxts/react";
// import { Make } from "@rbxts/altmake/out";
// import { UIController } from "shared/UI/React/UIController";

// const player = Services.Get("player").localPlayer;
// const playerGui = player.WaitForChild("PlayerGui");
// print("React UI: Found PlayerGui");

// const reactRoot = Make("Folder", {
// 	Parent: playerGui,
// 	Name: "ReactRoot",
// });
// print("React UI: Created Folder root");

// const root = createRoot(reactRoot);
// print("React UI: Created Root in Folder");

// try {
// 	root.render(<UIController />);
// 	print("React UI: Render successful");
// } catch (err) {
// 	warn("React UI: Render failed:", err);
// 	error(err);
// }
UIController.Start();