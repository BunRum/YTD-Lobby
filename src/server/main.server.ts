import { UpdateConfig, YuriApi } from "@yuri/universal";
import { ZirconConfigurationBuilder, ZirconDefaultGroup } from "@yuri/zircon";
import { refreshCommandFunc } from "./ZirconCommands";

const newConfig = new ZirconConfigurationBuilder()
	.AddFunction(refreshCommandFunc, [ZirconDefaultGroup.Creator])

UpdateConfig(newConfig);

YuriApi.Core.Server.Initialize();