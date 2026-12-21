import React, { createContext, useCallback, useContext, useMemo, useState } from "@rbxts/react/src";
import { Services, ALL_DATA } from "@yuri/universal";
import { Environment } from "@rbxts/ui-labs/src";
import { ClickableUnit } from "../Components/RarityStuff";

export type PickerOption = {
	Unit_uniqueId: string;
};

export type PickerContextType = () => Promise<UnitSaveDataType>;
export const PickerContext = createContext<PickerContextType | undefined>(undefined);

export function useUnitPicker(): PickerContextType {
	const context = useContext(PickerContext);

	if (!context) {
		error("usePicker must be used inside PickerProvider");
	}

	return context;
}

type PickerRequest = {
	options: UnitSaveDataType[];
	resolve: (option: UnitSaveDataType) => void;
};

export function PickerProvider(props: React.PropsWithChildren) {
	const [request, setRequest] = useState<PickerRequest>();

	const getUnits = useCallback<() => UnitSaveDataType[]>(() => {
		if (!Environment.IsStory()) {
			const saveService = Services.Get("save");
			const myData = saveService.getPlayerData();
			return myData.Units;
		} else {
			return ALL_DATA.Units;
		}
	}, []);

	const openPicker = () => {
		return new Promise<UnitSaveDataType>((resolve) => {
			setRequest({
				options: getUnits(),
				resolve,
			});
		});
	};

	const handleUnitClick = useCallback(
		(UnitSave: UnitSaveDataType) => {
			request?.resolve(UnitSave);
			setRequest(undefined);
		},
		[request],
	);

	const renderedUnits = useMemo(() => {
		if (!request) return undefined;
		return request.options.map((UnitSave, index) => (
			<ClickableUnit
				key={UnitSave.uniqueId}
				unitSave={UnitSave}
				isEquipped={false}
				isSelected={false}
				onClick={handleUnitClick}
			/>
		));
	}, [request]);

	return (
		<PickerContext.Provider value={openPicker}>
			{props.children}

			{request !== undefined && (
				<scrollingframe
					AnchorPoint={new Vector2(0.5, 0.5)}
					AutomaticCanvasSize={Enum.AutomaticSize.Y}
					BackgroundTransparency={1}
					CanvasSize={new UDim2()}
					key={"List"}
					Position={UDim2.fromScale(0.5, 0.5)}
					ScrollBarThickness={0}
					Selectable={false}
					Size={UDim2.fromScale(500 / 1920, 300 / 1080)}
				>
					<uigridlayout
						key={"UIGridLayout"}
						CellSize={UDim2.fromScale(75 / 415, 75 / 267)}
						FillDirectionMaxCells={5}
						SortOrder={Enum.SortOrder.LayoutOrder}
						HorizontalAlignment={"Left"}
					/>
					{renderedUnits}
				</scrollingframe>
			)}
		</PickerContext.Provider>
	);
}
