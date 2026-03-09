import { Services } from "@yuri/universal";
import { getMenu } from "shared/UIMenu";

(async () => {
	const { Buttons } = await Services.Get("ui").getUI<quckButtons>("quckButtons");

	const buttonMenuMap = [
		[Buttons.Units, "Units"],
		[Buttons.Codes, "Codes"],
		[Buttons.Items, "Items"],
	] as const;

	for (const [button, menuName] of buttonMenuMap) {
		button.Activated.Connect(async () => {
			(await getMenu(menuName)).Open();
		});
	}
})();
