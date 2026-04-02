import filterChildren from "../utility/filterChildren.mjs";
import flatChildren from '../../_fields/utility/flatChildren.mjs';
import Field from "../Field.mjs";
import Font from "./Font.mjs";
import BoxStyles from "./BoxStyles.mjs";
import inheritedValue from "../utility/inheritedValue.mjs";

const defaultButtonStylesContent = {
  font: null,
  description: null,
  arrow: false,
  arrow_color: {},
  arrow_color_hover: {},
  box_styles: {},
  inherit: {
    arrow: null,
    arrow_color: null,
    arrow_color_hover: null
  }
};

const ButtonStyles = (options = {}, content = {}) => {
  const {
    name = 'button',
    label = 'Button',
    exclude = [],
    path = ['styles'],
    visibility = {},
    flat = false,
    tab = false,
    mobile_spacing = false
  } = options;

  const {
    font,
    description,
    arrow,
    arrow_color,
    arrow_color_hover,
    box_styles,
    inherit
  } = {
    ...defaultButtonStylesContent,
    ...content
  };

  const childPath = flat ? path : [...path, name];

  if(!tab) {
    exclude.push('description');
  } else {
    exclude.push(['arrow','arrow_color','arrow_color_hover']);
  }

  const children = [
    {
      name: 'text',
      label: 'Text',
      type: 'group',
      children: [
        ...Font({
          flat: true,
          exclude: ['semantic_heading_level','text_alignment','dark_mode','margin'],
          path: [...childPath, 'text'],
          hover: true
        }, font),
        {
          name: 'arrow',
          label: 'Add Arrow?',
          type: 'boolean',
          default: arrow
        },
        {
          name: 'arrow_color',
          label: 'Icon Color',
          type: 'color',
          default: arrow_color,
          ...inheritedValue(inherit.arrow_color)
        },
        {
          name: 'arrow_color_hover',
          label: 'Icon Color (Hover)',
          type: 'color',
          default: arrow_color_hover,
          ...inheritedValue(inherit.arrow_color_hover)
        },
        Font({
          name: 'description',
          label: 'Description',
          exclude: ['semantic_heading_level','text_alignment','dark_mode','margin'],
          path: [...childPath, 'text'],
          expanded: true,
          hover: true
        }, description),
      ]
    },
    ...BoxStyles({
      path: childPath,
      flat: true,
      box_type: 'hover',
      exclude: ['box_shadow'],
      mobile_spacing: mobile_spacing
    }, box_styles)
  ];

  if (flat) {
    return flatChildren(children, exclude, path);
  }

  return Field(
    {
      name,
      path,
      label,
      type: "group",
      visibility,
      children: filterChildren(children, exclude)
    }
  )
};

export default ButtonStyles;
export {
  defaultButtonStylesContent,
};
