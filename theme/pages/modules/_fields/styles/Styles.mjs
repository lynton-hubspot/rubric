import Field from "../Field.mjs";
import DarkMode from "./DarkMode.mjs";

const Styles = (children = [], excludeDarkMode = false, darkMode = false) => {
  if (!excludeDarkMode) {
    children.unshift(DarkMode(darkMode));
  }

  return Field(
    {
      name: 'styles',
      label: "Styles",
      tab: "STYLE",
      type: "group",
      children,
    }
  );
};

export default Styles;
