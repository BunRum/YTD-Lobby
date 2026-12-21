import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "@rbxts/react";
import { assetLoader, CharacterClass, findUnit, Mappings, Services, YuriAssets, YuriImagePath } from "@yuri/universal";
import { Anchor, BlankButton, BlankFrame, getFontWidth, ScaleUI } from "./Styling";
import { Clone, Make, Modify } from "@rbxts/altmake/out";
import { UnitService } from "@yuri/universal/out/services/unitService";
import { Animate } from "../../testAnimHelp";
import { Janitor } from "@rbxts/janitor";
import { RunService, TweenService } from "@rbxts/services";
import { Environment } from "@rbxts/ui-labs/src";
import { Theme } from "./Theme";
import { getUnitFromPool, returUnitToPool } from "shared/UnitParking";
import Log from "@rbxts/log/out";
import { MakeUnitCamera } from "shared/UI/NonReact/Components/UnitFrame";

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
	shouldAnimate?: boolean;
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
	const style = getRarityStyle(props.Rarity);
	const gradientRef = useRef<UIGradient>();
	const glowRef = useRef<UIGradient>();

	useEffect(() => {
		if (props.shouldAnimate === false || !gradientRef.current || !glowRef.current) return;

		const tweenInfo = new TweenInfo(4.5, Enum.EasingStyle.Linear, Enum.EasingDirection.InOut, -1, false, 0);

		const tween1 = TweenService.Create(gradientRef.current, tweenInfo, { Rotation: 360 });
		const tween2 = TweenService.Create(glowRef.current, tweenInfo, { Rotation: 360 });

		tween1.Play();
		tween2.Play();

		return () => {
			tween1.Cancel();
			tween2.Cancel();
		};
	}, [props.shouldAnimate]);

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
				<uigradient ref={gradientRef} Color={style.outer} Rotation={style.rotation} />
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
				<uigradient ref={glowRef} Color={style.outer} Rotation={style.rotation} />
			</imagelabel>
		</BlankFrame>
	);
}

const internalCamera = MakeUnitCamera();
export const UnitModel = React.memo(
	(props: {
		unitId: number;
		Radius?: number;
		visible?: boolean;
		cameraRef?: React.RefObject<Camera | undefined>;
		viewportProps?: React.InstanceProps<ViewportFrame>;
		worldModelProps?: React.InstanceProps<WorldModel>;
	}) => {
		const viewportRef = useRef<ViewportFrame>();
		const camera = props.cameraRef?.current ?? internalCamera;

		useLayoutEffect(() => {
			if (props.visible === false || !viewportRef.current) return;

			let isMounted = true;
			let unitCharacter: CharacterClass | undefined;
			let unitCharacterModel: Character | undefined;

			const wm = Make("WorldModel", {
				Parent: viewportRef.current,
			});

			const makeChar = () => {
				if (!isMounted) return;

				const recall = () => {
					unitCharacterModel = unitCharacter?.Instance;
					if (unitCharacterModel && unitCharacterModel.FindFirstChild("HumanoidRootPart")) {
						unitCharacterModel.HumanoidRootPart.Anchored = true;
						unitCharacterModel.Parent = wm;
						unitCharacterModel.PivotTo(CFrame.identity);
					}
				};

				const unitService = !Environment.IsStory() ? Services.Get("unit") : new UnitService();
				unitCharacter = unitService.createUnitCharacter(props.unitId)!;
				recall();

				if (!unitCharacter?.Animator?.isPlaying("Idle")) {
					task.defer(() => {
						if (isMounted) unitCharacter?.Animator?.Idle();
					});
				}
			};

			makeChar();

			return () => {
				isMounted = false;
				// if (unitCharacter) {
				// 	returUnitToPool(props.unitId, unitCharacter);
				// }
				wm.Destroy();
			};
		}, [props.unitId, camera, props.visible, props.worldModelProps]);

		return (
			<viewportframe
				CurrentCamera={camera}
				Size={UDim2.fromScale(1, 1)}
				BackgroundTransparency={1}
				ref={viewportRef}
				{...props.viewportProps}
			>
				<uicorner CornerRadius={new UDim(0, props.Radius)} />
			</viewportframe>
		);
	},
);

type SaveUnitFrameProps = {
	cameraRef?: React.RefObject<Camera>;
	children?: React.ReactNode;
	shouldAnimate?: boolean;
	unitSaveData: UnitSaveDataType;
};

export const SaveUnitFrame = React.memo((props: SaveUnitFrameProps) => {
	const { unitId, unitLevel } = props.unitSaveData;

	return (
		<UnitFrame unitId={unitId} shouldAnimate={props.shouldAnimate} cameraRef={props.cameraRef}>
			{props.children}
			<BlankFrame
				AnchorPoint={Anchor.TopLeft}
				Position={UDim2.fromScale(37.376 / INNER_SIZE, 0)}
				Size={UDim2.fromScale(1 - 37.376 / INNER_SIZE, 138.24 / INNER_SIZE)}
				ZIndex={2}
			>
				<textlabel
					AutoLocalize={false}
					Font={Theme.Fonts.FredokaOne}
					BackgroundTransparency={1}
					Position={UDim2.fromScale(0, 0)}
					Size={UDim2.fromScale(128 / INNER_SIZE, 1)}
					Text={`Lvl.`}
					TextScaled={true}
					BorderSizePixel={0}
					TextColor3={Theme.Colors.White}
				>
					<uistroke Thickness={0.08} StrokeSizingMode={"ScaledSize"} />
				</textlabel>
				<textlabel
					AutoLocalize={false}
					Font={Theme.Fonts.FredokaOne}
					BackgroundTransparency={1}
					AnchorPoint={Anchor.Left}
					Position={UDim2.fromScale((128 + 25.6) / INNER_SIZE, 0.5)}
					Size={UDim2.fromScale(1 - (128 + 25.6) / INNER_SIZE, 0.77)}
					Text={`${unitLevel}`}
					TextScaled={true}
					BorderSizePixel={0}
					TextColor3={Theme.Colors.White}
					TextXAlignment={"Left"}
				>
					<uistroke Thickness={0.08} StrokeSizingMode={"ScaledSize"} />
				</textlabel>
			</BlankFrame>
		</UnitFrame>
	);
});

type UnitFrameProps = {
	unitId: number;
	cameraRef?: React.RefObject<Camera>;
	children?: React.ReactNode;
	shouldAnimate?: boolean;
};

export const UnitFrame = React.memo((props: UnitFrameProps) => {
	const UnitDatabaseData = findUnit(props.unitId);
	if (!UnitDatabaseData) {
		print("[UnitViewport] No DB data for unitId:", props.unitId);
		return <></>;
	}
	const unitRarity = UnitDatabaseData.Rarity;
	Log.Info("[UnitViewport] Rendering unitId:", props.unitId, "Rarity:", unitRarity);

	return (
		<frame BackgroundTransparency={1} Size={UDim2.fromScale(1, 1)}>
			<uiaspectratioconstraint AspectRatio={1} />
			{/*Outer Frame*/}
			<RarityOuter Rarity={unitRarity} Radius={9} shouldAnimate={props.shouldAnimate} />

			{/*Inner Frame*/}
			<RarityInner Rarity={unitRarity} Radius={9}>
				{props.children}
				<BlankFrame
					AnchorPoint={new Vector2(0.5, 1)}
					Position={UDim2.fromScale(0.5, 1)}
					Size={UDim2.fromScale(1.06, 1.06)}
					ClipsDescendants={false}
				>
					<uicorner CornerRadius={new UDim(0, 9)} />
					<UnitModel unitId={props.unitId} Radius={9} cameraRef={props.cameraRef} />
				</BlankFrame>
			</RarityInner>
		</frame>
	);
});

export function UnitViewportAlt(props: SaveUnitFrameProps) {
	const { unitId } = props.unitSaveData;
	const UnitDatabaseData = findUnit(unitId);
	if (!UnitDatabaseData) return <></>;
	const rarityName = Mappings.rarityNames[UnitDatabaseData.Rarity];
	const resolvedRarityPath = `Rarities/${rarityName}`;

	const resolveAsset = (frameType: "Inner" | "Outer") => {
		return YuriAssets.image(`${resolvedRarityPath}-${frameType}.png` as YuriImagePath);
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
				<UnitModel unitId={unitId} cameraRef={props.cameraRef} />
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

type ClickableUnitProps = {
	unitSave: UnitSaveDataType;
	isEquipped: boolean;
	isSelected: boolean;
	onClick: (Unit: UnitSaveDataType) => void;
	cameraRef?: React.MutableRefObject<Camera | undefined>;
	shouldAnimate?: boolean;
};

export const ClickableUnit = React.memo((props: ClickableUnitProps) => {
	const [hoverScale, setHoverScale] = React.useBinding(0); // 0 = not hovered, 1 = hovered

	const transparency = React.joinBindings([hoverScale]).map(([hover]) => {
		const isHovered = hover > 0;
		return props.isEquipped
			? props.isSelected
				? 0.5
				: isHovered
					? 0.7
					: 0.8
			: props.isSelected
				? 0.5
				: isHovered
					? 0.8
					: 1;
	});

	const onClick = useCallback(() => {
		props.onClick(props.unitSave);
	}, []);

	return (
		<BlankButton
			Event={{
				MouseEnter: () => setHoverScale(1),
				MouseLeave: () => setHoverScale(0),
			}}
			onClick={onClick}
			Visible={props.shouldAnimate}
		>
			<uiaspectratioconstraint AspectRatio={1} />
			<SaveUnitFrame
				unitSaveData={props.unitSave}
				cameraRef={props.cameraRef}
				shouldAnimate={props.shouldAnimate}
			></SaveUnitFrame>
			<frame
				Size={UDim2.fromScale(1, 1)}
				BackgroundTransparency={transparency}
				BackgroundColor3={props.isEquipped ? Color3.fromRGB(0, 255, 0) : Color3.fromRGB(255, 255, 255)}
			>
				<uicorner CornerRadius={new UDim(0, 9)} />
			</frame>
		</BlankButton>
	);
});
