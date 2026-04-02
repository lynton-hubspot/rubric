import filterChildren from '../utility/filterChildren.mjs';
import Field from "../Field.mjs";
import placeholderImage from "../utility/placeholderImage.mjs";
import flatChildren from '../utility/flatChildren.mjs';

const defaultIconContent = {
  type: 'fontawesome',
  icon: {
    name: "cog",
    type: "SOLID",
    unicode: "f013"
  },
  icon_size: null,
  icon_image: placeholderImage(40, 40)
}

const Icon = (options = {}, content = {}) => {
  const {
    name = 'icon',
    label = 'Icon',
    exclude = [],
    path = [],
    visibility = {},
    occurrence = null,
    expanded = false,
    flat = false,
    image_resizable = true
  } = options;

  const {
    type,
    icon,
    icon_size,
    icon_image
  } = {
    ...defaultIconContent,
    ...content,
  };

  const childPath = flat ? path : [...path, name];

  const children = [
    {
      name: "icon_type",
      label: "Icon Type",
      type: "choice",
      default: type,
      choices: ['None','FontAwesome','Image']
    },
    {
      name: "fontawesome_icon",
      label: "Icon",
      type: "icon",
      default: icon,
      visibility: {
        controlling_field: "icon_type",
        controlling_value_regex: "fontawesome",
        operator: "EQUAL"
      }
    },
    {
      name: "icon_color",
      label: "Color",
      type: "color",
      visibility: {
        controlling_field: "icon_type",
        controlling_value_regex: "fontawesome",
        operator: "EQUAL",
        hidden_subfields: {
          opacity: true
        }
      },
      default: {}
    },
    {
      name: "icon_size",
      label: "Size",
      type: 'number',
      suffix: 'px',
      step: 1,
      placeholder: 40,
      visibility: {
        controlling_field: "icon_type",
        controlling_value_regex: "fontawesome",
        operator: "EQUAL"
      },
      default: icon_size
    },
    {
      name: "image_icon",
      label: "Icon",
      type: "image",
      default: icon_image,
      inline_help_text: "In most cases, the alt text for this icon should be blank.",
      resizable: image_resizable,
      visibility: {
        controlling_field: "icon_type",
        controlling_value_regex: "image",
        operator: "EQUAL"
      }
    }
  ];

  if (flat) {
    return flatChildren(children, exclude, path, visibility);
  }

  return Field(
    {
      name,
      path,
      type: 'group',
      label,
      visibility,
      occurrence,
      expanded,
      children: filterChildren(children, exclude)
    }
  )
}

export default Icon;
export {
  defaultIconContent,
}
