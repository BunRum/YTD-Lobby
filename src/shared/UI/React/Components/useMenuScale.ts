import React, { useEffect } from "@rbxts/react";
import { Animate } from "../../testAnimHelp";
import { StateRequest } from "../UIController/types";

type MenuScaleOptions = {
	duration?: number;
	openScale?: number;
	closedScale?: number;
};

export function useMenuScale(stateRequest: StateRequest, options: MenuScaleOptions = {}) {
	const { duration = 0.1, openScale = 1, closedScale = 0 } = options;
	const [scale, setScale] = React.useBinding(closedScale);
	const tweenRef = React.useRef<Animate>();

	useEffect(() => {
		if (!tweenRef.current) {
			tweenRef.current = new Animate({ initialDuration: duration, initialState: closedScale }, (v) =>
				setScale(v),
			);
		}
		const tween = tweenRef.current;

		if (stateRequest === StateRequest.Open) {
			tween.setFrom(scale.getValue());
			tween.to(openScale);
		} else if (stateRequest === StateRequest.Close) {
			tween.setFrom(scale.getValue());
			tween.to(closedScale);
		} else if (stateRequest === StateRequest.InstantClose) {
			tween.stop();
			tweenRef.current = new Animate({ initialDuration: duration, initialState: closedScale }, (v) =>
				setScale(v),
			);
			setScale(closedScale);
		}
	}, [stateRequest, openScale, closedScale, duration]);

	useEffect(() => {
		return () => {
			tweenRef.current?.stop();
		};
	}, []);

	return scale;
}
