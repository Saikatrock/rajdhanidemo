import { FOOD_MENU } from "../data";
import MenuPage from "./MenuPage";

export default function Restaurant(props) {
  return <MenuPage side="food" menu={FOOD_MENU} {...props} />;
}
