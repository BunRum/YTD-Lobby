import Signal from "@rbxts/signal";
import { MenuValues } from "./UI/React/Components/Enum";

enum ZoneTypeEnum {
	Entered = "Entered",
	Left = "Left",
}
type zoneTypeNames = keyof typeof ZoneTypeEnum;

export const validZones = ["Play", "Summon", "Traits", "Evolve"] as const satisfies readonly MenuValues[];
export type zoneNames = (typeof validZones)[number];
type zoneSignalType = Signal<(zoneName: zoneNames, type: ZoneTypeEnum) => void>;
const ZoneSignal: zoneSignalType = new Signal();

export function enteredZone(zoneName: zoneNames) {
	print("enter zone");
	ZoneSignal.Fire(zoneName, ZoneTypeEnum.Entered);
}

export function leftZone(zoneName: zoneNames) {
	print("left zone");
	ZoneSignal.Fire(zoneName, ZoneTypeEnum.Left);
}

export function onZone(zoneName: zoneNames, zoneType: zoneTypeNames, callback: Callback) {
	return ZoneSignal.Connect((signalZoneName, signalZoneType) => {
		if (signalZoneName === zoneName && signalZoneType === ZoneTypeEnum[zoneType]) {
			print("a zone thing just happened for ", zoneName);
			callback();
		}
	});
}

export function onAnyZoneType(zoneType: zoneTypeNames, callback: (zoneName: zoneNames) => void) {
	return ZoneSignal.Connect((signalZoneName, signalZoneType) => {
		print(signalZoneType, signalZoneName);
		if (signalZoneType !== ZoneTypeEnum[zoneType]) return;

		callback(signalZoneName);
	});
}
