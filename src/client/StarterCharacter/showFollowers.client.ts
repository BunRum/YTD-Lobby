import Object from "@rbxts/object-utils";
import { CharacterClass, clientCore, Services } from "@yuri/universal";
import { RunService, Workspace } from "@rbxts/services";
import { Make } from "@rbxts/altmake/out";

const saveService = Services.Get("save");
const playerService = Services.Get("player");
const unitService = Services.Get("unit");

const Character = playerService.waitForLocalCharacter();

const myFollowers = new Array<CharacterClass>();
RunService.PreSimulation.Connect((dt) => {
	if (myFollowers.size() > 0) {
		const rayParams = new RaycastParams();
		rayParams.FilterDescendantsInstances = [Character.Instance, ...myFollowers.map((f) => f.Instance)];
		rayParams.FilterType = Enum.RaycastFilterType.Exclude;

		myFollowers.forEach((Follower, i) => {
			const count = myFollowers.size();

			const BASE_RADIUS = 5; // How far away they stand (Distance)
			const DISTANCE_FROM_CENTER = 8;
			const TOTAL_ARC_ANGLE = math.rad(120); // The spread of the arc in degrees (120 is usually good)

			const centerIndex = (count - 1) / 2;
			const distIndex = math.abs(i - centerIndex);
			const currentRadius = BASE_RADIUS + distIndex * DISTANCE_FROM_CENTER;

			const step = count > 1 ? TOTAL_ARC_ANGLE / (count - 1) : 0;
			const currentAngle = -(TOTAL_ARC_ANGLE / 2) + i * step;

			// Create the Offset: Rotate the "Back" vector by the calculated angle
			const OFFSET = CFrame.Angles(0, currentAngle, 0).mul(new CFrame(0, 0, BASE_RADIUS));

			let targetCF = Character.getCFrame().mul(OFFSET);
			const rayOrigin = targetCF.Position;
			const rayDirection = new Vector3(0, -100, 0);

			const raycastResult = Workspace.Raycast(rayOrigin, rayDirection, rayParams);

			if (raycastResult) {
				const groundY = raycastResult.Position.Y + 1.5;
				const groundPos = new Vector3(targetCF.X, groundY, targetCF.Z);
				targetCF = targetCF.Rotation.add(groundPos);
			}
			const humCF = Follower.Instance.HumanoidRootPart.CFrame;
			Follower.Instance.HumanoidRootPart.CFrame = humCF.Lerp(
				CFrame.lookAlong(targetCF.Position, Character.getCFrame().LookVector),
				9 * dt,
			);
		});
	}
});

const showFollowers = async () => {
	const playerData = saveService.Client().getData();
	if (playerData) {
		const equippedUnits = playerData.EquippedTeam.mapFiltered(
			(U) => playerData.Units.find((U2) => U === U2.uniqueId) as UnitSaveDataType,
		);
		equippedUnits.forEach((Unit) => {
			const unitCharacter = unitService.getUnitModel(Unit.unitId);
			if (unitCharacter) {
				unitCharacter.setParent(Workspace);
				unitCharacter.setCollisionGroup("humanoid");
				myFollowers.push(unitCharacter);
				unitCharacter.Leader = Character;

				unitCharacter.handleLeader();
			}
		});
	}
};
warn("character ready listener started");
showFollowers();
// showFollowers()
