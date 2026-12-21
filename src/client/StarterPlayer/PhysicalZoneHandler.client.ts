	import { CollectionService, Workspace } from "@rbxts/services";
	import { Zone } from "@rbxts/zone-plus/src";
	import { enteredZone, leftZone, type zoneNames } from "shared/zoneController";
	
	const alreadyChecked = new Set<Instance>();
	
	const checkIfZone = (zonePart: Instance) => {
		if (!classIs(zonePart, "Part") || alreadyChecked.has(zonePart)) return;
		alreadyChecked.add(zonePart);
		const zone = new Zone(zonePart);
		print("zone made for", zonePart);
		const zoneName = zonePart.GetAttribute("zoneName") as zoneNames;
		print(`zonename: ${zoneName}`);
		zone.localPlayerEntered.Connect(() => enteredZone(zoneName));
		zone.localPlayerExited.Connect(() => leftZone(zoneName));
	};
	
	const onLoaded = async () => {
		const zoneparts = CollectionService.GetTagged("Zone");
		print(`zones: ${zoneparts.size()}`);
		for (const zonePart of zoneparts) {
			print("zone check");
			checkIfZone(zonePart);
		}
		CollectionService.GetInstanceAddedSignal("Zone").Connect(checkIfZone);
	};
	
	if (!game.IsLoaded()) game.Loaded.Once(onLoaded);
	else onLoaded();
	