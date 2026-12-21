import Object from "@rbxts/object-utils";

export interface DiffResult<T> {
	added: T[];
	removed: T[];
	modified: Array<{
		before: T;
		after: T;
	}>;
}

export function diffBy<T extends defined, K>(
	previous: readonly T[],
	current: readonly T[],
	getKey: (value: T) => K,
	equals: (a: T, b: T) => boolean,
): DiffResult<T> {
	const previousMap = new Map(previous.map((v) => [getKey(v), v]));
	const currentMap = new Map(current.map((v) => [getKey(v), v]));

	const added: T[] = [];
	const removed: T[] = [];
	const modified: Array<{ before: T; after: T }> = [];

	for (const value of current) {
		const key = getKey(value);
		const oldValue = previousMap.get(key);

		if (oldValue === undefined) {
			added.push(value);
		} else if (!equals(oldValue, value)) {
			modified.push({
				before: oldValue,
				after: value,
			});
		}
	}

	for (const value of previous) {
		const key = getKey(value);

		if (!currentMap.has(key)) {
			removed.push(value);
		}
	}

	return {
		added,
		removed,
		modified,
	};
}
