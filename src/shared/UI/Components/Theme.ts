export const Theme = {
	Fonts: {
		FredokaOne: Enum.Font.FredokaOne,
		FredokaOneFace: new Font("rbxasset://fonts/families/FredokaOne.json"),
		FredokaOneName: "FredokaOne" as const,
	},
	Radii: {
		Panel: new UDim(0, 20),
		Button: new UDim(0, 15),
		Small: new UDim(0, 10),
	},
	Colors: {
		White: Color3.fromRGB(255, 255, 255),
		Black: Color3.fromRGB(0, 0, 0),
		PurpleDark: Color3.fromRGB(33, 0, 61),
		PurpleLight: Color3.fromRGB(88, 0, 163),
		PurpleBright: Color3.fromRGB(168, 17, 255),
		PurpleDeep: Color3.fromRGB(130, 0, 71),
		GreenBright: Color3.fromRGB(53, 241, 0),
		GreenDark: Color3.fromRGB(31, 139, 0),
		GoldBright: Color3.fromRGB(255, 217, 0),
		GoldDark: Color3.fromRGB(255, 60, 0),
		RedBright: Color3.fromRGB(255, 53, 0),
		RedDark: Color3.fromRGB(139, 27, 0),
		GrayDark: Color3.fromRGB(52, 52, 52),
		GrayLight: Color3.fromRGB(144, 144, 144),
	},
	Gradients: {
		PurpleSoft: new ColorSequence([
			new ColorSequenceKeypoint(0, Color3.fromRGB(33, 0, 61)),
			new ColorSequenceKeypoint(1, Color3.fromRGB(88, 0, 163)),
		]),
		PurpleStrong: new ColorSequence([
			new ColorSequenceKeypoint(0, Color3.fromRGB(168, 17, 255)),
			new ColorSequenceKeypoint(1, Color3.fromRGB(130, 0, 71)),
		]),
		Green: new ColorSequence([
			new ColorSequenceKeypoint(0, Color3.fromRGB(53, 241, 0)),
			new ColorSequenceKeypoint(1, Color3.fromRGB(31, 139, 0)),
		]),
		Gold: new ColorSequence([
			new ColorSequenceKeypoint(0, Color3.fromRGB(255, 217, 0)),
			new ColorSequenceKeypoint(0.429, Color3.fromRGB(255, 217, 0)),
			new ColorSequenceKeypoint(1, Color3.fromRGB(255, 60, 0)),
		]),
		Red: new ColorSequence([
			new ColorSequenceKeypoint(0, Color3.fromRGB(255, 53, 0)),
			new ColorSequenceKeypoint(1, Color3.fromRGB(139, 27, 0)),
		]),
		Gray: new ColorSequence([
			new ColorSequenceKeypoint(0, Color3.fromRGB(52, 52, 52)),
			new ColorSequenceKeypoint(1, Color3.fromRGB(144, 144, 144)),
		]),
		Lesbian: new ColorSequence([
			new ColorSequenceKeypoint(0.0, Color3.fromHex("#D52D00")),
			new ColorSequenceKeypoint(0.166, Color3.fromHex("#EF7627")),
			new ColorSequenceKeypoint(0.333, Color3.fromHex("#FF9A56")),
			new ColorSequenceKeypoint(0.5, Color3.fromHex("#FFFFFF")),
			new ColorSequenceKeypoint(0.666, Color3.fromHex("#D162A4")),
			new ColorSequenceKeypoint(0.833, Color3.fromHex("#B55690")),
			new ColorSequenceKeypoint(1.0, Color3.fromHex("#A30262")),
		]),
	},
	Transparency: {
		PurpleSoft: new NumberSequence([
			new NumberSequenceKeypoint(0, 0.68, 0),
			new NumberSequenceKeypoint(1, 0.68, 0),
		]),
	},
};
