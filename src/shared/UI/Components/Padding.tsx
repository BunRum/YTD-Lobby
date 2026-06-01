import React from "@rbxts/react/src";
import { BlankFrame } from "./Styling";

type PaddingProps = {
	X?: number;
	XScale?: number;
	Y?: number;
	YScale?: number;
};

export function Padding({ X, XScale, Y, YScale }: PaddingProps) {
	return <BlankFrame Size={new UDim2(XScale ?? 0, X ?? 0, YScale ?? 0, Y ?? 0)}></BlankFrame>;
}
