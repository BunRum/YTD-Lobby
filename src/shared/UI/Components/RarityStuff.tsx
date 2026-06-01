import React, { useEffect, useMemo, useRef, useState } from "@rbxts/react";
import { findUnit, Mappings, YuriApi, YuriImagePath } from "@yuri/universal";
import { Anchor, BlankFrame } from "./Styling";
import { Make, Modify } from "@rbxts/altmake/out";
import { UnitService } from "@yuri/universal/out/services/unitService";
import { Tween } from "./testAnimHelp";
import { Janitor } from "@rbxts/janitor";
import { RunService } from "@rbxts/services";

type UnitViewportProps = {
	unitSaveData: UnitSaveDataType;
};

const BASE_RARITY_SIZE = 542;
const INNER_SIZE = 512;
const OUTER_SIZE = 542;
const CORNER_RADIUS = 5;

function ScaledCorner() {
	// return <uicorner CornerRadius={new UDim(CORNER_RADIUS / BASE_RARITY_SIZE, 0)} />;
	return <uicorner CornerRadius={new UDim(0, CORNER_RADIUS)} />;
}

type RProps = {
	Rarity: Unit.Rarity;
	Radius: number;
	children?: React.ReactNode;
};

// central config (this is the big win)
const RARITY_STYLES: Partial<Record<Unit.Rarity, { inner: ColorSequence; outer: ColorSequence; rotation: number }>> & {
	default: { inner: ColorSequence; outer: ColorSequence; rotation: number };
} = {
	[Unit.Rarity.Rare]: {
		inner: new ColorSequence(Color3.fromHex("0A244B")),
		outer: new ColorSequence([
			new ColorSequenceKeypoint(0, Color3.fromHex("0BF7FF")),
			new ColorSequenceKeypoint(1, Color3.fromHex("195DDA")),
		]),
		rotation: 90,
	},
	default: {
		inner: new ColorSequence(Color3.fromHex("0A244B")),
		outer: new ColorSequence([
			new ColorSequenceKeypoint(0, Color3.fromHex("0BF7FF")),
			new ColorSequenceKeypoint(1, Color3.fromHex("195DDA")),
		]),
		rotation: 0,
	},
};

function getRarityStyle(rarity: Unit.Rarity) {
	const existingStyle = RARITY_STYLES[rarity as Unit.Rarity];
	return existingStyle ?? RARITY_STYLES.default;
}

function RarityInner(props: RProps) {
	const style = getRarityStyle(props.Rarity);

	return (
		<imagelabel
			key="Inner"
			Size={new UDim2(INNER_SIZE / BASE_RARITY_SIZE, 0, INNER_SIZE / BASE_RARITY_SIZE, 0)}
			AnchorPoint={Anchor.Center}
			Position={UDim2.fromScale(0.5, 0.5)}
			BackgroundColor3={Color3.fromRGB(255, 255, 255)}
		>
			<uicorner CornerRadius={new UDim(0, props.Radius)} />
			<uigradient Color={style.inner} />
			{props.children}
		</imagelabel>
	);
}

const start = 0;
const endgoal = 360;
function RarityOuter(props: RProps) {
	const [rotation, setRotation] = useState(0);
	const style = getRarityStyle(props.Rarity);

	const rotChange = (newRot: number) => {
		// print("Offset changed to:", newRot);
		setRotation(newRot);
	};

	useEffect(() => {
		const jan = new Janitor();
		const conn = RunService.Heartbeat.Connect((dt) => {
			setRotation((prev) => (prev + dt * 80) % 360);
		});
		jan.Add(conn, "Disconnect");

		return () => {
			jan.Cleanup();
		};
	}, []);

	return (
		<BlankFrame Size={UDim2.fromScale(1, 1)}>
			<imagelabel
				key="Outer"
				Size={new UDim2(1, 0, 1, 0)}
				BackgroundTransparency={0}
				AnchorPoint={Anchor.Center}
				Position={UDim2.fromScale(0.5, 0.5)}
				BackgroundColor3={Color3.fromRGB(255, 255, 255)}
				ZIndex={1}
			>
				<uicorner CornerRadius={new UDim(0, props.Radius)} />
				<uigradient Color={style.outer} Rotation={rotation} />
			</imagelabel>
			<imagelabel
				key="OuterGlow"
				Size={new UDim2(1.1, 0, 1.1, 0)}
				AnchorPoint={Anchor.Center}
				Position={UDim2.fromScale(0.5, 0.5)}
				BackgroundColor3={Color3.fromRGB(510, 510, 510)}
				BackgroundTransparency={1}
				Image={"rbxassetid://79043219023441"}
				ZIndex={0}
				ImageTransparency={0.3}
			>
				<uicorner CornerRadius={new UDim(0, props.Radius)} />
				<uigradient Color={style.outer} Rotation={rotation} />
			</imagelabel>
		</BlankFrame>
	);
}

export const UNIT_VIEWPORT_CAMERA_DISTANCE = 2.25;
export const UNIT_VIEWPORT_CAMERA_FOV = 50;
export const UNIT_VIEWPORT_HEAD_Y_PADDING = 0.25;

export function MakeUnitCamera() {
	return Make("Camera", {
		CFrame: CFrame.fromEulerAnglesYXZ(0, math.rad(180), 0).mul(new CFrame(0, 0.4, UNIT_VIEWPORT_CAMERA_DISTANCE)),
		FieldOfView: UNIT_VIEWPORT_CAMERA_FOV,
	});
}

export function UnitModel(props: {
	unitId: number;
	Radius?: number;
	cameraRef?: React.MutableRefObject<Camera | undefined>;
	viewportProps?: React.InstanceProps<ViewportFrame>;
	worldModelProps?: React.InstanceProps<WorldModel>;
}) {
	const wmRef = useRef<WorldModel>();
	const internalCameraRef = useRef<Camera>();
	const cameraRef = props.cameraRef ?? internalCameraRef;

	useEffect(() => {
		if (cameraRef.current === undefined) {
			cameraRef.current = MakeUnitCamera();
		}
	}, []);

	useEffect(() => {
		const worldModel = wmRef.current;
		if (!worldModel) return;

		const unitCharacter = new UnitService().getUnitModel(props.unitId);
		if (!unitCharacter) return;

		unitCharacter.setParent(worldModel);
		unitCharacter.PivotTo(CFrame.identity);

		const camera = cameraRef.current;
		if (camera) {
			const head = unitCharacter.Instance.FindFirstChild("Head") as BasePart | undefined;
			if (head) {
				// const target = head.Position.add(new Vector3(0, head.Size.Y * UNIT_VIEWPORT_HEAD_Y_PADDING, 0));
				// const cameraPos = target.add(new Vector3(0, 0, UNIT_VIEWPORT_CAMERA_DISTANCE));
				// camera.CFrame = CFrame.lookAt(cameraPos, target);
			} else {
				const [boundsCFrame] = unitCharacter.Instance.GetBoundingBox();
				const cameraPos = boundsCFrame.Position.add(new Vector3(0, 0, UNIT_VIEWPORT_CAMERA_DISTANCE));
				camera.CFrame = CFrame.lookAt(cameraPos, boundsCFrame.Position);
			}
		}

		let running = true;

		task.spawn(() => {
			unitCharacter.Animator?.Idle?.();
			// while (running) {
			// 	task.wait();
			// }
		});

		return () => {
			running = false;
			unitCharacter.Destroy();
		};
	}, [props.unitId]);

	return (
		<viewportframe
			CurrentCamera={cameraRef.current}
			Size={UDim2.fromScale(1, 1)}
			BackgroundTransparency={1}
			{...props.viewportProps}
		>
			<uicorner CornerRadius={new UDim(0, props.Radius)} />
			<worldmodel ref={wmRef} {...props.worldModelProps} />
		</viewportframe>
	);
}

export function UnitViewport(props: UnitViewportProps & { Radius: number; children?: React.ReactNode }) {
	const { unitId } = props.unitSaveData;
	const UnitDatabaseData = findUnit(unitId);
	if (!UnitDatabaseData) return <></>;
	const unitRarity = UnitDatabaseData.Rarity;
	const rarityName = Mappings.rarityNames[unitRarity];
	const resolvedRarityPath = `Rarities/${rarityName}`;

	const resolveAsset = (frameType: "Inner" | "Outer") => {
		return YuriApi.Assets.image(`${resolvedRarityPath}-${frameType}.png` as YuriImagePath);
	};

	return (
		<frame BackgroundTransparency={1} Size={UDim2.fromScale(1, 1)}>
			{/*Outer Frame*/}
			<RarityOuter Rarity={unitRarity} Radius={props.Radius} />

			{/*Inner Frame*/}
			<RarityInner Rarity={unitRarity} Radius={props.Radius}>
				<BlankFrame
					AnchorPoint={new Vector2(0.5, 1)}
					Position={UDim2.fromScale(0.5, 1)}
					Size={UDim2.fromScale(1.06, 1.06)}
					ClipsDescendants={true}
				>
					<uicorner CornerRadius={new UDim(0, props.Radius)} />
					<UnitModel unitId={unitId} Radius={props.Radius} />
				</BlankFrame>
			</RarityInner>
			{props.children}
		</frame>
	);
}

export function UnitViewportAlt(props: UnitViewportProps) {
	const { unitId } = props.unitSaveData;
	const UnitDatabaseData = findUnit(unitId);
	if (!UnitDatabaseData) return <></>;
	const rarityName = Mappings.rarityNames[UnitDatabaseData.Rarity];
	const resolvedRarityPath = `Rarities/${rarityName}`;

	const resolveAsset = (frameType: "Inner" | "Outer") => {
		return YuriApi.Assets.image(`${resolvedRarityPath}-${frameType}.png` as YuriImagePath);
	};

	return (
		<frame BackgroundTransparency={1} Size={UDim2.fromScale(1, 1)}>
			{/*Outer Frame*/}
			<imagelabel
				key={"Inner"}
				Image={resolveAsset("Inner")}
				BackgroundTransparency={1}
				Size={new UDim2(INNER_SIZE / BASE_RARITY_SIZE, 0, INNER_SIZE / BASE_RARITY_SIZE, 0)}
				AnchorPoint={Anchor.Center}
				Position={UDim2.fromScale(0.5, 0.5)}
				BackgroundColor3={Color3.fromRGB(255, 255, 255)}
				ClipsDescendants={true}
			>
				<UnitModel unitId={unitId} />
				{/*<ScaledCorner />*/}
			</imagelabel>

			{/*Inner Frame*/}
			<imagelabel
				key={"Outer"}
				Image={resolveAsset("Outer")}
				Size={new UDim2(1, 0, 1, 0)}
				BackgroundTransparency={1}
				AnchorPoint={Anchor.Center}
				Position={UDim2.fromScale(0.5, 0.5)}
				BackgroundColor3={Color3.fromRGB(255, 255, 255)}
			>
				{/*<ScaledCorner />*/}
			</imagelabel>
		</frame>
	);
}

interface RarityFrameProps {
	Rarity: Unit.Rarity;
	children?: React.ReactNode;
}
export function RarityFrame(props: RarityFrameProps) {
	return (
		<frame BackgroundTransparency={1} Size={UDim2.fromScale(1, 1)}>
			<RarityOuter Rarity={props.Rarity} Radius={CORNER_RADIUS} />
			<RarityInner Rarity={props.Rarity} Radius={CORNER_RADIUS}>
				{props.children}
			</RarityInner>
		</frame>
	);
}
