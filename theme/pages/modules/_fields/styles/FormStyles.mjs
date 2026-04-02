import { PADDING_VISIBILITY } from "../constants.mjs";
import spacingValue from "../utility/spacingValue.mjs";
import filterChildren from "../utility/filterChildren.mjs";
import Field from "../Field.mjs";
import DarkMode from "./DarkMode.mjs";
import BoxStyles from "./BoxStyles.mjs";
import ThemeTextStyles from "./ThemeTextStyles.mjs";
import Font from "./Font.mjs";
import ButtonStyles from "./ButtonStyles.mjs";

const defaultFormStylesContent = {
  dark_mode: false,
  heading: {
    alignment: {
      text_align: "CENTER"
    }
  },
  box_styles: {}
}

const FormStyles = (options = {}, content = {}) => {
  const {
    name = 'form',
    label = 'Form',
    exclude = [],
    path = ['styles'],
    visibility = {},
  } = options;

  const {
    dark_mode,
    heading,
    box_styles
  } = {
    ...defaultFormStylesContent,
    ...content,
  };

  const childPath = [...path, name];

  const children = [
    DarkMode(dark_mode, childPath, 'form'),
    ThemeTextStyles({
      name: 'heading',
      label: 'Heading',
      path: childPath,
      inline_help_text: 'Only applies to the Form Heading group. Rich Text in the form itself should be styled in the form editor.',
      exclude: ['lists']
    }, heading),
    Field({
      name: 'multistep',
      label: 'Multistep Progress Bar',
      type: 'group',
      children: [
        {
          name: 'line',
          label: 'Line',
          type: 'group',
          children: [
            {
              name: 'color',
              label: 'Color',
              type: 'color'
            },
            {
              name: 'height',
              label: 'Height',
              type: 'number',
              min: 0,
              suffix: 'px',
              placeholder: 2
            }
          ]
        },
        {
          name: 'steps_dot',
          label: 'Steps Dot',
          type: 'group',
          children: [
            {
              name: 'size',
              label: 'Size',
              type: 'number',
              min: 5,
              suffix: 'px',
              display_width: 'half_width',
              placeholder: 20
            },
            {
              name: 'radius',
              label: 'Radius',
              type: 'number',
              min: 0,
              suffix: 'px',
              display_width: 'half_width',
              placeholder: 100
            },
            {
              name: 'background_color_current',
              label: 'Background Color (Current/Previous)',
              type: 'color'
            },
            {
              name: 'border_current',
              label: 'Border (Current/Previous)',
              type: 'border'
            },
            {
              name: 'background_color_next',
              label: 'Background Color (Next)',
              type: 'color'
            },
            {
              name: 'border_next',
              label: 'Border  (Next)',
              type: 'border'
            }
          ]
        },
        Font({
          path: [...childPath, 'multistep'],
          name: 'steps_label',
          label: 'Steps Label',
          path: childPath,
          exclude: ['margin']
        }),
        {
          name: 'spacing',
          label: 'Spacing',
          type: 'spacing'
        }
      ]
    }),
    Field({
      name: 'fields',
      label: 'Fields (Global)',
      type: 'group',
      children: [
        Font({
          path: [...childPath, 'fields'],
          name: 'field_label',
          label: 'Field Label'
        }),
        Font({
          path: [...childPath, 'fields'],
          name: 'help_text',
          label: 'Help Text'
        }),
        Font({
          path: [...childPath, 'fields'],
          exclude: ['margin'],
          name: 'input_text',
          label: 'Input Text'
        }),
        Font({
          path: [...childPath, 'fields'],
          name: 'input_placeholder',
          exclude: ['margin'],
          label: 'Input Placeholder'
        }),
        ...BoxStyles({
          path: [...childPath, 'fields'],
          box_type: 'field',
          exclude: ['box_shadow'],
          flat: true
        })
      ]
    }),
    {
      name: 'single',
      label: 'Single Line Fields',
      help_text: 'Text, number, dropdown, file upload, and date fields.',
      type: 'group',
      children: [
        {
          name: 'height',
          label: 'Height',
          type: 'number',
          suffix: 'px',
          step: 1,
          min: 24
        }
      ]
    },
    {
      name: 'multiline',
      label: 'Multi-line Fields',
      type: 'group',
      children: [
        {
          name: 'height',
          label: 'Height',
          type: 'number',
          suffix: 'px',
          step: 1,
          min: 24
        }
      ]
    },
    Field({
      name: 'choice',
      label: 'Choice Fields',
      help_text: 'Checkboxes and radio inputs.',
      type: 'group',
      children: [
        {
          name: 'height',
          label: 'Height',
          type: 'number',
          suffix: 'px',
          step: 1,
          min: 17
        },
        ...BoxStyles({
          path: [...childPath, 'choice'],
          exclude: ['spacing','background_color_error','border_color_error'],
          box_type: 'field',
          flat: true
        })
      ]
    }),
    {
      name: 'select_arrow',
      label: 'Select Arrow',
      type: 'group',
      children: [
        {
          name: 'color',
          label: 'Color',
          type: 'color'
        },
        {
          name: 'size',
          label: 'Size',
          type: 'number',
          suffix: 'px',
          step: 1
        }
      ]
    },
    ButtonStyles({
      name: 'file_upload',
      label: 'File Upload Button',
      path: childPath,
      exclude: ['arrow','arrow_color','arrow_color_hover']
    }),
    Field({
      name: 'legal',
      label: 'Legal Text',
      type: 'group',
      children: [
        ...Font({
          path: [...childPath, 'legal'],
          exclude: ['font_hover','margin'],
          flat: true
        }),
        {
          name: 'choice_height',
          label: 'Checkbox/Radio Size',
          type: 'number',
          suffix: 'px',
          step: 1,
          min: 17
        }
      ]
    }),
    Field({
      name: 'errors',
      label: 'Errors',
      type: 'group',
      children: [
        ...Font({
          path: [...childPath, 'errors'],
          exclude: ['font_hover'],
          flat: true
        })
      ]
    }),
    ButtonStyles({
      name: 'submit_button',
      label: 'Submit Button',
      path: childPath,
      exclude: []
    },{
      inherit: {
        arrow: 'theme.forms.submit_button.text.arrow'
      }
    }),
    ...BoxStyles({
      path: childPath,
      flat: true
    }, box_styles)
  ];

  return Field(
    {
      name,
      path,
      label,
      type: 'group',
      visibility,
      children: filterChildren(children, exclude),
    },
  );
};

export default FormStyles;
export {
  defaultFormStylesContent,
};
