// import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from "@rbxts/react";
// import { UIMenuProps } from "../UIController/types";
// import {
// 	Anchor,
// 	BlankFrame,
// 	DefaultGradient2,
// 	FadeLightGradient,
// 	StyledButtonAlt,
// 	StyledWindow,
// } from "../Components/Styling";
// import { useMenuScale } from "../Components/useMenuScale";
// import { Theme } from "../Components/Theme";
// import { LobbyRemotes, SummonUnitEnum } from "shared/Networking/remotes";
// import { RunService, UserInputService } from "@rbxts/services";
// import { Make, Modify } from "@rbxts/altmake/out";
// import { CharacterClass, findUnit, Mappings, Services } from "@yuri/universal";
// import { ActiveBanner } from "server/BannerSystem/BannerShared";
// import { FadeDarkGradient } from "./traitMenu";
// import Log from "@rbxts/log/out";
// import { Text } from "../Components/Text";
// import { ContentProvider } from "@rbxts/services";
// import { Environment } from "@rbxts/ui-labs/src";
// import { UnitService } from "@yuri/universal/out/services/unitService";
// import { getUnitFromPool, returUnitToPool } from "shared/UnitParking";
// import { MakeUnitCamera, UNIT_VIEWPORT_CAMERA_DISTANCE, UNIT_VIEWPORT_CAMERA_FOV } from "shared/UI/NonReact/Components/UnitFrame";
// import { UnitModel, UnitFrame } from "../Components/RarityStuff";

// export async function preloadBannerAssets(unitIds: number[]) {
// 	const assetsToLoad: Instance[] = [];

// 	for (const id of unitIds) {
// 		const tempStorage: CharacterClass[] = [];

// 		// 1. Pull 10 instances simultaneously to force the pool to clone new ones
// 		for (let i = 0; i < 10; i++) {
// 			try {
// 				const char = getUnitFromPool(id);
// 				if (char?.Instance) {
// 					if (i === 0) {
// 						assetsToLoad.push(char.Instance);
// 					}
// 					tempStorage.push(char);
// 				}
// 			} catch (err) {}
// 		}

// 		// 2. Return all 10 distinct instances back to the pool
// 		for (const char of tempStorage) {
// 			returUnitToPool(id, char);
// 		}
// 	}

// 	if (assetsToLoad.size() > 0) {
// 		task.spawn(() => {
// 			ContentProvider.PreloadAsync(assetsToLoad);
// 		});
// 	}
// }

// function BannerTimer({ endsAt }: { endsAt?: number }) {
// 	const [timeRemaining, setTimeRemaining] = useState(endsAt ? math.max(0, endsAt - os.time()) : 0);

// 	useEffect(() => {
// 		const thread = task.spawn(() => {
// 			while (true) {
// 				task.wait(1);
// 				setTimeRemaining(endsAt ? math.max(0, endsAt - os.time()) : 0);
// 			}
// 		});
// 		return () => task.cancel(thread);
// 	}, [endsAt]);

// 	return (
// 		<Text
// 			AnchorPoint={new Vector2(0.5, 0)}
// 			key={"Time"}
// 			Position={UDim2.fromScale(0.5, 0.537037)}
// 			Size={UDim2.fromScale(0.842391, 0.314815)}
// 			Text={formatTime(timeRemaining)}
// 		>
// 			<uistroke StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize} Thickness={0.235294} />
// 			<uitextsizeconstraint MaxTextSize={17} />
// 		</Text>
// 	);
// }

// const MENU_SIZE = new Vector2(1100, 583);

// const SIDE_UNIT_SIZE_Y = 0.9;

// interface FeaturedUnitsProps {
// 	banner?: BannerType;
// 	mainCamRef: React.MutableRefObject<Camera>;
// 	sideCamRef: React.MutableRefObject<Camera>;
// }

// interface SummonButtonProps {
// 	title: string;
// 	pityText: string;
// 	pityProgress: number;
// 	frameProps?: React.InstanceProps<Frame>;
// 	onClick?: () => void;
// }
// const SummonButton = memo((props: SummonButtonProps) => {
// 	return (
// 		<frame
// 			AnchorPoint={new Vector2(0.5, 0.5)}
// 			BackgroundTransparency={1}
// 			Size={UDim2.fromScale(0.488327, 1)}
// 			{...props.frameProps}
// 		>
// 			<StyledButtonAlt
// 				AnchorPoint={new Vector2(0.5, 0.5)}
// 				Text={props.title}
// 				Position={UDim2.fromScale(0.5, 0.295699)}
// 				Size={UDim2.fromScale(0.956175, 0.591398)}
// 				BackgroundColor3={Color3.fromRGB(255, 255, 255)}
// 				onClick={props.onClick}
// 				useStyling={"manual"}
// 				strokeThickness={3 / 44}
// 				textStrokeThickness={0.1}
// 				useScaledStroke={true}
// 				useScaledTextStroke={true}
// 			>
// 				<FadeLightGradient Color={Color3.fromRGB(255, 0, 140)} LightAmount={0.46} />
// 			</StyledButtonAlt>

// 			<frame
// 				AnchorPoint={new Vector2(0.5, 0)}
// 				BackgroundTransparency={1}
// 				Position={UDim2.fromScale(0.5, 0.752688)}
// 				Size={UDim2.fromScale(1, 0.247312)}
// 			>
// 				<PityBar progress={props.pityProgress} text={props.pityText} />
// 			</frame>
// 		</frame>
// 	);
// });
// function PityMarks() {
// 	return (
// 		<frame
// 			AnchorPoint={new Vector2(0.5, 0.5)}
// 			BackgroundTransparency={1}
// 			Position={UDim2.fromScale(0.5, 0.5)}
// 			Size={UDim2.fromScale(0.990876, 1)}
// 			ZIndex={2}
// 		>
// 			{[0.254144, 0.5, 0.745856].map((position, i) => (
// 				<frame
// 					key={`Mark${i}`}
// 					AnchorPoint={new Vector2(0.5, 0.5)}
// 					BackgroundColor3={new Color3()}
// 					BorderSizePixel={0}
// 					Position={UDim2.fromScale(position, 0.5)}
// 					Size={UDim2.fromScale(0.00464645, 1)}
// 					ZIndex={2}
// 				/>
// 			))}
// 		</frame>
// 	);
// }
// interface PityBarProps {
// 	progress: number; // 0-100
// 	text: string;
// }
// const PityBar = memo((props: PityBarProps) => {
// 	return (
// 		<frame
// 			AnchorPoint={new Vector2(0.5, 0)}
// 			Position={UDim2.fromScale(0.5, 0)}
// 			BackgroundTransparency={1}
// 			Size={UDim2.fromScale(1, 1)}
// 		>
// 			<frame BackgroundColor3={new Color3()} Size={UDim2.fromScale(1, 1)}>
// 				<uicorner
// 					BottomLeftRadius={new UDim(0.526316, 0)}
// 					BottomRightRadius={new UDim(0.526316, 0)}
// 					TopLeftRadius={new UDim(0.526316, 0)}
// 					TopRightRadius={new UDim(0.526316, 0)}
// 				/>

// 				<uistroke
// 					Color={Color3.fromRGB(178, 62, 228)}
// 					StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
// 					Thickness={0.079}
// 					Transparency={0.25}
// 				/>

// 				<frame
// 					AnchorPoint={new Vector2(0.5, 0.5)}
// 					BackgroundColor3={Color3.fromRGB(41, 41, 42)}
// 					ClipsDescendants
// 					Position={UDim2.fromScale(0.5, 0.5)}
// 					Size={UDim2.fromScale(0.990876, 0.736842)}
// 				>
// 					<frame
// 						AnchorPoint={new Vector2(0, 0.5)}
// 						BackgroundColor3={Color3.fromRGB(197, 69, 253)}
// 						Position={UDim2.fromScale(0, 0.5)}
// 						Size={UDim2.fromScale(math.clamp(props.progress / 100, 0, 1), 1)}
// 					>
// 						<uicorner
// 							BottomLeftRadius={new UDim(0.714, 0)}
// 							BottomRightRadius={new UDim(0.714, 0)}
// 							TopLeftRadius={new UDim(0.714, 0)}
// 							TopRightRadius={new UDim(0.714, 0)}
// 						/>

// 						<uigradient
// 							Color={
// 								new ColorSequence([
// 									new ColorSequenceKeypoint(0, new Color3(1, 1, 1)),
// 									new ColorSequenceKeypoint(1, new Color3(1, 1, 1)),
// 								])
// 							}
// 							Rotation={90}
// 						/>
// 					</frame>

// 					<uicorner
// 						BottomLeftRadius={new UDim(0.714286, 0)}
// 						BottomRightRadius={new UDim(0.714286, 0)}
// 						TopLeftRadius={new UDim(0.714286, 0)}
// 						TopRightRadius={new UDim(0.714286, 0)}
// 					/>

// 					<PityMarks />

// 					<Text
// 						AnchorPoint={new Vector2(0.5, 0.5)}
// 						Position={UDim2.fromScale(0.5, 0.5)}
// 						Size={UDim2.fromScale(0.990876, 0.868421)}
// 						Text={props.text}
// 						ZIndex={3}
// 					>
// 						<uistroke StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize} Thickness={0.14} />

// 						<uitextsizeconstraint MaxTextSize={14} />
// 					</Text>
// 				</frame>
// 			</frame>
// 		</frame>
// 	);
// });
// function UnitLabels(props: { position: UDim2; size: UDim2; unitId: number }) {
// 	const foundUnit = findUnit(props.unitId);

// 	if (!foundUnit) return <></>;

// 	const unitName = foundUnit.Name;
// 	const unitRarity = foundUnit.Rarity;

// 	return (
// 		<frame
// 			AnchorPoint={new Vector2(0.5, 0)}
// 			BackgroundTransparency={1}
// 			Position={props.position}
// 			Size={props.size}
// 			ZIndex={2}
// 		>
// 			<Text
// 				Position={UDim2.fromScale(0.5, 0.7603)}
// 				Size={UDim2.fromScale(0.866359, 0.17603)}
// 				Text={unitName}
// 				AnchorPoint={new Vector2(0.5, 1)}
// 			>
// 				<uistroke StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize} Thickness={0.085106} />
// 				<uitextsizeconstraint MaxTextSize={44} />
// 			</Text>

// 			<Text
// 				Position={UDim2.fromScale(0.5, 0.970037)}
// 				Size={UDim2.fromScale(0.483871, 0.17603)}
// 				Text={Mappings.rarityNames[unitRarity]}
// 				AnchorPoint={new Vector2(0.5, 1)}
// 			>
// 				<uistroke StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize} Thickness={0.085106} />
// 				<uitextsizeconstraint MaxTextSize={42} />
// 			</Text>
// 		</frame>
// 	);
// }
// function formatTime(seconds: number) {
// 	const hours = math.floor(seconds / 3600);
// 	const minutes = math.floor((seconds % 3600) / 60);
// 	const secs = seconds % 60;

// 	return string.format("%02d:%02d:%02d", hours, minutes, secs);
// }

// const FeaturedUnits = memo(({ banner: mainBanner, mainCamRef, sideCamRef }: FeaturedUnitsProps) => {
// 	if (!mainBanner) return <></>;
// 	const [left, middle, right] = mainBanner.UnitPool.Featured;

// 	if (left === undefined || middle === undefined || right === undefined) {
// 		return <></>;
// 	}

// 	return (
// 		<>
// 			<frame
// 				AnchorPoint={new Vector2(0.5, 0.5)}
// 				BackgroundTransparency={1}
// 				key={"MiddleUnit"}
// 				Position={UDim2.fromScale(0.5, 0.5)}
// 				Size={UDim2.fromScale(0.227225, 1)}
// 				ZIndex={2}
// 			>
// 				<UnitModel
// 					unitId={middle}
// 					viewportProps={{
// 						AnchorPoint: new Vector2(0.5, 0.5),
// 						Position: UDim2.fromScale(0.5, 0.5),
// 						Size: UDim2.fromScale(2, 1),
// 						ZIndex: 2,
// 					}}
// 					cameraRef={mainCamRef}
// 				/>
// 			</frame>

// 			<frame
// 				AnchorPoint={new Vector2(0.5, 0)}
// 				BackgroundTransparency={1}
// 				key={"LeftUnit"}
// 				Position={UDim2.fromScale(0.257068, 0)}
// 				Size={UDim2.fromScale(0.227225, SIDE_UNIT_SIZE_Y)}
// 			>
// 				<UnitModel
// 					unitId={left}
// 					viewportProps={{
// 						AnchorPoint: new Vector2(0.5, 0),
// 						Position: UDim2.fromScale(0.5, 0),
// 						Size: UDim2.fromScale(2, 1.11),
// 					}}
// 					cameraRef={sideCamRef}
// 				/>
// 			</frame>

// 			<frame
// 				AnchorPoint={new Vector2(0.5, 0)}
// 				BackgroundTransparency={1}
// 				key={"RightUnit"}
// 				Position={UDim2.fromScale(0.742932, 0)}
// 				Size={UDim2.fromScale(0.227225, SIDE_UNIT_SIZE_Y)}
// 			>
// 				<UnitModel
// 					unitId={right}
// 					viewportProps={{
// 						AnchorPoint: new Vector2(0.5, 0),
// 						Position: UDim2.fromScale(0.5, 0),
// 						Size: UDim2.fromScale(2, 1.11),
// 					}}
// 					cameraRef={sideCamRef}
// 				/>
// 			</frame>

// 			<UnitLabels
// 				position={UDim2.fromScale(0.257068, 0.35)}
// 				size={UDim2.fromScale(0.227225, SIDE_UNIT_SIZE_Y - 0.3)}
// 				unitId={left}
// 			/>

// 			<UnitLabels position={UDim2.fromScale(0.5, 0)} size={UDim2.fromScale(0.227225, 1)} unitId={middle} />

// 			<UnitLabels
// 				position={UDim2.fromScale(0.742932, 0.35)}
// 				size={UDim2.fromScale(0.227225, SIDE_UNIT_SIZE_Y - 0.3)}
// 				unitId={right}
// 			/>
// 		</>
// 	);
// });

// type SummonRollProps = {
// 	PulledUnits?: { unitId: number }[];
// 	onDismiss: () => void;
// 	Visible: boolean;
// };

// const ROLLS_REF_RES_WIDTH = 1627;
// const ROLLS_REF_RES_HEIGHT = 1152.65;
// const ROLLS_REF_WIDTH = 1627;
// const ROLLS_REF_HEIGHT = 370;

// const SummonRolls = memo(
// 	({ PulledUnits, onDismiss, Visible }: SummonRollProps) => {
// 		const renderedUnits = useMemo(() => {
// 			return PulledUnits?.map((U, i) => <UnitFrame key={i} unitId={U.unitId} />);
// 		}, [PulledUnits]);

// 		return (
// 			<frame
// 				key={"Frame"}
// 				AnchorPoint={new Vector2(0.5, 0.5)}
// 				BackgroundColor3={new Color3()}
// 				BorderSizePixel={5}
// 				Position={UDim2.fromScale(0.5, 0.5)}
// 				Size={UDim2.fromScale(1, ROLLS_REF_HEIGHT / ROLLS_REF_RES_HEIGHT)}
// 				Visible={Visible}
// 				ZIndex={100}
// 			>
// 				<textbutton
// 					AutoLocalize={false}
// 					Size={UDim2.fromScale(1, 1)}
// 					BackgroundTransparency={1}
// 					Text=""
// 					ZIndex={-1}
// 					Event={{ Activated: onDismiss }}
// 				/>
// 				<uigradient
// 					key={"UIGradient"}
// 					Rotation={90}
// 					Transparency={
// 						new NumberSequence([
// 							new NumberSequenceKeypoint(0, 0),
// 							new NumberSequenceKeypoint(0.781796, 0.46875),
// 							new NumberSequenceKeypoint(0.922693, 0.65625),
// 							new NumberSequenceKeypoint(1, 0.6125),
// 						])
// 					}
// 				/>
// 				<Text
// 					AnchorPoint={Anchor.Bottom}
// 					Position={UDim2.fromScale(0.5, 1)}
// 					Text={"Tap anywhere to dismiss this."}
// 					Size={UDim2.fromScale(500 / ROLLS_REF_RES_WIDTH, 22 / ROLLS_REF_HEIGHT)}
// 				>
// 					<uistroke StrokeSizingMode={"ScaledSize"} Thickness={4 / 22} />
// 				</Text>
// 				<BlankFrame Size={UDim2.fromScale(1, 1)}>
// 					<uigridlayout
// 						key={"UIGridLayout"}
// 						CellPadding={UDim2.fromScale(10 / ROLLS_REF_WIDTH, 10 / ROLLS_REF_HEIGHT)}
// 						CellSize={UDim2.fromScale(100 / ROLLS_REF_WIDTH, 100 / ROLLS_REF_HEIGHT)}
// 						FillDirectionMaxCells={5}
// 						SortOrder={Enum.SortOrder.LayoutOrder}
// 						HorizontalAlignment={"Center"}
// 						VerticalAlignment={"Center"}
// 					/>
// 					{renderedUnits}
// 				</BlankFrame>
// 			</frame>
// 		);
// 	},
// 	(prev, n) => prev.Visible === n.Visible && prev.PulledUnits === n.PulledUnits,
// );

// type SummonIndexProps = {
// 	Banner: ActiveBanner;
// 	Visible: boolean;
// };

// const SummonIndex = memo(
// 	({ Banner, Visible }: SummonIndexProps) => {
// 		useEffect(() => {
// 			if (Visible === true) {
// 			}
// 		}, [Visible]);

// 		return (
// 			<StyledWindow
// 				Size={new Vector2(955, 500)}
// 				visible={Visible}
// 				Position={UDim2.fromScale(0.5, 0.5)}
// 			></StyledWindow>
// 		);
// 	},
// 	(a, b) => {
// 		return a.Banner.BannerId === b.Banner.BannerId && a.Visible === b.Visible;
// 	},
// );

// async function handleSummon(summonType: SummonUnitEnum, BannerId: string) {
// 	try {
// 		const PulledUnits = await LobbyRemotes.Client.Get("SummonUnit").CallServerAsync(summonType, BannerId);
// 		return PulledUnits;
// 	} catch {}
// }

// export function SummonMenu(props: UIMenuProps) {
// 	const scale = useMenuScale(props.stateRequest);
// 	const sideCamRef = React.useRef<Camera>(MakeUnitCamera());
// 	const mainCamRef = React.useRef<Camera>(MakeUnitCamera());
// 	const [Banners, setBanners] = useState<ActiveBanner[]>([]);
// 	const [mainBanner, setMainBanner] = useState<ActiveBanner>();

// 	useEffect(() => {
// 		if (mainBanner?.UnitPool) {
// 			const unitsToLoad = [...mainBanner.UnitPool.Featured, ...mainBanner.UnitPool.Pool];
// 			preloadBannerAssets(unitsToLoad);
// 		}
// 	}, [mainBanner]);

// 	const [PulledUnits, setPulled] = useState<{ unitId: number }[]>();

// 	const summoning = useRef(false);

// 	const summonMainBanner = useCallback(
// 		async (summonType: SummonUnitEnum) => {
// 			if (!mainBanner) {
// 				print("no main");
// 				return;
// 			}
// 			if (summoning.current) {
// 				print("cant summon");
// 				return;
// 			}

// 			summoning.current = true;

// 			try {
// 				const start = os.clock();
// 				const pulled = await handleSummon(summonType, mainBanner.BannerId);
// 				if (pulled) {
// 					setPulled(pulled);
// 				}
// 			} finally {
// 				task.wait(0.4);
// 				summoning.current = false;
// 			}
// 		},
// 		[mainBanner, summoning],
// 	);

// 	const summonSingle = useCallback(() => {
// 		summonMainBanner(SummonUnitEnum.Single);
// 	}, [summonMainBanner]);

// 	const summonMulti = useCallback(() => {
// 		summonMainBanner(SummonUnitEnum.Multi);
// 	}, [summonMainBanner]);

// 	const RefreshBanners = (bannerRefresh: ActiveBanner[] = []) => {
// 		print("Banners Refreshed", bannerRefresh);
// 		setBanners(bannerRefresh);
// 		setMainBanner(bannerRefresh[0]);
// 	};

// 	useEffect(() => {
// 		Modify(sideCamRef.current, {
// 			CFrame: CFrame.fromEulerAnglesYXZ(0, math.rad(180), 0).mul(
// 				new CFrame(0, 0.4, UNIT_VIEWPORT_CAMERA_DISTANCE + 1),
// 			),
// 			FieldOfView: UNIT_VIEWPORT_CAMERA_FOV,
// 		});

// 		Modify(mainCamRef.current, {
// 			CFrame: CFrame.fromEulerAnglesYXZ(0, math.rad(180), 0).mul(
// 				new CFrame(0, 0.2, UNIT_VIEWPORT_CAMERA_DISTANCE + 0.4),
// 			),
// 			FieldOfView: UNIT_VIEWPORT_CAMERA_FOV,
// 		});

// 		let bannerConn: RBXScriptConnection | undefined;

// 		if (RunService.IsRunning()) {
// 			task.spawn(async () => {
// 				bannerConn = LobbyRemotes.Client.Get("BannerUpdate").Connect(RefreshBanners);
// 				const requestedBanners = await LobbyRemotes.Client.Get("RequestBanners").CallServerAsync();
// 				RefreshBanners(requestedBanners);
// 			});
// 		} else {
// 			RefreshBanners([
// 				{
// 					BannerId: "",
// 					BannerName: "What",
// 					BannerDesc: "Doomed",
// 					UnitPool: {
// 						Featured: [1, 2, 3],
// 						Pool: [1, 2, 3, 4, 5],
// 					},
// 					startsAt: os.time(),
// 					endsAt: os.time() + 100,
// 					expiresAt: os.time() + 100,
// 				},
// 			]);
// 		}

// 		return () => {
// 			if (bannerConn) bannerConn.Disconnect();
// 		};
// 	}, []);

// 	const renderedUnits = useMemo(
// 		() => <FeaturedUnits banner={mainBanner} sideCamRef={sideCamRef} mainCamRef={mainCamRef} />,
// 		[mainBanner],
// 	);

// 	const dismiss = useCallback(() => {
// 		setPulled(undefined);
// 	}, []);

// 	const [indexVisible, setIndexVisible] = useState<boolean>(false);

// 	const openIndex = useCallback(() => {
// 		setIndexVisible(true);
// 	}, []);

// 	return (
// 		<>
// 			<SummonRolls onDismiss={dismiss} PulledUnits={PulledUnits} Visible={PulledUnits !== undefined} />
// 			{mainBanner && <SummonIndex Banner={mainBanner} Visible={indexVisible} />}
// 			<frame
// 				key={"Frame"}
// 				AnchorPoint={new Vector2(0.5, 0.5)}
// 				Position={UDim2.fromScale(0.5, 0.5)}
// 				Size={UDim2.fromScale(0.497396, 0.424074)}
// 				BackgroundColor3={Color3.fromRGB(255, 255, 255)}
// 			>
// 				<uiaspectratioconstraint
// 					// AspectRatio={955 / 458}
// 					AspectRatio={855 / 458}
// 					AspectType={"FitWithinMaxSize"}
// 					DominantAxis={"Height"}
// 				/>
// 				<uiscale Scale={scale} />
// 				<uicorner
// 					key={"UICorner"}
// 					BottomLeftRadius={new UDim(0.0436681, 0)}
// 					BottomRightRadius={new UDim(0.0436681, 0)}
// 					TopLeftRadius={new UDim(0.0436681, 0)}
// 					TopRightRadius={new UDim(0.0436681, 0)}
// 				/>

// 				<DefaultGradient2 />

// 				<uistroke key={"UIStroke"} StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize} Thickness={0.008734} />

// 				<frame
// 					BackgroundTransparency={1}
// 					key={"textspace"}
// 					Position={UDim2.fromScale(0, 0.0873362)}
// 					Size={UDim2.fromScale(1, 0.0873362)}
// 					ZIndex={2}
// 				>
// 					<Text
// 						key={"TextLabel"}
// 						AnchorPoint={new Vector2(0.5, 0.5)}
// 						Position={UDim2.fromScale(0.5, 0.5)}
// 						Size={UDim2.fromScale(1, 0.675)}
// 						Text={mainBanner?.BannerDesc}
// 						TextColor3={Color3.fromRGB(185, 185, 185)}
// 					>
// 						<uistroke
// 							key={"UIStroke"}
// 							StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
// 							Thickness={0.148148}
// 						/>

// 						<uitextsizeconstraint key={"UITextSizeConstraint"} MaxTextSize={27} />
// 					</Text>
// 				</frame>

// 				<frame
// 					AnchorPoint={new Vector2(0, 1)}
// 					BackgroundTransparency={1}
// 					key={"Content"}
// 					Position={UDim2.fromScale(0, 0.757642)}
// 					Size={UDim2.fromScale(1, 0.582969)}
// 				>
// 					{renderedUnits}
// 				</frame>

// 				<frame BackgroundTransparency={1} key={"decoration"} Size={UDim2.fromScale(1, 1)}>
// 					<frame
// 						BackgroundColor3={new Color3()}
// 						BackgroundTransparency={0.8}
// 						key={"overlay"}
// 						Size={UDim2.fromScale(1, 0.174672)}
// 					>
// 						<uicorner
// 							key={"UICorner"}
// 							// BottomLeftRadius={new UDim(0.25, 0)}
// 							// BottomRightRadius={new UDim(0.25, 0)}
// 							TopLeftRadius={new UDim(0.25, 0)}
// 							TopRightRadius={new UDim(0.25, 0)}
// 						/>
// 					</frame>

// 					<frame
// 						AnchorPoint={new Vector2(0, 1)}
// 						BackgroundColor3={new Color3()}
// 						BackgroundTransparency={0.8}
// 						key={"overlay2"}
// 						Position={UDim2.fromScale(0, 1)}
// 						Size={UDim2.fromScale(1, 0.242358)}
// 					>
// 						<uicorner
// 							key={"UICorner"}
// 							BottomLeftRadius={new UDim(0.18018, 0)}
// 							BottomRightRadius={new UDim(0.18018, 0)}
// 							// TopLeftRadius={new UDim(0.18018, 0)}
// 							// TopRightRadius={new UDim(0.18018, 0)}
// 						/>
// 					</frame>

// 					<imagelabel
// 						AnchorPoint={new Vector2(0.5, 0.5)}
// 						BackgroundTransparency={1}
// 						Image={"rbxassetid://120001286378543"}
// 						key={"BannerS"}
// 						Position={UDim2.fromScale(0.5, 0)}
// 						Size={UDim2.fromScale(0.418848, 0.174672)}
// 						ZIndex={1}
// 					>
// 						<Text
// 							key={"TextLabel"}
// 							AnchorPoint={new Vector2(0.5, 0.5)}
// 							Position={UDim2.fromScale(0.5, 0.5)}
// 							Size={UDim2.fromScale(0.6175, 0.9375)}
// 							Text={"SUMMON"}
// 						>
// 							<uistroke
// 								key={"UIStroke"}
// 								StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
// 								Thickness={0.053333}
// 							/>

// 							<uitextsizeconstraint key={"UITextSizeConstraint"} MaxTextSize={65} />
// 						</Text>
// 					</imagelabel>
// 				</frame>

// 				<imagelabel
// 					AnchorPoint={new Vector2(0, 1)}
// 					BackgroundTransparency={1}
// 					Image={"rbxassetid://94142425020198"}
// 					key={"BannerReset"}
// 					Position={UDim2.fromScale(0.00942408, 0.971616)}
// 					Size={UDim2.fromScale(0.19267, 0.117904)}
// 				>
// 					<Text
// 						AnchorPoint={new Vector2(0.5, 0)}
// 						key={"LBl"}
// 						Position={UDim2.fromScale(0.5, 0.141111)}
// 						Size={UDim2.fromScale(0.842391, 0.314815)}
// 						Text={"Banner Reset:"}
// 					>
// 						<uistroke
// 							key={"UIStroke"}
// 							StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
// 							Thickness={0.235294}
// 						/>

// 						<uitextsizeconstraint key={"UITextSizeConstraint"} MaxTextSize={17} />
// 					</Text>

// 					<BannerTimer endsAt={mainBanner?.endsAt} />
// 				</imagelabel>

// 				<frame
// 					AnchorPoint={new Vector2(0, 1)}
// 					BackgroundTransparency={1}
// 					key={"AreaBottom"}
// 					Position={UDim2.fromScale(0, 1)}
// 					Size={UDim2.fromScale(1, 0.242358)}
// 				>
// 					<frame
// 						AnchorPoint={new Vector2(0.5, 0)}
// 						BackgroundTransparency={1}
// 						key={"SummonButtonGroup"}
// 						Position={UDim2.fromScale(0.5, 0.0810811)}
// 						Size={UDim2.fromScale(0.53822, 0.837838)}
// 					>
// 						<SummonButton
// 							frameProps={{
// 								AnchorPoint: new Vector2(0.5, 0.5),
// 								Position: UDim2.fromScale(0.244163, 0.5),
// 								Size: UDim2.fromScale(0.488327, 1),
// 							}}
// 							title="Summon 1x"
// 							onClick={summonSingle}
// 							pityProgress={12}
// 							pityText="Fabled Pity: (12/100)"
// 						/>

// 						<SummonButton
// 							frameProps={{
// 								AnchorPoint: new Vector2(0.5, 0.5),
// 								Position: UDim2.fromScale(0.755837, 0.5),
// 								Size: UDim2.fromScale(0.488327, 1),
// 							}}
// 							title="Summon 10x"
// 							onClick={summonMulti}
// 							pityProgress={12}
// 							pityText="Fabled Pity: (12/100)"
// 						/>
// 					</frame>

// 					<StyledButtonAlt
// 						AnchorPoint={new Vector2(0.5, 0.5)}
// 						ImageTransparency={1}
// 						key={"IndexB"}
// 						Position={UDim2.fromScale(0.910772, 0.703357)}
// 						Size={UDim2.fromScale(0.139267, 0.351351)}
// 						BackgroundColor3={Color3.fromRGB(255, 255, 255)}
// 						useStyling="none"
// 						onClick={openIndex}
// 					>
// 						<uigradient
// 							key={"UIGradient"}
// 							Color={
// 								new ColorSequence([
// 									new ColorSequenceKeypoint(0, Color3.fromRGB(255, 0, 140)),
// 									new ColorSequenceKeypoint(1, Color3.fromRGB(255, 118, 200)),
// 								])
// 							}
// 							Rotation={90}
// 						/>

// 						<uicorner
// 							key={"UICorner"}
// 							BottomLeftRadius={new UDim(0.384615, 0)}
// 							BottomRightRadius={new UDim(0.384615, 0)}
// 							TopLeftRadius={new UDim(0.384615, 0)}
// 							TopRightRadius={new UDim(0.384615, 0)}
// 						/>

// 						<uistroke
// 							key={"UIStroke"}
// 							StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
// 							Thickness={0.102564}
// 						/>

// 						<Text
// 							AnchorPoint={new Vector2(0.5, 0.5)}
// 							key={"Lbl"}
// 							Position={UDim2.fromScale(0.5, 0.5)}
// 							Size={UDim2.fromScale(0.454417, 0.654545)}
// 							Text={"Index "}
// 						>
// 							<uistroke
// 								key={"UIStroke"}
// 								StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
// 								Thickness={0.156697}
// 							/>

// 							<uitextsizeconstraint key={"UITextSizeConstraint"} MaxTextSize={25} />
// 						</Text>
// 					</StyledButtonAlt>
// 				</frame>

// 				<frame
// 					AnchorPoint={new Vector2(0.5, 1)}
// 					key={"Dock"}
// 					Position={UDim2.fromScale(0.5, 1.14629)}
// 					Size={UDim2.fromScale(0.628272, 0.111354)}
// 					BackgroundColor3={Color3.fromRGB(255, 255, 255)}
// 				>
// 					<uicorner
// 						key={"UICorner"}
// 						BottomLeftRadius={new UDim(0.254902, 0)}
// 						BottomRightRadius={new UDim(0.254902, 0)}
// 						TopLeftRadius={new UDim(0.254902, 0)}
// 						TopRightRadius={new UDim(0.254902, 0)}
// 					/>

// 					<uistroke
// 						key={"UIStroke"}
// 						StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
// 						Thickness={0.078431}
// 					/>

// 					<uigradient
// 						key={"UIGradient"}
// 						Color={
// 							new ColorSequence([
// 								new ColorSequenceKeypoint(0, Color3.fromRGB(168, 17, 255)),
// 								new ColorSequenceKeypoint(1, Color3.fromRGB(130, 0, 71)),
// 							])
// 						}
// 						Rotation={90}
// 					/>

// 					<Text
// 						key={"TextLabel"}
// 						AnchorPoint={new Vector2(0, 0.5)}
// 						Position={UDim2.fromScale(0.0116667, 0.5)}
// 						Size={UDim2.fromScale(0.166667, 0.588235)}
// 						Text={"Auto Sell:"}
// 					>
// 						<uistroke
// 							key={"UIStroke"}
// 							StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
// 							Thickness={0.133333}
// 						/>

// 						<uitextsizeconstraint key={"UITextSizeConstraint"} MaxTextSize={25} />
// 					</Text>

// 					<frame
// 						AnchorPoint={new Vector2(0.5, 0.5)}
// 						BackgroundTransparency={1}
// 						key={"AutoSellButtonFrame"}
// 						Position={UDim2.fromScale(0.587083, 0.5)}
// 						Size={UDim2.fromScale(0.773333, 0.686275)}
// 					>
// 						<imagebutton
// 							ImageTransparency={1}
// 							key={"SellRare"}
// 							Size={UDim2.fromScale(0.232759, 1)}
// 							BackgroundColor3={Color3.fromRGB(255, 255, 255)}
// 						>
// 							<uigradient
// 								key={"UIGradient"}
// 								Color={
// 									new ColorSequence([
// 										new ColorSequenceKeypoint(0, Color3.fromRGB(11, 247, 255)),
// 										new ColorSequenceKeypoint(1, Color3.fromRGB(25, 93, 218)),
// 									])
// 								}
// 								Rotation={90}
// 							/>

// 							<uicorner
// 								key={"UICorner"}
// 								BottomLeftRadius={new UDim(0.428571, 0)}
// 								BottomRightRadius={new UDim(0.428571, 0)}
// 								TopLeftRadius={new UDim(0.428571, 0)}
// 								TopRightRadius={new UDim(0.428571, 0)}
// 							/>

// 							<uistroke
// 								key={"UIStroke"}
// 								StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
// 								Thickness={0.114286}
// 							/>

// 							<Text
// 								AnchorPoint={new Vector2(0.5, 0.5)}
// 								key={"Lbl"}
// 								Position={UDim2.fromScale(0.5, 0.5)}
// 								Size={UDim2.fromScale(0.454417, 0.654545)}
// 								Text={"Rare"}
// 							>
// 								<uistroke
// 									key={"UIStroke"}
// 									StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
// 									Thickness={0.174603}
// 								/>

// 								<uitextsizeconstraint key={"UITextSizeConstraint"} MaxTextSize={22} />
// 							</Text>
// 						</imagebutton>

// 						<imagebutton
// 							ImageTransparency={1}
// 							key={"SellEpic"}
// 							Position={UDim2.fromScale(0.25431, 0)}
// 							Size={UDim2.fromScale(0.232759, 1)}
// 							BackgroundColor3={Color3.fromRGB(255, 255, 255)}
// 						>
// 							<uigradient
// 								key={"UIGradient"}
// 								Color={
// 									new ColorSequence([
// 										new ColorSequenceKeypoint(0, Color3.fromRGB(168, 17, 255)),
// 										new ColorSequenceKeypoint(1, Color3.fromRGB(130, 0, 71)),
// 									])
// 								}
// 								Rotation={90}
// 							/>

// 							<uicorner
// 								key={"UICorner"}
// 								BottomLeftRadius={new UDim(0.428571, 0)}
// 								BottomRightRadius={new UDim(0.428571, 0)}
// 								TopLeftRadius={new UDim(0.428571, 0)}
// 								TopRightRadius={new UDim(0.428571, 0)}
// 							/>

// 							<uistroke
// 								key={"UIStroke"}
// 								StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
// 								Thickness={0.114286}
// 							/>

// 							<Text
// 								AnchorPoint={new Vector2(0.5, 0.5)}
// 								key={"Lbl"}
// 								Position={UDim2.fromScale(0.5, 0.5)}
// 								Size={UDim2.fromScale(0.454417, 0.654545)}
// 								Text={"Epic"}
// 							>
// 								<uistroke
// 									key={"UIStroke"}
// 									StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
// 									Thickness={0.174603}
// 								/>

// 								<uitextsizeconstraint key={"UITextSizeConstraint"} MaxTextSize={22} />
// 							</Text>
// 						</imagebutton>

// 						<imagebutton
// 							ImageTransparency={1}
// 							key={"SellLeg"}
// 							Position={UDim2.fromScale(0.508621, 0)}
// 							Size={UDim2.fromScale(0.232759, 1)}
// 							BackgroundColor3={Color3.fromRGB(255, 255, 255)}
// 						>
// 							<uigradient
// 								key={"UIGradient"}
// 								Color={
// 									new ColorSequence([
// 										new ColorSequenceKeypoint(0, Color3.fromRGB(255, 217, 0)),
// 										new ColorSequenceKeypoint(1, Color3.fromRGB(216, 68, 4)),
// 									])
// 								}
// 								Rotation={90}
// 							/>

// 							<uicorner
// 								key={"UICorner"}
// 								BottomLeftRadius={new UDim(0.428571, 0)}
// 								BottomRightRadius={new UDim(0.428571, 0)}
// 								TopLeftRadius={new UDim(0.428571, 0)}
// 								TopRightRadius={new UDim(0.428571, 0)}
// 							/>

// 							<uistroke
// 								key={"UIStroke"}
// 								StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
// 								Thickness={0.114286}
// 							/>

// 							<Text
// 								AnchorPoint={new Vector2(0.5, 0.5)}
// 								key={"Lbl"}
// 								Position={UDim2.fromScale(0.5, 0.5)}
// 								Size={UDim2.fromScale(0.727208, 0.654545)}
// 								Text={"Legendary"}
// 							>
// 								<uistroke
// 									key={"UIStroke"}
// 									StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
// 									Thickness={0.174603}
// 								/>

// 								<uitextsizeconstraint key={"UITextSizeConstraint"} MaxTextSize={17} />
// 							</Text>
// 						</imagebutton>

// 						<imagebutton
// 							ImageTransparency={1}
// 							key={"SellFable"}
// 							Position={UDim2.fromScale(0.762931, 0)}
// 							Size={UDim2.fromScale(0.232759, 1)}
// 							BackgroundColor3={Color3.fromRGB(255, 255, 255)}
// 						>
// 							<uigradient
// 								key={"UIGradient"}
// 								Color={
// 									new ColorSequence([
// 										new ColorSequenceKeypoint(0, Color3.fromRGB(189, 0, 218)),
// 										new ColorSequenceKeypoint(0.510381, Color3.fromRGB(255, 0, 7)),
// 										new ColorSequenceKeypoint(1, Color3.fromRGB(255, 234, 0)),
// 									])
// 								}
// 								Rotation={-90}
// 							/>

// 							<uicorner
// 								key={"UICorner"}
// 								BottomLeftRadius={new UDim(0.428571, 0)}
// 								BottomRightRadius={new UDim(0.428571, 0)}
// 								TopLeftRadius={new UDim(0.428571, 0)}
// 								TopRightRadius={new UDim(0.428571, 0)}
// 							/>

// 							<uistroke
// 								key={"UIStroke"}
// 								StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
// 								Thickness={0.114286}
// 							/>

// 							<Text
// 								AnchorPoint={new Vector2(0.5, 0.5)}
// 								key={"Lbl"}
// 								Position={UDim2.fromScale(0.5, 0.5)}
// 								Size={UDim2.fromScale(0.574788, 0.654545)}
// 								Text={"Fabled"}
// 							>
// 								<uistroke
// 									key={"UIStroke"}
// 									StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
// 									Thickness={0.174603}
// 								/>

// 								<uitextsizeconstraint key={"UITextSizeConstraint"} MaxTextSize={22} />
// 							</Text>
// 						</imagebutton>
// 					</frame>
// 				</frame>
// 			</frame>
// 		</>
// 	);
// }

// export function SummonMenuRoot(props: UIMenuProps) {
// 	return (
// 		<screengui
// 			key="SummonMenu"
// 			AutoLocalize={false}
// 			ZIndexBehavior={Enum.ZIndexBehavior.Sibling}
// 			IgnoreGuiInset={true}
// 			ScreenInsets={Enum.ScreenInsets.None}
// 		>
// 			<SummonMenu {...props} />
// 		</screengui>
// 	);
// }
