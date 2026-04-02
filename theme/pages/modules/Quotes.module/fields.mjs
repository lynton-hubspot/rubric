import Field from "../_fields/Field.mjs";
import Quote from "../_fields/content/Quote.mjs";
import ResponsiveSlider from "../_fields/content/ResponsiveSlider.mjs";
import Advanced from "../_fields/global/Advanced.mjs";
import Styles from "../_fields/styles/Styles.mjs";
import ModuleStyles from "../_fields/styles/ModuleStyles.mjs";
import SliderStyles from "../_fields/styles/SliderStyles.mjs";
import ThemeTextStyles from "../_fields/styles/ThemeTextStyles.mjs";
import Font from "../_fields/styles/Font.mjs";

export default (fieldOptions) => {
  return [
    Quote({
      name: 'quotes',
      label: 'Quotes',
      occurrence: {
        min: 1,
        sorting_label_field: 'quotes.source_name',
        default: 5
      }
    }),
    ResponsiveSlider({},{
      slider_label: 'Quotes'
    }),
    Advanced(),
    Styles([
      ModuleStyles(),
      Field({
        name: 'text',
        label: 'Text',
        type: 'group',
        children: [
          ...ThemeTextStyles({
            path: ['styles.text'],
            flat: true,
            exclude: ['lists']
          }),
          Font({
            name: 'source',
            label: 'Source',
            exclude: ['dark-mode']
          })
        ]
      }),
      ...SliderStyles({
        flat: true
      })
    ])
  ];
};
