import Field from "../Field.mjs";

const DarkMode = (defaultValue = false, path = ['styles'], context = 'module') => {
  return Field(
    {
      name: 'dark_mode',
      path,
      label: "Dark Mode",
      type: "boolean",
      default: defaultValue,
      display: "toggle",
      help_text: `Turn this on if the ${context} appears on a dark background.`
    },
  );
};

export default DarkMode;
