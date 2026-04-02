import ThemeText from "../_fields/content/ThemeText.mjs";
import Buttons from "../_fields/content/Buttons.mjs"
import Advanced from "../_fields/global/Advanced.mjs";
import Styles from "../_fields/styles/Styles.mjs";
import ThemeTextStyles from "../_fields/styles/ThemeTextStyles.mjs";
import ModuleStyles from "../_fields/styles/ModuleStyles.mjs";
import spacingValue from "../_fields/utility/spacingValue.mjs";
import responsiveFields from "../_fields/utility/responsiveFields.mjs";
import Field from "../_fields/Field.mjs";

const button_position = ['right','right','bottom'];
const spacing = [50,25,25];

const layoutFields = (name, index) => {
  return [
    {
      name: 'button_position',
      label: 'Button Position',
      type: 'choice',
      choices: ['Left','Right','Bottom'],
      default: button_position[index]
    },
    {
      name: 'spacing',
      label: 'Spacing',
      type: 'number',
      inline_help_text: 'Spacing between the text and the button',
      min: 0,
      suffix: "px",
      default: spacing[index]
    }
  ]
}

export default (fieldOptions) => {
  return [
    ...ThemeText({
      flat: true
    },{
      elements: ['heading','body-text'],
      heading: 'Discover More Career Resources',
      semantic_heading_level: 2,
      style_heading_level: 2,
      text: '<p>Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr</p>'
    }),
    Buttons({
      occurrence: {
        default: 1,
        sorting_label_field: 'buttons.text'
      }
    },{
      style: 'button button--tertiary'
    }),
    Field({
      name: 'layout',
      label: 'Layout',
      type: 'group',
      children: [
        ...responsiveFields(layoutFields)
      ]
    }),
    Advanced(),
    Styles([
      ModuleStyles({},{
        boxStyles: {
          background: {
            inherit: {
              background_color: 'theme.global.colors.backgrounds.medium_dark'
            }
          },
          borders: {
            inherit: {
              radius: 'theme.global.borders.radius'
            }
          }
        },
        spacing: {
          spacing_desktop: {
            padding: spacingValue(8,12,8,12, "%")
          }
        }
      }),
      ...ThemeTextStyles({
        path: ['styles'],
        flat: true
      },{
        alignment: {
          align_desktop: "LEFT",
          align_mobile: "CENTER"
        }
      })
    ], false, true)
  ];
};
