import { assetLoader, Services, startOneTimeAnimation } from "@yuri/universal";

const unitService = Services.Get("unit");

export function startOneTimeAnimationForUnit(unitId: number, unitModel: Character) {
	let animFolder = unitService.getUnitAnimationSet(unitId);
	let idleAnim = animFolder?.FindFirstChild("Idle") as Animation | undefined;

	if (!idleAnim) {
		idleAnim = assetLoader.getAsset<Animation>("Universal/Animations/Idle");
	}

	if (idleAnim) {
		startOneTimeAnimation(unitModel, idleAnim);
	}
}