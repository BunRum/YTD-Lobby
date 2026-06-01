import { RunService } from "@rbxts/services";

export class Tween {
	current: number;
	goal?: number;
	from?: number;
	duration?: number;
	conn?: RBXScriptConnection;
	callback?: (v: number) => void;
	looped = false;

	constructor(
		{ duration, initialState, looped }: { duration: number; initialState: number; looped?: boolean },
		onChange?: (v: number) => void,
	) {
		this.duration = duration;
		this.current = initialState;
		this.callback = onChange;
		this.looped = looped ?? false;
		this.from = initialState;
	}

	setFrom(from: number) {
		this.from = from;
	}

	setGoal(goal: number) {
		this.goal = goal;

		if (this.conn === undefined) {
			// we need a new from (janky ass fix)
		} else {
			this.setFrom(this.current);
		}

		this.delete();
		this.startAnim();
	}

	onChange(callback: (v: number) => void) {
		this.callback = callback;
	}

	private onStep(v: number) {
		this.current = v;
		// print(v);
		this.callback?.(v);
	}

	delete() {
		this.conn?.Disconnect();
		this.conn = undefined;
	}

	private startAnim() {
		if (this.conn) return;
		let start = tick();
		this.conn = RunService.Heartbeat.Connect(() => {
			const [goal, duration, from] = [this.goal, this.duration, this.from];
			if (goal === undefined || start === undefined || duration === undefined || from === undefined) return;
			const now = tick();
			const alpha = math.clamp((now - start) / duration, 0, 1);
			const eased = 1 - math.pow(1 - alpha, 5);
			this.onStep(from + (goal - from) * eased);
			if (alpha >= 1) {
				// if (math.round(this.current) >= goal) {
				this.onStep(goal);
				if (this.looped) {
					start = tick();
				} else {
					this.delete();
				}
			}
		});
	}
}

// const animateScale = (goal: number, duration = 0.2) => {
// 	const now = tick();
// 	if (!animRef.current) {
// 		animRef.current = { goal, duration, start: now, from: scale };
// 		animRef.current.conn = RunService.Heartbeat.Connect(() => {
// 			const a = animRef.current;
// 			if (!a) return;
// 			const alpha = math.clamp((tick() - a.start) / a.duration, 0, 1);
// 			const eased = 1 - math.pow(1 - alpha, 5);
// 			setScale(a.from + (a.goal - a.from) * eased);
// 			if (alpha >= 1) {
// 				setScale(a.goal);
// 				if (animRef.current === a) {
// 					animRef.current?.conn?.Disconnect();
// 					animRef.current = undefined;
// 				}
// 			}
// 		});
// 	} else {
// 		const a = animRef.current;
// 		if (!a) return;
// 		animRef.current.goal = goal;
// 		animRef.current.duration = duration;
// 		animRef.current.start = now;
// 		animRef.current.from = scale;
// 	}
// };
