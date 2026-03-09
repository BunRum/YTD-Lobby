import { Workspace } from "@rbxts/services";
import { Services } from "@yuri/universal";

const saveService = Services.Get("save");

Workspace.GEM.ClickDetector.MouseClick.Connect((Player) => {
	saveService.Server().UpdatePlayerData(Player, (Data) => {
		saveService.Shared.addLevels(Data, 1, true);
		saveService.Shared.giveItem(Yuri.Item.Enum.Gem, (prev) => prev + 1, Data);
		return Data;
	});
});

Workspace.LEVEL.ClickDetector.MouseClick.Connect((Player) => {
	saveService.Server().UpdatePlayerData(Player, (Data) => saveService.Shared.addExp(Data, 100));
});
