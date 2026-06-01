import React, { useEffect } from "@rbxts/react/src";
import { Tween } from "./testAnimHelp";
import { StateRequest } from "../UIController/types";

type MenuScaleOptions = {
	duration?: number;
	openScale?: number;
	closedScale?: number;
};

export function useMenuScale(stateRequest: StateRequest, options: MenuScaleOptions = {}) {
	const { duration = 0.1, openScale = 1, closedScale = 0 } = options;
	const [scale, setScale] = React.useState(closedScale);
	const tweenRef = React.useRef<Tween>();

	if (!tweenRef.current) {
		tweenRef.current = new Tween({ duration, initialState: closedScale }, (v) => setScale(v));
	}

	useEffect(() => {
		const tween = tweenRef.current;
		if (!tween) return;

		if (stateRequest === StateRequest.Open) {
			tween.setFrom(closedScale);
			tween.setGoal(openScale);
		} else if (stateRequest === StateRequest.Close) {
			tween.setFrom(openScale);
			tween.setGoal(closedScale);
		} else if (stateRequest === StateRequest.InstantClose) {
			tween.delete();
			tweenRef.current = new Tween({ duration, initialState: closedScale }, (v) => setScale(v));
			setScale(closedScale);
		}
	}, [stateRequest, openScale, closedScale, duration]);

	useEffect(() => {
		return () => {
			tweenRef.current?.delete();
		};
	}, []);

	return scale;
}
