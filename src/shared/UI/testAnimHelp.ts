import { RunService } from "@rbxts/services";

type EasingFunction = (alpha: number) => number;
export class Animate {
	defaultValue: number;
	defaultDuration?: number;
	current: number;
	goal?: number;
	from: number;
	duration?: number;

	conn?: RBXScriptConnection;
	callback?: (v: number) => void;
	looped = false;

	constructor(
		{
			initialDuration,
			initialState,
			looped,
		}: { initialDuration?: number; initialState: number; looped?: boolean },
		onChange?: (v: number) => void,
		private easing: EasingFunction = (a: number) => 1 - math.pow(1 - a, 5),
	) {
		this.defaultValue = initialState;
		this.defaultDuration = initialDuration;
		this.duration = initialDuration;
		this.current = this.defaultValue;
		this.callback = onChange;
		this.looped = looped ?? false;
		this.from = this.defaultValue;
	}

	setFrom(from: number) {
		this.from = from;
	}

	to(goal: number, duration?: number, onComplete?: Callback) {
		this.setFrom(this.current);
		this.goal = goal;
		if (duration !== undefined) {
			this.duration = duration;
		}
		this.stop();
		this.startAnim(onComplete);
	}
	
	goDefault() {
		this.to(this.defaultValue, this.defaultDuration);
	}

	set(value: number) {
		this.stop();
		this.current = value;
		this.from = value;
		this.goal = value;
		this.callback?.(value);
	}

	onChange(callback: (v: number) => void) {
		this.callback = callback;
	}

	private onStep(v: number) {
		this.current = v;
		// print(v);
		this.callback?.(v);
	}

	stop() {
		this.conn?.Disconnect();
		this.conn = undefined;
	}

	destroy() {
		this.stop();
		this.callback = undefined;
	}

	private startAnim(onComplete?: Callback) {
		if (this.conn) return;
		let start = tick();
		this.conn = RunService.Heartbeat.Connect(() => {
			const [goal, duration, from] = [this.goal, this.duration, this.from];
			if (goal === undefined || start === undefined || duration === undefined || from === undefined) return;
			const now = tick();
			const alpha = math.clamp((now - start) / duration, 0, 1);

			const eased = this.easing(alpha);

			this.onStep(from + (goal - from) * eased);
			if (alpha >= 1) {
				// if (math.round(this.current) >= goal) {
				this.onStep(goal);
				if (this.looped) {
					start = tick();
				} else {
					onComplete?.();
					this.stop();
				}
			}
		});
	}
}
