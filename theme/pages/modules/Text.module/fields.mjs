import ThemeText from "../_fields/content/ThemeText.mjs";
import Advanced from "../_fields/global/Advanced.mjs";
import Styles from "../_fields/styles/Styles.mjs";
import ThemeTextStyles from "../_fields/styles/ThemeTextStyles.mjs";
import ModuleStyles from "../_fields/styles/ModuleStyles.mjs";

export default (fieldOptions) => {
  return [
    ...ThemeText({
      flat: true,
    }),
    Advanced(),
    Styles([
      ModuleStyles(),
      ...ThemeTextStyles({
        path: ['styles'],
        flat: true
      })
    ])
  ];
};
