import Field from "../_fields/Field.mjs";
import visibility from "../_fields/utility/visibility.mjs";
import Styles from "../_fields/styles/Styles.mjs";
import ModuleStyles from "../_fields/styles/ModuleStyles.mjs";
import Advanced from "../_fields/global/Advanced.mjs";

export default (fieldOptions) => {
  return [
    Field({
      name: 'direction',
      label: 'Direction',
      type: 'choice',
      required: true,
      display: 'radio',
      choices: ['Horizontal','Vertical'],
      default: 'horizontal'
    }),
    Field({
      name: 'horizontal_size',
      label: 'Size',
      type: 'group',
      expanded: true,
      children: [
        {
          name: 'width',
          label: 'Width',
          type: 'number',
          display_width: 'half_width',
          min: 1,
          max: null
        },
        {
          name: 'height',
          label: 'Height',
          type: 'number',
          display_width: 'half_width',
          suffix: 'px',
          min: 1,
          max: null
        },
        {
          name: 'width_unit',
          label: 'Width Unit',
          type: 'choice',
          choices: ['px','%'],
          default: '%'
        }
      ],
      ...visibility('direction','EQUAL','horizontal')
    }),
    Field({
      name: 'vertical_size',
      label: 'Size',
      type: 'group',
      expanded: true,
      children: [
        {
          name: 'width',
          label: 'Width',
          type: 'number',
          display_width: 'half_width',
          min: 1,
          suffix: 'px',
          max: null
        },
        {
          name: 'height',
          label: 'Height',
          type: 'number',
          display_width: 'half_width',
          min: 1,
          suffix: 'px',
          max: null
        }
      ],
      ...visibility('direction','EQUAL','vertical')
    }),
    Advanced(),
    Styles([
      ModuleStyles({},{
        alignment: {
          align_desktop: "center"
        }
      }),
      Field({
        name: 'style',
        label: 'Style',
        type: 'choice',
        choices: ['Solid','Dotted','Dashed','Double','Groove','Ridge','Inset','Outset'],
        default: 'solid'
      }),
      {
        name: 'color',
        label: 'Color',
        type: 'color'
      }
    ])
  ];
};
