import Log from "@rbxts/log/out";
import { Environment } from "@rbxts/ui-labs/src";
import { CharacterClass, Services } from "@yuri/universal";
import { UnitService } from "@yuri/universal/out/services/unitService";
import { ReplicatedStorage } from "@rbxts/services";
import { Make } from "@rbxts/altmake/out";

const UnitPool = new Map<number, Character[]>();
const MAX_POOL_SIZE = 100;

let poolContainer = ReplicatedStorage.FindFirstChild("UnitPoolContainer");
if (!poolContainer) {
	poolContainer = Make("Folder", {
		Name: "UnitPoolContainer",
		Parent: ReplicatedStorage,
	});
}

export function getUnitFromPool(unitId: number): [Character, boolean] {
	const pool = UnitPool.get(unitId);

	while (pool && pool.size() > 0) {
		const unitModel = pool.pop()!;

		if (unitModel && unitModel.Parent !== undefined) {
			Log.Info("Reusing Unit for unitId: {}", unitId);
			return [unitModel, true];
		}
	}

	const unitService = !Environment.IsStory() ? Services.Get("unit") : new UnitService();
	const unitCharacter = unitService.getUnitModel(unitId);

	if (!unitCharacter) {
		throw `Unit model could not be created for unitId: ${unitId}`;
	}

	return [unitCharacter, false];
}

export function returUnitToPool(unitId: number, unitModel: Character) {
	let pool = UnitPool.get(unitId);
	if (!pool) {
		pool = [];
		UnitPool.set(unitId, pool);
	}

	if (pool.size() < MAX_POOL_SIZE) {
		if (unitModel) {
			unitModel.Parent = poolContainer;
		}
		pool.push(unitModel);
	} else {
		if (unitModel) {
			unitModel.Destroy();
		}
	}
}
