import React, { memo, useCallback, useMemo, useState } from "@rbxts/react/src";
import { UIMenuProps } from "../UIController/types";
import { useMenuScale } from "../Components/useMenuScale";
import { Anchor, GreenGradient, styledAltProps, StyledButtonAlt } from "../Components/Styling";
import { Database, findByKey, utilities } from "@yuri/universal";
import { Theme } from "../Components/Theme";
import { Text } from "../Components/Text";
import { usePlayerDataSelector } from "../Hooks/usePlayerData";
import { SaveUnitFrame } from "../Components/RarityStuff";

type buttonReturnProps<T> = {
	passedData: T;
	onClick: (pass: T) => void;
	isSelected: boolean;
};

export function SelectableButtonReturn<T>(props: buttonReturnProps<T> & Omit<styledAltProps, "onClick">) {
	return (
		<StyledButtonAlt
			textSize={UDim2.fromScale(1, 0.4)}
			BackgroundTransparency={props.isSelected ? 0.2 : 0.7}
			BackgroundColor3={props.isSelected ? Color3.fromRGB(0, 255, 0) : Theme.Colors.Black}
			{...props}
			onClick={() => props.onClick(props.passedData)}
		>
			{props.children}
		</StyledButtonAlt>
	);
}

type ActButtonProps = Omit<buttonReturnProps<number>, "passedData"> & {
	ActSaveData: GroupActSaveDataType;
};

const ActButton = memo(
	(props: ActButtonProps) => {
		const dbEntry = findByKey(Database.Acts, "actId", props.ActSaveData.actId);
		if (!dbEntry) return <></>;

		return (
			<SelectableButtonReturn
				passedData={props.ActSaveData.actId}
				onClick={props.onClick}
				Text={dbEntry.actName}
				isSelected={props.isSelected}
				// forceMaxScale={props.isSelected}
			/>
		);
	},
	(a, b) => {
		return a.isSelected === b.isSelected;
	},
);

export function PlayList(props: { children?: React.ReactNode }) {
	return (
		<scrollingframe
			key={"ScrollingFrame"}
			Active={true}
			AutomaticCanvasSize={Enum.AutomaticSize.Y}
			BackgroundTransparency={1}
			CanvasSize={new UDim2()}
			ScrollBarThickness={4}
			Size={UDim2.fromScale(1, 1)}
			VerticalScrollBarInset={Enum.ScrollBarInset.Always}
			BorderSizePixel={0}
		>
			<uigridlayout
				CellPadding={UDim2.fromScale(0, 25 / 384)}
				CellSize={UDim2.fromScale(0.9, 55 / 384)}
				FillDirectionMaxCells={1}
				HorizontalAlignment={"Center"}
			/>
			{props.children}
		</scrollingframe>
	);
}

export function PlayMenu(props: UIMenuProps) {
	const scale = useMenuScale(props.stateRequest);
	const [selectedAct, setSelectedAct] = useState<{ actId: number; actName: string }>();
	const [selectedStage, setSelectedStage] = useState<number>();

	const handleStart = useCallback(() => {}, []);

	const handleActClick = useCallback((actId: number) => {
		const dbEntry = findByKey(Database.Acts, "actId", actId);
		setSelectedAct(dbEntry);
	}, []);

	const handleStageClick = useCallback((stage: number) => {
		setSelectedStage(stage);
	}, []);

	const renderedActs = useMemo(
		() =>
			Database.Acts.map((A) => (
				<ActButton
					key={A.actId}
					isSelected={selectedAct?.actId === A.actId}
					ActSaveData={{
						actId: A.actId,
						Completed: [0, 1, 2],
					}}
					onClick={handleActClick}
				/>
			)),
		[selectedAct, handleActClick],
	);
	const renderedStages = useMemo(() => {
		const asd = utilities.arrayRange(0, 6);
		print(asd);
		return asd.map((i) => (
			<SelectableButtonReturn
				passedData={i}
				onClick={handleStageClick}
				isSelected={selectedStage === i}
				Text={`Stage: ${i}`}
			/>
		));
	}, [selectedAct, handleActClick, selectedStage, handleStageClick]);

	const playerUnits = usePlayerDataSelector((data) => data.Units);
	const equippedTeam = usePlayerDataSelector((Data) => Data.EquippedTeam);

	const renderedSlotUnits = useMemo(
		() => equippedTeam.map((U) => <SaveUnitFrame unitSaveData={findByKey(playerUnits, "uniqueId", U)!} />),
		[equippedTeam],
	);

	return (
		<frame
			key={"Frame"}
			AnchorPoint={new Vector2(0.5, 0.5)}
			BackgroundColor3={new Color3(1, 1, 1)}
			Position={UDim2.fromScale(0.5, 0.5)}
			Size={UDim2.fromScale(0.588814, 0.468398)}
		>
			<uiaspectratioconstraint AspectRatio={1.774} DominantAxis={"Width"} />
			<uiscale Scale={scale} />
			<frame
				BackgroundTransparency={1}
				key={"Info"}
				Position={UDim2.fromScale(0.47505, 0.0244157)}
				Size={UDim2.fromScale(0.510438, 0.711645)}
			>
				<imagelabel
					BackgroundTransparency={1}
					Image={"rbxassetid://86771954668565"}
					key={"img"}
					Size={UDim2.fromScale(1, 1)}
				>
					<uicorner
						key={"UICorner"}
						BottomLeftRadius={new UDim(0, 13)}
						BottomRightRadius={new UDim(0, 13)}
						TopLeftRadius={new UDim(0, 13)}
						TopRightRadius={new UDim(0, 13)}
					/>
				</imagelabel>

				<uistroke key={"UIStroke"} Thickness={4} />

				<uicorner
					key={"UICorner"}
					BottomLeftRadius={new UDim(0, 13)}
					BottomRightRadius={new UDim(0, 13)}
					TopLeftRadius={new UDim(0, 13)}
					TopRightRadius={new UDim(0, 13)}
				/>

				<frame
					AnchorPoint={new Vector2(0.5, 1)}
					BackgroundColor3={Color3.fromRGB(150, 150, 150)}
					key={"UnitSlots"}
					Position={UDim2.fromScale(0.5, 1)}
					Size={UDim2.fromScale(1, 0.234172)}
				>
					<uistroke key={"UIStroke"} Thickness={4} />

					<uicorner
						key={"UICorner"}
						BottomLeftRadius={new UDim(0, 13)}
						BottomRightRadius={new UDim(0, 13)}
						TopLeftRadius={new UDim(0, 13)}
						TopRightRadius={new UDim(0, 13)}
					/>

					<uigradient
						key={"UIGradient"}
						Color={
							new ColorSequence([
								new ColorSequenceKeypoint(0, Color3.fromRGB(168, 17, 255)),
								new ColorSequenceKeypoint(1, Color3.fromRGB(130, 0, 71)),
							])
						}
						Rotation={90}
					/>
					{renderedSlotUnits}
					<uigridlayout
						HorizontalAlignment={"Center"}
						VerticalAlignment={"Center"}
						CellSize={UDim2.fromScale(40 / 393, 40 / 72)}
					/>
				</frame>

				{selectedAct !== undefined && selectedStage !== undefined && (
					<frame
						BackgroundTransparency={1}
						key={"TextArea"}
						Position={UDim2.fromScale(0.0204499, 0.0260191)}
						Size={UDim2.fromScale(0.754601, 0.34085)}
					>
						<Text
							Text={selectedAct?.actName}
							Size={UDim2.fromScale(1, 41 / 132)}
							Position={UDim2.fromScale(0, 0)}
							TextXAlignment={"Left"}
						></Text>
						<Text
							Text={`Stage ${selectedStage}`}
							Size={UDim2.fromScale(1, 41 / 132)}
							Position={UDim2.fromScale(0, 41 / 132)}
							TextXAlignment={"Left"}
						></Text>
						<Text
							Text={`Waves: 15`}
							Size={UDim2.fromScale(1, 41 / 132)}
							Position={UDim2.fromScale(0, (41 * 2) / 132)}
							TextXAlignment={"Left"}
						></Text>
					</frame>
				)}
			</frame>

			<uigradient
				key={"UIGradient"}
				Color={
					new ColorSequence([
						new ColorSequenceKeypoint(0, Color3.fromRGB(168, 17, 255)),
						new ColorSequenceKeypoint(1, Color3.fromRGB(130, 0, 71)),
					])
				}
				Rotation={90}
			/>

			<uicorner
				key={"UICorner"}
				BottomLeftRadius={new UDim(0, 20)}
				BottomRightRadius={new UDim(0, 20)}
				TopLeftRadius={new UDim(0, 20)}
				TopRightRadius={new UDim(0, 20)}
			/>

			<uistroke key={"UIStroke"} Thickness={4} />

			<frame
				AnchorPoint={new Vector2(0.5, 1)}
				BackgroundColor3={new Color3()}
				BackgroundTransparency={0.7}
				key={"Bottom"}
				Position={UDim2.fromScale(0.5, 1)}
				Size={UDim2.fromScale(1, 0.137021)}
			>
				<uistroke key={"UIStroke"} Thickness={4} />

				<uicorner
					key={"UICorner"}
					BottomLeftRadius={new UDim(0, 20)}
					BottomRightRadius={new UDim(0, 20)}
					TopLeftRadius={new UDim(0, 20)}
					TopRightRadius={new UDim(0, 20)}
				/>

				<SelectableButtonReturn
					AnchorPoint={Anchor.Center}
					Text={"Story Stages"}
					Size={UDim2.fromScale(209 / 958, 55 / 74)}
					passedData={0}
					onClick={() => {}}
					isSelected={true}
					Position={UDim2.fromScale(0.5, 0.5)}
				></SelectableButtonReturn>
			</frame>

			<frame
				BackgroundColor3={new Color3()}
				BackgroundTransparency={0.7}
				key={"Feed"}
				Position={UDim2.fromScale(0.0136717, 0.0244157)}
				Size={UDim2.fromScale(0.441545, 0.711645)}
			>
				<uistroke key={"UIStroke"} Thickness={4} />

				<uicorner
					key={"UICorner"}
					BottomLeftRadius={new UDim(0, 13)}
					BottomRightRadius={new UDim(0, 13)}
					TopLeftRadius={new UDim(0, 13)}
					TopRightRadius={new UDim(0, 13)}
				/>

				<frame
					AnchorPoint={new Vector2(0.5, 1)}
					BackgroundColor3={new Color3()}
					BackgroundTransparency={0.7}
					key={"divider"}
					Position={UDim2.fromScale(0.5, 1)}
					Size={UDim2.fromScale(0.003, 1)}
				/>

				<frame
					AnchorPoint={new Vector2(0.5, 1)}
					BackgroundTransparency={1}
					key={"left"}
					Position={UDim2.fromScale(0.248818, 1)}
					Size={UDim2.fromScale(0.497636, 1)}
				>
					<PlayList>{renderedActs}</PlayList>
				</frame>

				<frame
					AnchorPoint={new Vector2(0.5, 1)}
					BackgroundTransparency={1}
					key={"right"}
					Position={UDim2.fromScale(0.75, 1)}
					Size={UDim2.fromScale(0.497636, 1)}
				>
					<PlayList>{renderedStages}</PlayList>
				</frame>
			</frame>

			<frame
				BackgroundTransparency={1}
				key={"ButtonArea"}
				Position={UDim2.fromScale(0.474948, 0.736061)}
				Size={UDim2.fromScale(0.51054, 0.126918)}
			>
				<StyledButtonAlt
					Text="Start"
					Size={UDim2.fromScale(208 / 489, 40 / 68)}
					AnchorPoint={Anchor.Center}
					Position={UDim2.fromScale(0.5, 0.5)}
					textSize={UDim2.fromScale(1, 0.8)}
					onClick={handleStart}
				>
					<GreenGradient />
				</StyledButtonAlt>
			</frame>
		</frame>
	);
}

export function PlayMenuRoot(props: UIMenuProps) {
	return (
		<screengui
			key={"PlayMenuRoot"}
			ResetOnSpawn={false}
			ZIndexBehavior={Enum.ZIndexBehavior.Sibling}
			IgnoreGuiInset={true}
		>
			<PlayMenu {...props} />
		</screengui>
	);
}
