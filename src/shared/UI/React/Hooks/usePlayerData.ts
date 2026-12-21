import Object from "@rbxts/object-utils";
import { useState, useEffect, useRef } from "@rbxts/react";
import { RunService } from "@rbxts/services";
import Signal from "@rbxts/signal";
import { Services, getClientRemote, ALL_DATA } from "@yuri/universal";
import { Environment } from "@rbxts/ui-labs";

const testDataChanged = new Signal<(data: Yuri.Player.SaveData) => void>();
let testData = table.clone(ALL_DATA);

// Simple shallow equality check for arrays and objects
function areEqual(a: unknown, b: unknown): boolean {
	if (a === b) return true;
	if (typeOf(a) !== "table" || typeOf(b) !== "table") return false;

	const ta = a as Record<string, unknown>;
	const tb = b as Record<string, unknown>;

	let keysA = 0;
	for (const [k, v] of Object.entries(ta)) {
		keysA++;
		if (tb[k as string] !== v) return false;
	}

	let keysB = 0;
	for (const [] of Object.entries(tb)) keysB++;

	return keysA === keysB;
}

export function updateTestPlayerData(callback: (data: Yuri.Player.SaveData) => void) {
	if (!Environment.IsStory()) return;

	callback(testData);
	testDataChanged.Fire(testData);
}

export function resetTestPlayerData() {
	if (!Environment.IsStory()) return;

	testData = table.clone(ALL_DATA);
	testDataChanged.Fire(testData);
}

/**
 * A custom hook that listens for player data updates and provides the current player data.
 * Falls back to TEST_DATA if the game is not running (e.g. storybooks).
 * @returns The current player data.
 */
export function usePlayerData() {
	const [playerData, setPlayerData] = useState<Yuri.Player.SaveData>(testData);

	useEffect(() => {
		let conn: RBXScriptConnection | undefined;
		let testConn: RBXScriptConnection | undefined;

		if (!Environment.IsStory()) {
			try {
				conn = getClientRemote("playerDataUpdated").Connect((data) => {
					setPlayerData(data);
				});

				const saveService = Services.Get("save");
				const myData = saveService.getPlayerData();

				if (myData) {
					setPlayerData(myData);
				}
			} catch (err) {
				warn("[usePlayerData] Failed to initialize player data:", err);
			}
		} else {
			setPlayerData(testData);

			testConn = testDataChanged.Connect((data) => {
				setPlayerData(data);
			});
		}

		return () => {
			conn?.Disconnect();
			testConn?.Disconnect();
		};
	}, []);

	return playerData;
}

/**
 * A custom hook that listens for player data updates and provides a selected slice of player data.
 * This helps prevent unnecessary re-renders when unrelated parts of player data change.
 * @param selector A function that takes the player data and returns the desired slice.
 * @returns The selected slice of player data.
 */
export function usePlayerDataSelector<T>(selector: (data: Yuri.Player.SaveData) => T): T {
	const [selection, setSelection] = useState<T>(() => selector(testData));
	const lastSelection = useRef<T>(selection);

	useEffect(() => {
		let conn: RBXScriptConnection | undefined;
		let testConn: RBXScriptConnection | undefined;

		const updateSelection = (data: Yuri.Player.SaveData) => {
			const nextSelection = selector(data);
			if (!areEqual(lastSelection.current, nextSelection)) {
				lastSelection.current = nextSelection;
				setSelection(nextSelection);
			}
		};

		if (!Environment.IsStory()) {
			try {
				conn = getClientRemote("playerDataUpdated").Connect(updateSelection);

				const saveService = Services.Get("save");
				const myData = saveService.getPlayerData();

				if (myData) {
					updateSelection(myData);
				}
			} catch (err) {
				warn("[usePlayerDataSelector] Failed to initialize player data:", err);
			}
		} else {
			updateSelection(testData);

			testConn = testDataChanged.Connect(updateSelection);
		}

		return () => {
			conn?.Disconnect();
			testConn?.Disconnect();
		};
	}, [selector]);

	return selection;
}
