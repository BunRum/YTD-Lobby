import { Make } from "@rbxts/altmake/out";
import { TweenService } from "@rbxts/services";
import { findItem, findUnit } from "@yuri/universal";

type style = {
	innerBackgroundColor?: Color3;
	inner: ColorSequence;
	outer: ColorSequence;
	rotation: number;
};

const RARITY_STYLES: Partial<Record<Unit.Rarity, style>> & {
	default: style;
} = {
	[Unit.Rarity.Rare]: {
		inner: new ColorSequence(Color3.fromHex("0A244B")),
		outer: new ColorSequence([
			new ColorSequenceKeypoint(0, Color3.fromHex("0BF7FF")),
			new ColorSequenceKeypoint(1, Color3.fromHex("195DDA")),
		]),
		rotation: 90,
	},
	[Unit.Rarity.Epic]: {
		inner: new ColorSequence(Color3.fromHex("260F2A")),
		outer: new ColorSequence([
			new ColorSequenceKeypoint(0, Color3.fromHex("A811FF")),
			new ColorSequenceKeypoint(1, Color3.fromHex("5C1684")),
		]),
		rotation: 90,
	},
	[Unit.Rarity.Legendary]: {
		inner: new ColorSequence(Color3.fromHex("2A290F")),
		outer: new ColorSequence([
			new ColorSequenceKeypoint(0, Color3.fromHex("FFD900")),
			new ColorSequenceKeypoint(1, Color3.fromHex("998200")),
		]),
		rotation: 90,
	},
	[Unit.Rarity.Fabled]: {
		inner: new ColorSequence([
			new ColorSequenceKeypoint(0.0, Color3.fromRGB(255, 0, 255)), // Pink
			new ColorSequenceKeypoint(0.12, Color3.fromRGB(255, 0, 0)), // Red
			new ColorSequenceKeypoint(0.25, Color3.fromRGB(255, 128, 0)), // Orange
			new ColorSequenceKeypoint(0.37, Color3.fromRGB(255, 255, 0)), // Yellow
			new ColorSequenceKeypoint(0.5, Color3.fromRGB(0, 255, 0)), // Green
			new ColorSequenceKeypoint(0.62, Color3.fromRGB(0, 255, 255)), // Cyan
			new ColorSequenceKeypoint(0.75, Color3.fromRGB(0, 128, 255)), // Blue
			new ColorSequenceKeypoint(0.87, Color3.fromRGB(128, 0, 255)), // Purple
			new ColorSequenceKeypoint(1.0, Color3.fromRGB(255, 0, 255)), // Pink
		]),
		innerBackgroundColor: Color3.fromRGB(100, 100, 100),
		outer: new ColorSequence([
			new ColorSequenceKeypoint(0.0, Color3.fromRGB(255, 0, 255)), // Pink
			new ColorSequenceKeypoint(0.12, Color3.fromRGB(255, 0, 0)), // Red
			new ColorSequenceKeypoint(0.25, Color3.fromRGB(255, 128, 0)), // Orange
			new ColorSequenceKeypoint(0.37, Color3.fromRGB(255, 255, 0)), // Yellow
			new ColorSequenceKeypoint(0.5, Color3.fromRGB(0, 255, 0)), // Green
			new ColorSequenceKeypoint(0.62, Color3.fromRGB(0, 255, 255)), // Cyan
			new ColorSequenceKeypoint(0.75, Color3.fromRGB(0, 128, 255)), // Blue
			new ColorSequenceKeypoint(0.87, Color3.fromRGB(128, 0, 255)), // Purple
			new ColorSequenceKeypoint(1.0, Color3.fromRGB(255, 0, 255)), // Pink
		]),
		rotation: 90,
	},
	[Unit.Rarity.Exclusive]: {
		inner: new ColorSequence(Color3.fromHex("551148")),
		outer: new ColorSequence([
			new ColorSequenceKeypoint(0, Color3.fromHex("FF65B4")),
			new ColorSequenceKeypoint(1, Color3.fromHex("EE1183")),
		]),
		rotation: 90,
	},
	[Unit.Rarity.Secret]: {
		inner: new ColorSequence(Color3.fromHex("220808")),
		outer: new ColorSequence([
			new ColorSequenceKeypoint(0, Color3.fromHex("AD9E9E")),
			new ColorSequenceKeypoint(0.5, Color3.fromHex("905C5C")),
			new ColorSequenceKeypoint(1, Color3.fromHex("6D0E0E")),
		]),
		rotation: 90,
	},
	[Unit.Rarity.Sunset]: {
		inner: new ColorSequence([
			new ColorSequenceKeypoint(0.0, Color3.fromRGB(255, 64, 0)), // Orange-red
			new ColorSequenceKeypoint(0.25, Color3.fromRGB(255, 128, 0)), // Orange
			new ColorSequenceKeypoint(0.5, Color3.fromRGB(255, 255, 255)), // White
			new ColorSequenceKeypoint(0.75, Color3.fromRGB(255, 0, 128)), // Pink
			new ColorSequenceKeypoint(1.0, Color3.fromRGB(192, 0, 255)), // Purple
		]),
		innerBackgroundColor: Color3.fromRGB(100, 100, 100),
		outer: new ColorSequence([
			new ColorSequenceKeypoint(0.0, Color3.fromRGB(255, 64, 0)), // Orange-red
			new ColorSequenceKeypoint(0.25, Color3.fromRGB(255, 128, 0)), // Orange
			new ColorSequenceKeypoint(0.5, Color3.fromRGB(255, 255, 255)), // White
			new ColorSequenceKeypoint(0.75, Color3.fromRGB(255, 0, 128)), // Pink
			new ColorSequenceKeypoint(1.0, Color3.fromRGB(192, 0, 255)), // Purple
		]),
		rotation: 90,
	},
	default: {
		inner: new ColorSequence(Color3.fromRGB(80, 80, 80)),
		outer: new ColorSequence(Color3.fromRGB(100, 100, 100)),
		rotation: 0,
	},
};
const BASE_RARITY_SIZE = 542;
const INNER_SIZE = 512;
export const UNIT_VIEWPORT_CAMERA_DISTANCE = 2.25;
export const UNIT_VIEWPORT_CAMERA_FOV = 50;
export const UNIT_VIEWPORT_HEAD_Y_PADDING = 0.25;
export function MakeUnitCamera() {
	return Make("Camera", {
		CFrame: CFrame.fromEulerAnglesYXZ(0, math.rad(180), 0).mul(new CFrame(0, 0.4, UNIT_VIEWPORT_CAMERA_DISTANCE)),
		FieldOfView: UNIT_VIEWPORT_CAMERA_FOV,
	});
}

function getRarityStyle(rarity: Unit.Rarity): style {
	const existingStyle = RARITY_STYLES[rarity as Unit.Rarity];
	return existingStyle ?? RARITY_STYLES.default;
}

function makeInner(Rarity: Unit.Rarity) {
	const style = getRarityStyle(Rarity);

	const inner = Make("ImageLabel", {
		Name: "Inner",
		Size: new UDim2(INNER_SIZE / BASE_RARITY_SIZE, 0, INNER_SIZE / BASE_RARITY_SIZE, 0),
		AnchorPoint: new Vector2(0.5, 0.5),
		Position: UDim2.fromScale(0.5, 0.5),
		BackgroundColor3: style.innerBackgroundColor ?? Color3.fromRGB(255, 255, 255),
	});

	Make("UICorner", {
		Parent: inner,
		CornerRadius: new UDim(0, 9),
	});

	Make("UIGradient", {
		Parent: inner,
		Color: style.inner,
		Rotation: style.rotation,
	});

	return inner;
}

function makeOuter(Rarity: Unit.Rarity) {
	const style = getRarityStyle(Rarity);

	// Outer frame (ImageLabel)
	const outer = Make("ImageLabel", {
		Name: "Outer",
		Size: new UDim2(1, 0, 1, 0),
		BackgroundTransparency: 0,
		AnchorPoint: new Vector2(0.5, 0.5),
		Position: UDim2.fromScale(0.5, 0.5),
		BackgroundColor3: Color3.fromRGB(255, 255, 255),
		ZIndex: 1,
	});
	Make("UICorner", {
		Parent: outer,
		CornerRadius: new UDim(0, 9),
	});
	const outerGradient = Make("UIGradient", {
		Parent: outer,
		Color: style.outer,
		Rotation: style.rotation,
	});

	const glow = Make("ImageLabel", {
		Name: "OuterGlow",
		Size: new UDim2(1.1, 0, 1.1, 0),
		AnchorPoint: new Vector2(0.5, 0.5),
		Position: UDim2.fromScale(0.5, 0.5),
		BackgroundColor3: Color3.fromRGB(255, 255, 255),
		BackgroundTransparency: 1,
		Image: "rbxassetid://79043219023441",
		ZIndex: 0,
		ImageTransparency: 0.3,
	});
	Make("UICorner", {
		Parent: glow,
		CornerRadius: new UDim(0, 9),
	});
	const glowGradient = Make("UIGradient", {
		Parent: glow,
		Color: style.outer,
		Rotation: style.rotation,
	});

	return {
		outer,
		glow,
		outerGradient,
		glowGradient,
	};
}

export function createItemFrame(itemId: number) {
	const dbItem = findItem(itemId)!;

	const container = Make("Frame", {
		BackgroundTransparency: 1,
		Size: UDim2.fromScale(1, 1),
		Children: [Make("UIAspectRatioConstraint")],
	});

	const inner = makeInner(dbItem.Rarity);
	const outer = makeOuter(dbItem.Rarity);

	inner.Parent = container;
	outer.outer.Parent = container;

	outer.outer.ZIndex = 0;
	inner.ZIndex = 1;

	const itemImagePath = dbItem.imagePath;

	const itemImageLabel = Make("ImageLabel", {
		BackgroundTransparency: 1,
		Parent: inner,
		AnchorPoint: new Vector2(0.5, 0.5),
		Position: UDim2.fromScale(0.5, 0.5),
		Size: UDim2.fromScale(1, 1),
		Image: itemImagePath,
	});

	return { container, inner, outer };
}

export function createUnitFrame(unitId: number) {
	const container = Make("Frame", {
		BackgroundTransparency: 1,
		Size: UDim2.fromScale(1, 1),
		Children: [Make("UIAspectRatioConstraint")],
	});

	const dbUnit = findUnit(unitId)!;

	const inner = makeInner(dbUnit.Rarity);
	const outer = makeOuter(dbUnit.Rarity);

	inner.Parent = container;
	outer.outer.Parent = container;

	outer.outer.ZIndex = 0;
	inner.ZIndex = 1;

	const vf = Make("ViewportFrame", {
		AnchorPoint: new Vector2(0.5, 1),
		Position: UDim2.fromScale(0.5, 1),
		Size: UDim2.fromScale(1.06, 1.06),
		Parent: inner,
		Children: [Make("UICorner", { CornerRadius: new UDim(0, 9) })],
		BackgroundTransparency: 1,
	});

	let activeTween: Tween | undefined;
	const info = new TweenInfo(0.125, Enum.EasingStyle.Back);

	vf.MouseEnter.Connect(() => {
		activeTween?.Cancel();
		activeTween = TweenService.Create(vf, info, {
			Size: UDim2.fromScale(1.2, 1.2),
		});
		activeTween.Play();
	});

	vf.MouseLeave.Connect(() => {
		activeTween?.Cancel();
		activeTween = TweenService.Create(vf, info, {
			Size: UDim2.fromScale(1.06, 1.06),
		});
		activeTween.Play();
	});

	const wm = Make("WorldModel", {
		Parent: vf,
	});

	return {
		container,
		outer,
		inner,
		vf,
		wm,
		unitId,
	};
}
