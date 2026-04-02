import filterChildren from "../utility/filterChildren.mjs";
import flatChildren from '../utility/flatChildren.mjs';
import Field from "../Field.mjs";
import Font from "./Font.mjs";
import BoxStyles from "./BoxStyles.mjs";

const defaultFieldStylesContent = {
  height: null,
  field_label: null,
  help_text: null,
  input_text: null,
  input_placeholder: null,
  box_styles: null
};

const FieldStyles = (options = {}, content = {}) => {
  const {
    name = 'fields',
    label = 'Fields',
    exclude = [],
    path = [],
    visibility = {},
    flat = false
  } = options;

  const {
    field_label,
    help_text,
    input_text,
    input_placeholder,
    box_styles
  } = {
    ...defaultFieldStylesContent,
    ...content
  };

  const childPath = flat ? path : [...path, name];

  const children = [
    Font({
      name: 'field_label',
      label: 'Label',
      exclude: ['font_hover'],
      path: childPath
    }, field_label),
    Font({
      name: 'help_text',
      label: 'Help Text',
      exclude: ['font_hover'],
      path: childPath
    }, help_text),
    Font({
      name: 'input_placeholder',
      label: 'Input Placeholder',
      exclude: ['font_hover','margin'],
      path: childPath
    }, input_placeholder),
    Font({
      name: 'input_text',
      label: 'Input Text',
      exclude: ['font_hover','margin'],
      path: childPath
    }, input_text),
    ...BoxStyles({
      box_type: "field",
      flat: true,
      path: childPath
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
      children: filterChildren(children, exclude),
    },
  )
};

export default FieldStyles;
export {
  defaultFieldStylesContent,
};
