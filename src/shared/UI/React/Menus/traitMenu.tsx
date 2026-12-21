import React, { useEffect } from "@rbxts/react";
import {
	Anchor,
	BlankFrame,
	DefaultGradient2,
	GoldGradient,
	LesbianGradient,
	StyledButton,
	TraitIcon,
} from "../Components/Styling";
import { YuriBanner } from "../Components/Banner";
import { SaveUnitFrame, UnitFrame, UnitViewportAlt } from "../Components/RarityStuff";
import { TweenService } from "@rbxts/services";
import Ripple from "@rbxts/ripple";
import { Animate } from "../../testAnimHelp";
import { Database, findTrait, type TraitDataType, type TraitEffectType } from "@yuri/universal";
import { Padding } from "../Components/Padding";
import { ScaledFitText, TextStroke } from "../Components/Text";
import { PlayerItem } from "../Components/PlayerInv";
import { type UIMenuProps } from "../UIController/types";
import { useMenuScale } from "../Components/useMenuScale";
import { Theme } from "../Components/Theme";

export function FadeDarkGradient({ startStop }: { startStop?: number }) {
	return (
		<uigradient
			key={"UIGradient"}
			Color={
				startStop !== undefined
					? new ColorSequence([
							new ColorSequenceKeypoint(0, Color3.fromRGB(255, 255, 255)),
							new ColorSequenceKeypoint(startStop, Color3.fromRGB(255, 255, 255)),
							new ColorSequenceKeypoint(1, Color3.fromRGB(139, 139, 139)),
						])
					: new ColorSequence([
							new ColorSequenceKeypoint(0, Color3.fromRGB(255, 255, 255)),
							new ColorSequenceKeypoint(1, Color3.fromRGB(139, 139, 139)),
						])
			}
			Rotation={90}
		/>
	);
}
const effectPercentMap = [
	["attackPercent", "ATK"],
	["cooldownPercent", "SPA"],
	["rangePercent", "Range"],
	["expPercent", "EXP"],
	["cashGenerationPercent", "Cash Generation"],
	["placementCostPercent", "Placement Cost"],
	["bossAttackPercent", "ATK When Attacking a Boss"],
	["critRatePercent", "Crit Rate"],
	["placementLimit", "sets Placement Limit to"],
] as const;

export function TraitIndexInfo({
	traitId,
	Name,
	Description,
	Icon,
	Chance,
	Rarity,
	Effect,
}: {
	traitId: Unit.Trait;
	Name: string;
	Description: string;
	Icon: string;
	Chance: number;
	Rarity: 0 | 1 | 2;
	Effect: TraitEffectType;
}) {
	const [effectMessage, setEffectMessage] = React.useState("");

	const percentTemplate = (P: number, suffix: string) => {
		const Sign = P < 0 ? "" : "+";
		return `<font color='rgb(0, 255, 0)'>${Sign}${P}%</font> ${suffix}`;
	};

	useEffect(() => {
		const validEffects = effectPercentMap.filter(([key]) => Effect[key] !== undefined);
		validEffects.forEach(([key, suffix], i, arr) => {
			const isLast: boolean = i === arr.size() - 1;
			let newMsg: string = "";
			if (key === "placementLimit") {
				newMsg = `<font color='rgb(255, 0, 0)'>sets Placement Limit to ${Effect.placementLimit}</font>`;
			} else {
				newMsg = percentTemplate(Effect[key]!, suffix);
			}
			setEffectMessage(
				(prev) => prev + `${isLast && arr.size() > 1 ? " and " : " "}${newMsg}${!isLast ? "," : ""}`,
			);
		});
	}, []);

	return (
		<frame
			AnchorPoint={new Vector2(0.5, 0.5)}
			BackgroundColor3={Color3.fromRGB(254, 254, 254)}
			key={"TraitIndexInfo"}
			Position={UDim2.fromScale(0.5, 0.5)}
			Size={UDim2.fromScale(0.889084, 0.269613)}
		>
			<uicorner key={"UICorner"} CornerRadius={new UDim(0.208333, 0)} />

			<uistroke key={"UIStroke"} StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize} Thickness={0.0416667} />

			<DefaultGradient2 />

			<frame
				BackgroundTransparency={1}
				key={"Header"}
				Position={UDim2.fromScale(0.0411523, 0.0480769)}
				Size={UDim2.fromScale(0.958848, 0.442308)}
			>
				<textlabel
					AutoLocalize={false}
					key={"TextLabel"}
					AnchorPoint={new Vector2(0, 0.5)}
					BackgroundTransparency={1}
					FontFace={Theme.Fonts.FredokaOneFace}
					Position={UDim2.fromScale(0, 0.5)}
					Size={UDim2.fromScale(0.674645, 0.717)}
					Text={Name}
					TextColor3={
						traitId === Unit.Trait.Headcanon
							? Color3.fromRGB(255, 0, 0)
							: traitId === Unit.Trait.Friendzoned
								? Color3.fromRGB(0, 255, 0)
								: traitId === Unit.Trait.Wholesome
									? Color3.fromRGB(240, 115, 179)
									: Color3.fromRGB(255, 255, 255)
					}
					TextScaled={true}
					TextStrokeColor3={new Color3(1, 1, 1)}
					TextXAlignment={Enum.TextXAlignment.Left}
				>
					<uistroke key={"UIStroke"} Thickness={2} />

					{Rarity === 1 && <GoldGradient />}
					{Rarity === 2 && <LesbianGradient />}
					{Rarity === 0 && <FadeDarkGradient startStop={traitId === Unit.Trait.Wholesome ? 0.5 : 0} />}

					<uitextsizeconstraint key={"UITextSizeConstraint"} MaxTextSize={32} />
				</textlabel>

				<textlabel
					AutoLocalize={false}
					AnchorPoint={new Vector2(1, 0.5)}
					BackgroundTransparency={1}
					FontFace={Theme.Fonts.FredokaOneFace}
					key={"TextLabel1"}
					Position={UDim2.fromScale(1, 0.5)}
					Size={UDim2.fromScale(0.325355, 0.717)}
					Text={`${Chance}%`}
					TextColor3={Color3.fromRGB(255, 255, 255)}
					TextScaled={true}
					TextStrokeColor3={new Color3(1, 1, 1)}
				>
					<uistroke key={"UIStroke"} Thickness={2} />

					{Rarity !== 2 && <GoldGradient />}
					{Rarity === 2 && <LesbianGradient />}

					<uitextsizeconstraint key={"UITextSizeConstraint"} MaxTextSize={32} />
				</textlabel>
			</frame>

			<frame
				AnchorPoint={new Vector2(0, 1)}
				BackgroundTransparency={1}
				key={"Icon"}
				Position={UDim2.fromScale(0, 1)}
				Size={UDim2.fromScale(0.248571, 0.559285)}
			>
				<TraitIcon traitId={traitId} />
			</frame>

			<textlabel
				AutoLocalize={false}
				AnchorPoint={new Vector2(1, 0.5)}
				BackgroundTransparency={1}
				FontFace={Theme.Fonts.FredokaOneFace}
				key={"Description"}
				Position={UDim2.fromScale(0.95, 0.7)}
				Size={UDim2.fromScale(0.7, 0.58)}
				Text={effectMessage || "No description available."}
				TextColor3={Color3.fromRGB(255, 255, 255)}
				TextScaled={true}
				TextStrokeColor3={new Color3(1, 1, 1)}
				RichText={true}
				TextXAlignment={"Left"}
			>
				<uistroke key={"UIStroke"} Thickness={2} />

				{/* <uigradient
					key={"UIGradient"}
					Color={
						new ColorSequence([
							new ColorSequenceKeypoint(0, new Color3(1, 1, 1)),
							new ColorSequenceKeypoint(0.432526, new Color3(1, 1, 1)),
							new ColorSequenceKeypoint(1, Color3.fromRGB(126, 126, 126)),
						])
					}
					Rotation={90}
				/> */}

				<uitextsizeconstraint key={"UITextSizeConstraint"} MaxTextSize={21} />
			</textlabel>

			<uiaspectratioconstraint key={"UIAspectRatioConstraint"} AspectRatio={2.25} />
		</frame>
	);
}

function TraitBar({ traitId }: { traitId: Unit.Trait }) {
	const [traitName, setTraitName] = React.useState("");
	const [Rarity, setRarity] = React.useState<Unit.Rarity>(Unit.Rarity.None);

	useEffect(() => {
		const dbTrait = findTrait(traitId);
		if (!dbTrait) return;
		setTraitName(dbTrait.name);
		setRarity(dbTrait.rarity);
	}, [traitId]);
	// }, []);

	return (
		<BlankFrame
			Size={UDim2.fromScale(222 / 245, 42 / 56)}
			Position={UDim2.fromScale(0.5, 0.5)}
			AnchorPoint={Anchor.Center}
			BackgroundTransparency={1}
		>
			<uilistlayout
				FillDirection={"Horizontal"}
				SortOrder={"LayoutOrder"}
				HorizontalAlignment={"Center"}
				VerticalAlignment={"Center"}
			/>
			<frame BackgroundTransparency={1} Size={UDim2.fromScale(49 / 222, 1)}>
				<TraitIcon traitId={traitId} />
			</frame>
			<ScaledFitText
				BackgroundTransparency={1}
				FontFace={Theme.Fonts.FredokaOneFace}
				Text={traitName}
				TextSize={28}
				TextColor3={
					traitId === Unit.Trait.Headcanon
						? Color3.fromRGB(255, 0, 0)
						: traitId === Unit.Trait.Friendzoned
							? Color3.fromRGB(0, 255, 0)
							: traitId === Unit.Trait.Wholesome
								? Color3.fromRGB(240, 115, 179)
								: Color3.fromRGB(255, 255, 255)
				}
				// TextScaled={true}
			>
				{Rarity === 1 && <GoldGradient />}
				{Rarity === 2 && <LesbianGradient />}
				{Rarity === 0 && <FadeDarkGradient startStop={traitId === Unit.Trait.Wholesome ? 0.5 : 0} />}
				<TextStroke fontSize={28} Thickness={2} />
			</ScaledFitText>
		</BlankFrame>
	);
}

const STARTX = 1;
export function TraitMenu(props: { unitSaveData: UnitSaveDataType } & UIMenuProps) {
	const [indexOpen, setIndexOpen] = React.useState(false);
	const [indexPosX, setIndexPosX] = React.useState(STARTX);
	const [indexTransparency, setIndexTransparency] = React.useState(1);

	const [randomTraits, setRandomTraits] = React.useState<Unit.Trait[]>([]); // for the ui anim
	const [rolledTrait, setRolledTrait] = React.useState<Unit.Trait | undefined>();

	useEffect(() => {
		const positionTween = new Animate({ initialDuration: 0.3, initialState: indexPosX }, (v) => setIndexPosX(v));
		const transparencyTween = new Animate({ initialDuration: 0.3, initialState: indexTransparency }, (v) =>
			setIndexTransparency(v),
		);
		if (indexOpen) {
			transparencyTween.to(0);
			positionTween.to(1.36);
		} else {
			transparencyTween.to(1);
			positionTween.to(STARTX);
		}
		return () => {
			positionTween.stop();
			transparencyTween.stop();
		};
	}, [indexOpen]);

	const rollRandomTraits = () => {
		const randomTraits: Unit.Trait[] = [];
		for (let i = 0; i < 50; i++) {
			const randomTrait = Database.Traits[math.floor(math.random() * Database.Traits.size())];
			randomTraits.push(randomTrait.traitId);
		}
		setRandomTraits(randomTraits);
	};
	const scale = useMenuScale(props.stateRequest);

	return (
		<frame
			key={"Frame"}
			AnchorPoint={new Vector2(0.5, 0.5)}
			BackgroundTransparency={1}
			Position={UDim2.fromScale(0.5, 0.5)}
			Size={UDim2.fromScale(0.455882, 0.334158)}
		>
			<uiscale Scale={scale} />
			<StyledButton
				BackgroundTransparency={1}
				Image={"rbxassetid://82332372680731"}
				key={"Close"}
				Position={UDim2.fromScale(0.890323, 0.037037)}
				Size={UDim2.fromScale(0.0772369, 0.147799)}
				useStyling={"none"}
				onClick={props.Close}
			></StyledButton>

			<YuriBanner Text={"TRAITS"} />

			<imagelabel
				BackgroundTransparency={1}
				Image={"rbxassetid://119301947775008"}
				key={"bg"}
				Size={UDim2.fromScale(1, 1)}
				ZIndex={0}
			/>

			<frame
				BackgroundTransparency={1}
				key={"Content"}
				Position={UDim2.fromScale(0.110968, 0.274074)}
				Size={UDim2.fromScale(0.782581, 0.37037)}
			>
				<uilistlayout
					key={"UIListLayout"}
					FillDirection={Enum.FillDirection.Horizontal}
					HorizontalAlignment={Enum.HorizontalAlignment.Center}
					Padding={new UDim(0, 25)}
					SortOrder={Enum.SortOrder.LayoutOrder}
					VerticalAlignment={Enum.VerticalAlignment.Center}
				/>
				<frame
					BackgroundTransparency={1}
					LayoutOrder={1}
					key={"Middle"}
					Position={UDim2.fromScale(0.295136, 0.00333333)}
					Size={UDim2.fromScale(0.403957, 0.793333)}
				>
					<frame
						key={"Trait Holder"}
						AnchorPoint={new Vector2(0.5, 0.5)}
						BackgroundColor3={new Color3()}
						BackgroundTransparency={0.7}
						Position={UDim2.fromScale(0.5, 0.764706)}
						Size={UDim2.fromScale(1, 0.470588)}
					>
						<uicorner key={"UICorner"} CornerRadius={new UDim(0.214286, 0)} />
						<uistroke
							key={"UIStroke"}
							StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
							Thickness={0.107}
						/>
						{randomTraits.size() > 0 && <TraitBar traitId={randomTraits[0]} />}
					</frame>

					<textlabel
						AutoLocalize={false}
						key={"TextLabel"}
						AnchorPoint={new Vector2(0.5, 0.5)}
						BackgroundTransparency={1}
						FontFace={Theme.Fonts.FredokaOneFace}
						Position={UDim2.fromScale(0.5, 0.210084)}
						Size={UDim2.fromScale(0.816327, 0.420168)}
						Text={"TRAIT"}
						TextColor3={new Color3(1, 1, 1)}
						TextScaled={true}
					>
						<uistroke
							key={"UIStroke"}
							StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
							Thickness={0.08}
						/>
					</textlabel>
				</frame>

				<frame BackgroundTransparency={1} key={"Left"} Size={UDim2.fromScale(0.247321, 1)}>
					<SaveUnitFrame unitSaveData={props.unitSaveData} shouldAnimate={true}></SaveUnitFrame>
				</frame>

				<frame
					BackgroundTransparency={1}
					LayoutOrder={2}
					key={"Right"}
					Position={UDim2.fromScale(0.763809, 0)}
					Size={UDim2.fromScale(0.247321, 1)}
				>
					<frame
						AnchorPoint={new Vector2(0.5, 0.5)}
						BackgroundTransparency={1}
						LayoutOrder={2}
						key={"Right"}
						Position={UDim2.fromScale(0.5, 0.5)}
						Size={UDim2.fromScale(0.826667, 0.826667)}
					>
						<PlayerItem itemId={Yuri.Item.Enum.Reroll} />
						{/* <frame
							AnchorPoint={new Vector2(0.5, 0.5)}
							BackgroundTransparency={1}
							key={"RarityContainer"}
							Position={UDim2.fromScale(0.5, 0.5)}
							Size={UDim2.fromScale(1, 1)}
						>
							<uiaspectratioconstraint
								key={"UIAspectRatioConstraint"}
								AspectType={Enum.AspectType.ScaleWithParentSize}
							/>

							<frame
								AnchorPoint={new Vector2(0.5, 0.5)}
								BackgroundColor3={new Color3()}
								key={"Border"}
								Position={UDim2.fromScale(0.5, 0.5)}
								Size={UDim2.fromScale(1.01, 1.02)}
								ZIndex={0}
							>
								<uicorner key={"UICorner"} CornerRadius={new UDim(0.05, 0)} />
							</frame>

							<imagelabel
								AnchorPoint={new Vector2(0.5, 0.5)}
								BackgroundTransparency={1}
								ClipsDescendants={true}
								Image={"rbxassetid://140699965276944"}
								key={"Inner"}
								Position={UDim2.fromScale(0.5, 0.5)}
								ScaleType={Enum.ScaleType.Fit}
								Size={UDim2.fromScale(0.921, 0.921)}
							/>

							<imagelabel
								AnchorPoint={new Vector2(0.5, 0.5)}
								BackgroundTransparency={1}
								Image={"rbxassetid://100951302643002"}
								key={"Outer"}
								Position={UDim2.fromScale(0.5, 0.5)}
								ScaleType={Enum.ScaleType.Fit}
								Size={UDim2.fromScale(0.975, 0.975)}
							>
								<uicorner key={"UICorner"} CornerRadius={new UDim(0.05, 0)} />
							</imagelabel>
						</frame> */}
					</frame>
				</frame>
			</frame>

			<canvasgroup
				ZIndex={-1}
				key={"CanvasGroupIndex"}
				GroupTransparency={indexTransparency}
				AnchorPoint={new Vector2(1, 0.5)}
				Position={UDim2.fromScale(indexPosX, 0.5)}
				Size={UDim2.fromScale(0.35096774193548387096774193548387, 1.0518518518518518518518518518519)}
				BackgroundTransparency={1}
				BorderSizePixel={0}
			>
				<frame
					// ZIndex={-1}
					AnchorPoint={new Vector2(0.5, 0.5)}
					BackgroundColor3={Color3.fromRGB(176, 176, 176)}
					ClipsDescendants={true}
					key={"Index"}
					Position={UDim2.fromScale(0.5, 0.5)}
					Size={UDim2.fromScale(0.95588235294117647058823529411765, 0.95305164319248826291079812206573)}
				>
					<uicorner key={"UICorner"} CornerRadius={new UDim(0.0461538, 0)} />

					<uistroke
						key={"UIStroke"}
						StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
						Thickness={0.0192308}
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

					<uiaspectratioconstraint key={"UIAspectRatioConstraint"} AspectRatio={0.641975} />

					<scrollingframe
						key={"ScrollingFrame"}
						AnchorPoint={new Vector2(0.5, 0.5)}
						BackgroundTransparency={1}
						ClipsDescendants={false}
						Position={UDim2.fromScale(0.5, 0.5)}
						BorderSizePixel={0}
						ScrollBarImageColor3={Color3.fromRGB(180, 180, 180)}
						ScrollBarThickness={3}
						ScrollingDirection={Enum.ScrollingDirection.Y}
						Size={UDim2.fromScale(1, 0.94321)}
						AutomaticCanvasSize={Enum.AutomaticSize.Y}
						VerticalScrollBarInset={Enum.ScrollBarInset.Always}
						CanvasSize={new UDim2(0, 0, 0, 0)}
					>
						<uilistlayout
							key={"UIListLayout"}
							HorizontalAlignment={Enum.HorizontalAlignment.Center}
							SortOrder={Enum.SortOrder.LayoutOrder}
							VerticalFlex={"SpaceBetween"}
						/>
						{/* <Padding Y={15} /> */}
						{Database.Traits.map((T, i, arr) => (
							<>
								<TraitIndexInfo
									traitId={T.traitId}
									Name={T.name}
									Description={""}
									Icon={T.iconPath}
									Chance={T.chancePercent}
									Rarity={T.rarity}
									Effect={T.effect}
								/>
								{i < arr.size() - 1 && <Padding Y={15} />}
							</>
						))}
					</scrollingframe>
				</frame>
			</canvasgroup>

			<uiaspectratioconstraint key={"UIAspectRatioConstraint"} AspectRatio={1.91358} />

			<frame
				AnchorPoint={new Vector2(0.5, 0.5)}
				BackgroundTransparency={1}
				key={"Buttons"}
				Position={UDim2.fromScale(0.5, 0.8)}
				Size={UDim2.fromScale(0.782872, 0.136499)}
			>
				<StyledButton
					Size={UDim2.fromScale(0.2715, 0.710574)}
					Text={"Filter"}
					LayoutOrder={0}
					AspectRatio={4.19047619048}
					BackgroundColor3={Color3.fromRGB(255, 23, 185)}
					hoverGrowAmount={10}
					shrinkAmount={3}
					cornerRadius={new UDim(0, 15)}
					strokeThickness={0.087}
					useScaledStroke={true}
					textSize={UDim2.fromScale(1, 0.8)}
					textStrokeThickness={0.087}
					useScaledTextStroke={true}
					useStyling={"manual"}
				>
					<FadeDarkGradient />
				</StyledButton>

				<StyledButton
					Size={UDim2.fromScale(0.2715, 0.710574)}
					Text={"Index"}
					LayoutOrder={2}
					AspectRatio={4.19047619048}
					BackgroundColor3={Color3.fromRGB(3, 221, 255)}
					hoverGrowAmount={10}
					shrinkAmount={3}
					cornerRadius={new UDim(0, 15)}
					strokeThickness={0.087}
					useScaledStroke={true}
					textSize={UDim2.fromScale(1, 0.8)}
					textStrokeThickness={0.087}
					useScaledTextStroke={true}
					useStyling={"manual"}
					onClick={() => {
						setIndexOpen((prev) => !prev);
						print("Index Open:", indexOpen);
					}}
				>
					<FadeDarkGradient />
				</StyledButton>

				<StyledButton
					Size={UDim2.fromScale(0.382085, 1)}
					Text={"Roll"}
					AspectRatio={4.19047619048}
					BackgroundColor3={Color3.fromHex("35F100")}
					hoverGrowAmount={10}
					shrinkAmount={3}
					cornerRadius={new UDim(0, 15)}
					strokeThickness={0.087}
					useScaledStroke={true}
					textSize={UDim2.fromScale(1, 0.8)}
					textStrokeThickness={0.087}
					useScaledTextStroke={true}
					useStyling={"manual"}
					onClick={rollRandomTraits}
				>
					<FadeDarkGradient />
				</StyledButton>

				<uilistlayout
					key={"UIListLayout"}
					FillDirection={Enum.FillDirection.Horizontal}
					HorizontalAlignment={Enum.HorizontalAlignment.Center}
					Padding={new UDim(0.0330033, 0)}
					SortOrder={Enum.SortOrder.LayoutOrder}
					VerticalAlignment={Enum.VerticalAlignment.Bottom}
				/>
			</frame>
		</frame>
	);
}

export function TraitMenuRoot(props: UIMenuProps) {
	return (
		<screengui
			key={"TraitMenuRoot"}
			ResetOnSpawn={false}
			ZIndexBehavior={Enum.ZIndexBehavior.Sibling}
			IgnoreGuiInset={true}
		>
			<TraitMenu
				unitSaveData={{
					unitId: 0,
					uniqueId: "",
					unitLevel: 0,
					Trait: Unit.Trait.None,
					unitExp: 0,
					obtainedAt: 0,
				}}
				{...props}
			/>
		</screengui>
	);
}
