import { RunService, ReplicatedStorage, ServerScriptService } from "@rbxts/services";
import { Suite } from "@rbxts/zest/src";

if (RunService.IsStudio()) {
	const specModules = [
		...ReplicatedStorage.WaitForChild("specs").GetDescendants(),
	].filter((instance) => instance.IsA("ModuleScript") && instance.Name.match("%.spec$")[0] !== undefined);

	warn("Running zest suite");
	new Suite()
		.collectModules(specModules)
		.runAndPrint();
}