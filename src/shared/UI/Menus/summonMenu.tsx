import React, { useEffect, useRef, useState } from "@rbxts/react/src";
import { UIMenuProps } from "../UIController/types";
import { DefaultGradient2 } from "../Components/Styling";
import { useMenuScale } from "../Components/useMenuScale";
import { Theme } from "../Components/Theme";
import { LobbyRemotes } from "shared/Networking/remotes";
import { RunService } from "@rbxts/services";
import {
	MakeUnitCamera,
	UNIT_VIEWPORT_CAMERA_DISTANCE,
	UNIT_VIEWPORT_CAMERA_FOV,
	UnitModel,
} from "../Components/RarityStuff";
import { Make, Modify } from "@rbxts/altmake/out";
import { findUnit, Mappings } from "@yuri/universal";

const MENU_SIZE = new Vector2(1100, 583);

const TEST_BANNER: BannerType = {
	BannerName: "What",
	BannerDesc: "Doomed",
	UnitPool: {
		Featured: [1, 2, 3],
		Pool: [1, 2, 3, 4, 5],
	},
	startsAt: 0,
	expiresAt: 0,
};

const SIDE_UNIT_SIZE_Y = 0.9;

function UnitLabels(props: { position: UDim2; size: UDim2; unitId: number }) {
	const [unitName, setUnitName] = useState("Unit Name");
	const [unitRarity, setUnitRarity] = useState<Unit.Rarity>(Unit.Rarity.None);

	useEffect(() => {
		const foundUnit = findUnit(props.unitId);
		if (foundUnit) {
			setUnitName(foundUnit.Name);
			setUnitRarity(foundUnit.Rarity);
		}
	}, [props.unitId]);

	return (
		<frame
			AnchorPoint={new Vector2(0.5, 0)}
			BackgroundTransparency={1}
			Position={props.position}
			Size={props.size}
			ZIndex={2}
		>
			<textlabel
				BackgroundTransparency={1}
				FontFace={Theme.Fonts.FredokaOneFace}
				Position={UDim2.fromScale(0.5, 0.7603)}
				Size={UDim2.fromScale(0.866359, 0.17603)}
				Text={unitName}
				TextColor3={Color3.fromRGB(255, 255, 255)}
				TextScaled
				AnchorPoint={new Vector2(0.5, 1)}
			>
				<uistroke StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize} Thickness={0.085106} />
				<uitextsizeconstraint MaxTextSize={44} />
			</textlabel>

			<textlabel
				BackgroundTransparency={1}
				FontFace={Theme.Fonts.FredokaOneFace}
				Position={UDim2.fromScale(0.5, 0.970037)}
				Size={UDim2.fromScale(0.483871, 0.17603)}
				Text={Mappings.rarityNames[unitRarity]}
				TextColor3={Color3.fromRGB(255, 255, 255)}
				TextScaled
				AnchorPoint={new Vector2(0.5, 1)}
			>
				<uistroke StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize} Thickness={0.085106} />
				<uitextsizeconstraint MaxTextSize={42} />
			</textlabel>
		</frame>
	);
}

function NoContent() {
	return <></>;
}

export function SummonMenu(props: UIMenuProps) {
	const sideCamRef = React.useRef<Camera>(MakeUnitCamera());
	const mainCamRef = React.useRef<Camera>(MakeUnitCamera());
	const scale = useMenuScale(props.stateRequest);
	const [Banners, setBanners] = useState<BannerType[]>([]);
	const [mainBanner, setMainBanner] = useState<BannerType>();

	const RefreshBanners = (Banners: BannerType[] = []) => {
		setBanners(Banners);
		if (Banners[0] !== undefined) setMainBanner(Banners[0]);
	};

	useEffect(() => {
		Modify(sideCamRef.current, {
			CFrame: CFrame.fromEulerAnglesYXZ(0, math.rad(180), 0).mul(
				new CFrame(0, 0.4, UNIT_VIEWPORT_CAMERA_DISTANCE + 1),
			),
			FieldOfView: UNIT_VIEWPORT_CAMERA_FOV,
		});

		Modify(mainCamRef.current, {
			CFrame: CFrame.fromEulerAnglesYXZ(0, math.rad(180), 0).mul(
				new CFrame(0, 0.2, UNIT_VIEWPORT_CAMERA_DISTANCE + 0.4),
			),
			FieldOfView: UNIT_VIEWPORT_CAMERA_FOV,
		});

		if (RunService.IsRunning()) {
			task.spawn(async () => {
				LobbyRemotes.Client.Get("BannerUpdate").Connect(RefreshBanners);
				// request data
				print("Requsting banners");
				const requestedBanners = await LobbyRemotes.Client.Get("RequstBanners").CallServerAsync();
				RefreshBanners(requestedBanners);
			});
		} else RefreshBanners([TEST_BANNER]);
	}, []);

	return (
		<frame
			key={"Frame"}
			AnchorPoint={new Vector2(0.5, 0.5)}
			Position={UDim2.fromScale(0.5, 0.5)}
			Size={UDim2.fromScale(0.497396, 0.424074)}
			BackgroundColor3={Color3.fromRGB(255, 255, 255)}
		>
			<uiscale Scale={scale} />
			<uicorner
				key={"UICorner"}
				BottomLeftRadius={new UDim(0.0436681, 0)}
				BottomRightRadius={new UDim(0.0436681, 0)}
				TopLeftRadius={new UDim(0.0436681, 0)}
				TopRightRadius={new UDim(0.0436681, 0)}
			/>

			<DefaultGradient2 />

			<uistroke key={"UIStroke"} StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize} Thickness={0.008734} />

			<frame
				BackgroundTransparency={1}
				key={"textspace"}
				Position={UDim2.fromScale(0, 0.0873362)}
				Size={UDim2.fromScale(1, 0.0873362)}
				ZIndex={2}
			>
				<textlabel
					key={"TextLabel"}
					AnchorPoint={new Vector2(0.5, 0.5)}
					BackgroundTransparency={1}
					FontFace={Theme.Fonts.FredokaOneFace}
					Position={UDim2.fromScale(0.5, 0.5)}
					Size={UDim2.fromScale(1, 0.675)}
					Text={mainBanner?.BannerDesc}
					TextColor3={Color3.fromRGB(185, 185, 185)}
					TextScaled={true}
				>
					<uistroke
						key={"UIStroke"}
						StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
						Thickness={0.148148}
					/>

					<uitextsizeconstraint key={"UITextSizeConstraint"} MaxTextSize={27} />
				</textlabel>
			</frame>

			<frame
				AnchorPoint={new Vector2(0, 1)}
				BackgroundTransparency={1}
				key={"Content"}
				Position={UDim2.fromScale(0, 0.757642)}
				Size={UDim2.fromScale(1, 0.582969)}
			>
				{mainBanner === undefined ? (
					<NoContent />
				) : (
					<>
						<frame
							AnchorPoint={new Vector2(0.5, 0.5)}
							BackgroundTransparency={1}
							key={"MiddleUnit"}
							Position={UDim2.fromScale(0.5, 0.5)}
							Size={UDim2.fromScale(0.227225, 1)}
							ZIndex={2}
						>
							<UnitModel
								unitId={mainBanner.UnitPool.Featured[1]}
								viewportProps={{
									AnchorPoint: new Vector2(0.5, 0.5),
									Position: UDim2.fromScale(0.5, 0.5),
									Size: UDim2.fromScale(2, 1),
									ZIndex: 2,
								}}
								cameraRef={mainCamRef}
							/>
						</frame>

						<frame
							AnchorPoint={new Vector2(0.5, 0)}
							BackgroundTransparency={1}
							key={"LeftUnit"}
							Position={UDim2.fromScale(0.257068, 0)}
							Size={UDim2.fromScale(0.227225, SIDE_UNIT_SIZE_Y)}
						>
							<UnitModel
								unitId={mainBanner.UnitPool.Featured[0]}
								viewportProps={{
									AnchorPoint: new Vector2(0.5, 0),
									Position: UDim2.fromScale(0.5, 0),
									Size: UDim2.fromScale(2, 1.11),
								}}
								cameraRef={sideCamRef}
							/>
						</frame>

						<frame
							AnchorPoint={new Vector2(0.5, 0)}
							BackgroundTransparency={1}
							key={"RightUnit"}
							Position={UDim2.fromScale(0.742932, 0)}
							Size={UDim2.fromScale(0.227225, SIDE_UNIT_SIZE_Y)}
						>
							<UnitModel
								unitId={mainBanner.UnitPool.Featured[2]}
								viewportProps={{
									AnchorPoint: new Vector2(0.5, 0),
									Position: UDim2.fromScale(0.5, 0),
									Size: UDim2.fromScale(2, 1.11),
								}}
								cameraRef={sideCamRef}
							/>
						</frame>

						<UnitLabels
							position={UDim2.fromScale(0.257068, 0.35)}
							size={UDim2.fromScale(0.227225, SIDE_UNIT_SIZE_Y - 0.3)}
							unitId={mainBanner.UnitPool.Featured[0]}
						/>

						<UnitLabels
							position={UDim2.fromScale(0.5, 0)}
							size={UDim2.fromScale(0.227225, 1)}
							unitId={mainBanner.UnitPool.Featured[1]}
						/>

						<UnitLabels
							position={UDim2.fromScale(0.742932, 0.35)}
							size={UDim2.fromScale(0.227225, SIDE_UNIT_SIZE_Y - 0.3)}
							unitId={mainBanner.UnitPool.Featured[2]}
						/>
					</>
				)}
			</frame>

			<frame BackgroundTransparency={1} key={"decoration"} Size={UDim2.fromScale(1, 1)}>
				<frame
					BackgroundColor3={new Color3()}
					BackgroundTransparency={0.8}
					key={"overlay"}
					Size={UDim2.fromScale(1, 0.174672)}
				>
					<uicorner
						key={"UICorner"}
						// BottomLeftRadius={new UDim(0.25, 0)}
						// BottomRightRadius={new UDim(0.25, 0)}
						TopLeftRadius={new UDim(0.25, 0)}
						TopRightRadius={new UDim(0.25, 0)}
					/>
				</frame>

				<frame
					AnchorPoint={new Vector2(0, 1)}
					BackgroundColor3={new Color3()}
					BackgroundTransparency={0.8}
					key={"overlay2"}
					Position={UDim2.fromScale(0, 1)}
					Size={UDim2.fromScale(1, 0.242358)}
				>
					<uicorner
						key={"UICorner"}
						BottomLeftRadius={new UDim(0.18018, 0)}
						BottomRightRadius={new UDim(0.18018, 0)}
						// TopLeftRadius={new UDim(0.18018, 0)}
						// TopRightRadius={new UDim(0.18018, 0)}
					/>
				</frame>

				<imagelabel
					AnchorPoint={new Vector2(0.5, 0.5)}
					BackgroundTransparency={1}
					Image={"rbxassetid://120001286378543"}
					key={"BannerS"}
					Position={UDim2.fromScale(0.5, 0)}
					Size={UDim2.fromScale(0.418848, 0.174672)}
					ZIndex={1}
				>
					<textlabel
						key={"TextLabel"}
						AnchorPoint={new Vector2(0.5, 0.5)}
						BackgroundTransparency={1}
						FontFace={Theme.Fonts.FredokaOneFace}
						Position={UDim2.fromScale(0.5, 0.5)}
						Size={UDim2.fromScale(0.6175, 0.9375)}
						Text={"SUMMON"}
						TextColor3={new Color3(1, 1, 1)}
						TextScaled={true}
					>
						<uistroke
							key={"UIStroke"}
							StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
							Thickness={0.053333}
						/>

						<uitextsizeconstraint key={"UITextSizeConstraint"} MaxTextSize={65} />
					</textlabel>
				</imagelabel>
			</frame>

			<imagelabel
				AnchorPoint={new Vector2(0, 1)}
				BackgroundTransparency={1}
				Image={"rbxassetid://94142425020198"}
				key={"BannerReset"}
				Position={UDim2.fromScale(0.00942408, 0.971616)}
				Size={UDim2.fromScale(0.19267, 0.117904)}
			>
				<textlabel
					AnchorPoint={new Vector2(0.5, 0)}
					BackgroundTransparency={1}
					FontFace={Theme.Fonts.FredokaOneFace}
					key={"LBl"}
					Position={UDim2.fromScale(0.5, 0.141111)}
					Size={UDim2.fromScale(0.842391, 0.314815)}
					Text={"Banner Reset:"}
					TextColor3={new Color3(1, 1, 1)}
					TextScaled={true}
				>
					<uistroke
						key={"UIStroke"}
						StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
						Thickness={0.235294}
					/>

					<uitextsizeconstraint key={"UITextSizeConstraint"} MaxTextSize={17} />
				</textlabel>

				<textlabel
					AnchorPoint={new Vector2(0.5, 0)}
					BackgroundTransparency={1}
					FontFace={Theme.Fonts.FredokaOneFace}
					key={"Time"}
					Position={UDim2.fromScale(0.5, 0.537037)}
					Size={UDim2.fromScale(0.842391, 0.314815)}
					Text={"00:00:00"}
					TextColor3={new Color3(1, 1, 1)}
					TextScaled={true}
				>
					<uistroke
						key={"UIStroke"}
						StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
						Thickness={0.235294}
					/>

					<uitextsizeconstraint key={"UITextSizeConstraint"} MaxTextSize={17} />
				</textlabel>
			</imagelabel>

			<frame
				AnchorPoint={new Vector2(0, 1)}
				BackgroundTransparency={1}
				key={"AreaBottom"}
				Position={UDim2.fromScale(0, 1)}
				Size={UDim2.fromScale(1, 0.242358)}
			>
				<frame
					AnchorPoint={new Vector2(0.5, 0)}
					BackgroundTransparency={1}
					key={"SummonButtonGroup"}
					Position={UDim2.fromScale(0.5, 0.0810811)}
					Size={UDim2.fromScale(0.53822, 0.837838)}
				>
					<frame
						AnchorPoint={new Vector2(0.5, 0.5)}
						BackgroundTransparency={1}
						key={"Summon1xG"}
						Position={UDim2.fromScale(0.244163, 0.5)}
						Size={UDim2.fromScale(0.488327, 1)}
					>
						<imagebutton
							AnchorPoint={new Vector2(0.5, 0.5)}
							ImageTransparency={1}
							key={"Summon1xB"}
							Position={UDim2.fromScale(0.5, 0.295699)}
							Size={UDim2.fromScale(0.956175, 0.591398)}
							BackgroundColor3={Color3.fromRGB(255, 255, 255)}
						>
							<uigradient
								key={"UIGradient"}
								Color={
									new ColorSequence([
										new ColorSequenceKeypoint(0, Color3.fromRGB(255, 0, 140)),
										new ColorSequenceKeypoint(1, Color3.fromRGB(255, 118, 200)),
									])
								}
								Rotation={90}
							/>

							<uicorner
								key={"UICorner"}
								BottomLeftRadius={new UDim(0.272727, 0)}
								BottomRightRadius={new UDim(0.272727, 0)}
								TopLeftRadius={new UDim(0.272727, 0)}
								TopRightRadius={new UDim(0.272727, 0)}
							/>

							<uistroke
								key={"UIStroke"}
								StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
								Thickness={0.072727}
							/>

							<textlabel
								AnchorPoint={new Vector2(0.5, 0.5)}
								BackgroundTransparency={1}
								FontFace={Theme.Fonts.FredokaOneFace}
								key={"Time"}
								Position={UDim2.fromScale(0.5, 0.5)}
								Size={UDim2.fromScale(0.6875, 0.654545)}
								Text={"Summon 1x"}
								TextColor3={new Color3(1, 1, 1)}
								TextScaled={true}
							>
								<uistroke
									key={"UIStroke"}
									StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
									Thickness={0.111111}
								/>

								<uitextsizeconstraint key={"UITextSizeConstraint"} MaxTextSize={36} />
							</textlabel>
						</imagebutton>

						<frame
							AnchorPoint={new Vector2(0.5, 0)}
							BackgroundTransparency={1}
							key={"BarHolder"}
							Position={UDim2.fromScale(0.5, 0.752688)}
							Size={UDim2.fromScale(1, 0.247312)}
						>
							<frame BackgroundColor3={new Color3()} key={"BarOuter"} Size={UDim2.fromScale(1, 1)}>
								<uicorner
									key={"UICorner"}
									BottomLeftRadius={new UDim(0.526316, 0)}
									BottomRightRadius={new UDim(0.526316, 0)}
									TopLeftRadius={new UDim(0.526316, 0)}
									TopRightRadius={new UDim(0.526316, 0)}
								/>

								<uistroke
									key={"UIStroke"}
									Color={Color3.fromRGB(178, 62, 228)}
									StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
									Thickness={0.079}
									Transparency={0.25}
								/>

								<frame
									AnchorPoint={new Vector2(0.5, 0.5)}
									BackgroundColor3={Color3.fromRGB(41, 41, 42)}
									ClipsDescendants={true}
									key={"BarInner"}
									Position={UDim2.fromScale(0.5, 0.5)}
									Size={UDim2.fromScale(0.990876, 0.736842)}
								>
									<frame
										AnchorPoint={new Vector2(0, 0.5)}
										BackgroundColor3={Color3.fromRGB(197, 69, 253)}
										key={"Bar"}
										Position={UDim2.fromScale(0, 0.5)}
										Size={UDim2.fromScale(0, 1)}
									>
										<uicorner
											key={"UICorner"}
											BottomLeftRadius={new UDim(0.714, 0)}
											BottomRightRadius={new UDim(0.714, 0)}
											TopLeftRadius={new UDim(0.714, 0)}
											TopRightRadius={new UDim(0.714, 0)}
										/>

										<uigradient
											key={"UIGradient"}
											Color={
												new ColorSequence([
													new ColorSequenceKeypoint(0, new Color3(1, 1, 1)),
													new ColorSequenceKeypoint(1, Color3.fromRGB(255, 255, 255)),
												])
											}
											Rotation={90}
										/>
									</frame>

									<uicorner
										key={"UICorner"}
										BottomLeftRadius={new UDim(0.714286, 0)}
										BottomRightRadius={new UDim(0.714286, 0)}
										TopLeftRadius={new UDim(0.714286, 0)}
										TopRightRadius={new UDim(0.714286, 0)}
									/>

									<frame
										AnchorPoint={new Vector2(0.5, 0.5)}
										BackgroundTransparency={1}
										key={"marks"}
										Position={UDim2.fromScale(0.5, 0.5)}
										Size={UDim2.fromScale(0.990876, 1)}
										ZIndex={2}
									>
										<frame
											AnchorPoint={new Vector2(0.5, 0.5)}
											BackgroundColor3={new Color3()}
											BorderColor3={new Color3()}
											BorderSizePixel={0}
											key={"Marks2"}
											Position={UDim2.fromScale(0.745856, 0.5)}
											Size={UDim2.fromScale(0.00464645, 1)}
											ZIndex={2}
										/>

										<frame
											AnchorPoint={new Vector2(0.5, 0.5)}
											BackgroundColor3={new Color3()}
											BorderColor3={new Color3()}
											BorderSizePixel={0}
											key={"Marks1"}
											Position={UDim2.fromScale(0.254144, 0.5)}
											Size={UDim2.fromScale(0.00464645, 1)}
											ZIndex={2}
										/>

										<frame
											AnchorPoint={new Vector2(0.5, 0.5)}
											BackgroundColor3={new Color3()}
											BorderColor3={new Color3()}
											BorderSizePixel={0}
											key={"Marks"}
											Position={UDim2.fromScale(0.5, 0.5)}
											Size={UDim2.fromScale(0.00464645, 1)}
											ZIndex={2}
										/>
									</frame>

									<textlabel
										AnchorPoint={new Vector2(0.5, 0.5)}
										BackgroundTransparency={1}
										FontFace={Theme.Fonts.FredokaOneFace}
										key={"Text"}
										Position={UDim2.fromScale(0.5, 0.5)}
										Size={UDim2.fromScale(0.990876, 0.868421)}
										Text={"Fabled Pity:  (0/100)"}
										TextColor3={new Color3(1, 1, 1)}
										TextScaled={true}
										ZIndex={3}
									>
										<uistroke
											key={"OuterStroke"}
											StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
											Thickness={0.14}
										/>

										<uitextsizeconstraint key={"UITextSizeConstraint"} MaxTextSize={14} />
									</textlabel>
								</frame>
							</frame>
						</frame>
					</frame>

					<frame
						AnchorPoint={new Vector2(0.5, 0.5)}
						BackgroundTransparency={1}
						key={"Summon10xG"}
						Position={UDim2.fromScale(0.755837, 0.5)}
						Size={UDim2.fromScale(0.488327, 1)}
					>
						<imagebutton
							AnchorPoint={new Vector2(0.5, 0.5)}
							ImageTransparency={1}
							key={"Summon10xB"}
							Position={UDim2.fromScale(0.5, 0.295699)}
							Size={UDim2.fromScale(0.956175, 0.591398)}
							BackgroundColor3={Color3.fromRGB(255, 255, 255)}
						>
							<uigradient
								key={"UIGradient"}
								Color={
									new ColorSequence([
										new ColorSequenceKeypoint(0, Color3.fromRGB(255, 0, 140)),
										new ColorSequenceKeypoint(1, Color3.fromRGB(255, 118, 200)),
									])
								}
								Rotation={90}
							/>

							<uicorner
								key={"UICorner"}
								BottomLeftRadius={new UDim(0.272727, 0)}
								BottomRightRadius={new UDim(0.272727, 0)}
								TopLeftRadius={new UDim(0.272727, 0)}
								TopRightRadius={new UDim(0.272727, 0)}
							/>

							<uistroke
								key={"UIStroke"}
								StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
								Thickness={0.072727}
							/>

							<textlabel
								AnchorPoint={new Vector2(0.5, 0.5)}
								BackgroundTransparency={1}
								FontFace={Theme.Fonts.FredokaOneFace}
								key={"Lbl"}
								Position={UDim2.fromScale(0.5, 0.5)}
								Size={UDim2.fromScale(0.6875, 0.654545)}
								Text={"Summon 10x"}
								TextColor3={new Color3(1, 1, 1)}
								TextScaled={true}
							>
								<uistroke
									key={"UIStroke"}
									StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
									Thickness={0.111111}
								/>

								<uitextsizeconstraint key={"UITextSizeConstraint"} MaxTextSize={32} />
							</textlabel>
						</imagebutton>

						<frame
							AnchorPoint={new Vector2(0.5, 0)}
							BackgroundTransparency={1}
							key={"BarHolder"}
							Position={UDim2.fromScale(0.5, 0.752688)}
							Size={UDim2.fromScale(1, 0.247312)}
						>
							<frame BackgroundColor3={new Color3()} key={"BarOuter"} Size={UDim2.fromScale(1, 1)}>
								<uicorner
									key={"UICorner"}
									BottomLeftRadius={new UDim(0.526316, 0)}
									BottomRightRadius={new UDim(0.526316, 0)}
									TopLeftRadius={new UDim(0.526316, 0)}
									TopRightRadius={new UDim(0.526316, 0)}
								/>

								<uistroke
									key={"UIStroke"}
									Color={Color3.fromRGB(178, 62, 228)}
									StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
									Thickness={0.079}
									Transparency={0.25}
								/>

								<frame
									AnchorPoint={new Vector2(0.5, 0.5)}
									BackgroundColor3={Color3.fromRGB(41, 41, 42)}
									ClipsDescendants={true}
									key={"BarInner"}
									Position={UDim2.fromScale(0.5, 0.5)}
									Size={UDim2.fromScale(0.990876, 0.736842)}
								>
									<frame
										AnchorPoint={new Vector2(0, 0.5)}
										BackgroundColor3={Color3.fromRGB(197, 69, 253)}
										key={"Bar"}
										Position={UDim2.fromScale(0, 0.5)}
										Size={UDim2.fromScale(0, 1)}
									>
										<uicorner
											key={"UICorner"}
											BottomLeftRadius={new UDim(0.714, 0)}
											BottomRightRadius={new UDim(0.714, 0)}
											TopLeftRadius={new UDim(0.714, 0)}
											TopRightRadius={new UDim(0.714, 0)}
										/>

										<uigradient
											key={"UIGradient"}
											Color={
												new ColorSequence([
													new ColorSequenceKeypoint(0, new Color3(1, 1, 1)),
													new ColorSequenceKeypoint(1, Color3.fromRGB(255, 255, 255)),
												])
											}
											Rotation={90}
										/>
									</frame>

									<uicorner
										key={"UICorner"}
										BottomLeftRadius={new UDim(0.714286, 0)}
										BottomRightRadius={new UDim(0.714286, 0)}
										TopLeftRadius={new UDim(0.714286, 0)}
										TopRightRadius={new UDim(0.714286, 0)}
									/>

									<frame
										AnchorPoint={new Vector2(0.5, 0.5)}
										BackgroundTransparency={1}
										key={"marks"}
										Position={UDim2.fromScale(0.5, 0.5)}
										Size={UDim2.fromScale(0.990876, 1)}
										ZIndex={2}
									>
										<frame
											AnchorPoint={new Vector2(0.5, 0.5)}
											BackgroundColor3={new Color3()}
											BorderColor3={new Color3()}
											BorderSizePixel={0}
											key={"Marks2"}
											Position={UDim2.fromScale(0.745856, 0.5)}
											Size={UDim2.fromScale(0.00464645, 1)}
											ZIndex={2}
										/>

										<frame
											AnchorPoint={new Vector2(0.5, 0.5)}
											BackgroundColor3={new Color3()}
											BorderColor3={new Color3()}
											BorderSizePixel={0}
											key={"Marks1"}
											Position={UDim2.fromScale(0.254144, 0.5)}
											Size={UDim2.fromScale(0.00464645, 1)}
											ZIndex={2}
										/>

										<frame
											AnchorPoint={new Vector2(0.5, 0.5)}
											BackgroundColor3={new Color3()}
											BorderColor3={new Color3()}
											BorderSizePixel={0}
											key={"Marks"}
											Position={UDim2.fromScale(0.5, 0.5)}
											Size={UDim2.fromScale(0.00464645, 1)}
											ZIndex={2}
										/>
									</frame>

									<textlabel
										AnchorPoint={new Vector2(0.5, 0.5)}
										BackgroundTransparency={1}
										FontFace={Theme.Fonts.FredokaOneFace}
										key={"Text"}
										Position={UDim2.fromScale(0.5, 0.5)}
										Size={UDim2.fromScale(0.990876, 0.868421)}
										Text={"Fabled Pity:  (0/100)"}
										TextColor3={new Color3(1, 1, 1)}
										TextScaled={true}
										ZIndex={3}
									>
										<uistroke
											key={"OuterStroke"}
											StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
											Thickness={0.14}
										/>

										<uitextsizeconstraint key={"UITextSizeConstraint"} MaxTextSize={14} />
									</textlabel>
								</frame>
							</frame>
						</frame>
					</frame>
				</frame>

				<imagebutton
					AnchorPoint={new Vector2(0.5, 0.5)}
					ImageTransparency={1}
					key={"IndexB"}
					Position={UDim2.fromScale(0.910772, 0.703357)}
					Size={UDim2.fromScale(0.139267, 0.351351)}
					BackgroundColor3={Color3.fromRGB(255, 255, 255)}
				>
					<uigradient
						key={"UIGradient"}
						Color={
							new ColorSequence([
								new ColorSequenceKeypoint(0, Color3.fromRGB(255, 0, 140)),
								new ColorSequenceKeypoint(1, Color3.fromRGB(255, 118, 200)),
							])
						}
						Rotation={90}
					/>

					<uicorner
						key={"UICorner"}
						BottomLeftRadius={new UDim(0.384615, 0)}
						BottomRightRadius={new UDim(0.384615, 0)}
						TopLeftRadius={new UDim(0.384615, 0)}
						TopRightRadius={new UDim(0.384615, 0)}
					/>

					<uistroke
						key={"UIStroke"}
						StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
						Thickness={0.102564}
					/>

					<textlabel
						AnchorPoint={new Vector2(0.5, 0.5)}
						BackgroundTransparency={1}
						FontFace={Theme.Fonts.FredokaOneFace}
						key={"Lbl"}
						Position={UDim2.fromScale(0.5, 0.5)}
						Size={UDim2.fromScale(0.454417, 0.654545)}
						Text={"Index "}
						TextColor3={new Color3(1, 1, 1)}
						TextScaled={true}
					>
						<uistroke
							key={"UIStroke"}
							StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
							Thickness={0.156697}
						/>

						<uitextsizeconstraint key={"UITextSizeConstraint"} MaxTextSize={25} />
					</textlabel>
				</imagebutton>
			</frame>

			<frame
				AnchorPoint={new Vector2(0.5, 1)}
				key={"Dock"}
				Position={UDim2.fromScale(0.5, 1.14629)}
				Size={UDim2.fromScale(0.628272, 0.111354)}
				BackgroundColor3={Color3.fromRGB(255, 255, 255)}
			>
				<uicorner
					key={"UICorner"}
					BottomLeftRadius={new UDim(0.254902, 0)}
					BottomRightRadius={new UDim(0.254902, 0)}
					TopLeftRadius={new UDim(0.254902, 0)}
					TopRightRadius={new UDim(0.254902, 0)}
				/>

				<uistroke key={"UIStroke"} StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize} Thickness={0.078431} />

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

				<textlabel
					key={"TextLabel"}
					AnchorPoint={new Vector2(0, 0.5)}
					BackgroundTransparency={1}
					FontFace={Theme.Fonts.FredokaOneFace}
					Position={UDim2.fromScale(0.0116667, 0.5)}
					Size={UDim2.fromScale(0.166667, 0.588235)}
					Text={"Auto Sell:"}
					TextColor3={new Color3(1, 1, 1)}
					TextScaled={true}
				>
					<uistroke
						key={"UIStroke"}
						StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
						Thickness={0.133333}
					/>

					<uitextsizeconstraint key={"UITextSizeConstraint"} MaxTextSize={25} />
				</textlabel>

				<frame
					AnchorPoint={new Vector2(0.5, 0.5)}
					BackgroundTransparency={1}
					key={"AutoSellButtonFrame"}
					Position={UDim2.fromScale(0.587083, 0.5)}
					Size={UDim2.fromScale(0.773333, 0.686275)}
				>
					<imagebutton
						ImageTransparency={1}
						key={"SellRare"}
						Size={UDim2.fromScale(0.232759, 1)}
						BackgroundColor3={Color3.fromRGB(255, 255, 255)}
					>
						<uigradient
							key={"UIGradient"}
							Color={
								new ColorSequence([
									new ColorSequenceKeypoint(0, Color3.fromRGB(11, 247, 255)),
									new ColorSequenceKeypoint(1, Color3.fromRGB(25, 93, 218)),
								])
							}
							Rotation={90}
						/>

						<uicorner
							key={"UICorner"}
							BottomLeftRadius={new UDim(0.428571, 0)}
							BottomRightRadius={new UDim(0.428571, 0)}
							TopLeftRadius={new UDim(0.428571, 0)}
							TopRightRadius={new UDim(0.428571, 0)}
						/>

						<uistroke
							key={"UIStroke"}
							StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
							Thickness={0.114286}
						/>

						<textlabel
							AnchorPoint={new Vector2(0.5, 0.5)}
							BackgroundTransparency={1}
							FontFace={Theme.Fonts.FredokaOneFace}
							key={"Lbl"}
							Position={UDim2.fromScale(0.5, 0.5)}
							Size={UDim2.fromScale(0.454417, 0.654545)}
							Text={"Rare"}
							TextColor3={new Color3(1, 1, 1)}
							TextScaled={true}
						>
							<uistroke
								key={"UIStroke"}
								StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
								Thickness={0.174603}
							/>

							<uitextsizeconstraint key={"UITextSizeConstraint"} MaxTextSize={22} />
						</textlabel>
					</imagebutton>

					<imagebutton
						ImageTransparency={1}
						key={"SellEpic"}
						Position={UDim2.fromScale(0.25431, 0)}
						Size={UDim2.fromScale(0.232759, 1)}
						BackgroundColor3={Color3.fromRGB(255, 255, 255)}
					>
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
							BottomLeftRadius={new UDim(0.428571, 0)}
							BottomRightRadius={new UDim(0.428571, 0)}
							TopLeftRadius={new UDim(0.428571, 0)}
							TopRightRadius={new UDim(0.428571, 0)}
						/>

						<uistroke
							key={"UIStroke"}
							StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
							Thickness={0.114286}
						/>

						<textlabel
							AnchorPoint={new Vector2(0.5, 0.5)}
							BackgroundTransparency={1}
							FontFace={Theme.Fonts.FredokaOneFace}
							key={"Lbl"}
							Position={UDim2.fromScale(0.5, 0.5)}
							Size={UDim2.fromScale(0.454417, 0.654545)}
							Text={"Epic"}
							TextColor3={new Color3(1, 1, 1)}
							TextScaled={true}
						>
							<uistroke
								key={"UIStroke"}
								StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
								Thickness={0.174603}
							/>

							<uitextsizeconstraint key={"UITextSizeConstraint"} MaxTextSize={22} />
						</textlabel>
					</imagebutton>

					<imagebutton
						ImageTransparency={1}
						key={"SellLeg"}
						Position={UDim2.fromScale(0.508621, 0)}
						Size={UDim2.fromScale(0.232759, 1)}
						BackgroundColor3={Color3.fromRGB(255, 255, 255)}
					>
						<uigradient
							key={"UIGradient"}
							Color={
								new ColorSequence([
									new ColorSequenceKeypoint(0, Color3.fromRGB(255, 217, 0)),
									new ColorSequenceKeypoint(1, Color3.fromRGB(216, 68, 4)),
								])
							}
							Rotation={90}
						/>

						<uicorner
							key={"UICorner"}
							BottomLeftRadius={new UDim(0.428571, 0)}
							BottomRightRadius={new UDim(0.428571, 0)}
							TopLeftRadius={new UDim(0.428571, 0)}
							TopRightRadius={new UDim(0.428571, 0)}
						/>

						<uistroke
							key={"UIStroke"}
							StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
							Thickness={0.114286}
						/>

						<textlabel
							AnchorPoint={new Vector2(0.5, 0.5)}
							BackgroundTransparency={1}
							FontFace={Theme.Fonts.FredokaOneFace}
							key={"Lbl"}
							Position={UDim2.fromScale(0.5, 0.5)}
							Size={UDim2.fromScale(0.727208, 0.654545)}
							Text={"Legendary"}
							TextColor3={new Color3(1, 1, 1)}
							TextScaled={true}
						>
							<uistroke
								key={"UIStroke"}
								StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
								Thickness={0.174603}
							/>

							<uitextsizeconstraint key={"UITextSizeConstraint"} MaxTextSize={17} />
						</textlabel>
					</imagebutton>

					<imagebutton
						ImageTransparency={1}
						key={"SellFable"}
						Position={UDim2.fromScale(0.762931, 0)}
						Size={UDim2.fromScale(0.232759, 1)}
						BackgroundColor3={Color3.fromRGB(255, 255, 255)}
					>
						<uigradient
							key={"UIGradient"}
							Color={
								new ColorSequence([
									new ColorSequenceKeypoint(0, Color3.fromRGB(189, 0, 218)),
									new ColorSequenceKeypoint(0.510381, Color3.fromRGB(255, 0, 7)),
									new ColorSequenceKeypoint(1, Color3.fromRGB(255, 234, 0)),
								])
							}
							Rotation={-90}
						/>

						<uicorner
							key={"UICorner"}
							BottomLeftRadius={new UDim(0.428571, 0)}
							BottomRightRadius={new UDim(0.428571, 0)}
							TopLeftRadius={new UDim(0.428571, 0)}
							TopRightRadius={new UDim(0.428571, 0)}
						/>

						<uistroke
							key={"UIStroke"}
							StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
							Thickness={0.114286}
						/>

						<textlabel
							AnchorPoint={new Vector2(0.5, 0.5)}
							BackgroundTransparency={1}
							FontFace={Theme.Fonts.FredokaOneFace}
							key={"Lbl"}
							Position={UDim2.fromScale(0.5, 0.5)}
							Size={UDim2.fromScale(0.574788, 0.654545)}
							Text={"Fabled"}
							TextColor3={new Color3(1, 1, 1)}
							TextScaled={true}
						>
							<uistroke
								key={"UIStroke"}
								StrokeSizingMode={Enum.StrokeSizingMode.ScaledSize}
								Thickness={0.174603}
							/>

							<uitextsizeconstraint key={"UITextSizeConstraint"} MaxTextSize={22} />
						</textlabel>
					</imagebutton>
				</frame>
			</frame>
		</frame>
	);
}

export function SummonMenuRoot(props: UIMenuProps) {
	return (
		<screengui
			key="SummonMenu"
			ZIndexBehavior={Enum.ZIndexBehavior.Sibling}
			IgnoreGuiInset={true}
			ScreenInsets={Enum.ScreenInsets.None}
		>
			<SummonMenu {...props} />
		</screengui>
	);
}
