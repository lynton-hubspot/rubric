import Field from '../Field.mjs';

const defaultPlaceholders = {
  custom_id_required: false,
  custom_id: 'custom-identifier',
  custom_classes: 'custom-class',
  custom_styles: '.custom-class {\n color: red\n}'
}

const Advanced = (options = {}, content = {}) => {
  const {
    name = 'advanced',
    label = 'Advanced'
  } = options

  const {
    custom_id_required,
    custom_id,
    custom_classes,
    custom_styles
  } = {
    ...defaultPlaceholders,
    ...content
  }

  const children = [
    {
      name: 'identifier',
      label: 'ID',
      inline_help_text: "Set the module's ID, which can be used to create an anchor link that will take the user directly to this module.",
      validation_regex: "[^\\s]+",
      allow_new_line: false,
      show_emoji_picker: false,
      type: "text",
      custom_id_required,
      placeholder: custom_id,
      default: null,
    },
    {
      name: 'custom_classes',
      label: 'Classes',
      inline_help_text: 'Add custom classes for additional styling.',
      help_text: "",
      validation_regex: "[^\\s]+",
      allow_new_line: false,
      show_emoji_picker: false,
      type: "text",
      placeholder: custom_classes,
      default: null,
    },
    {
      name: 'custom_styles',
      label: 'CSS',
      inline_help_text: 'Add custom CSS styling to the module.',
      help_text: "",
      allow_new_line: true,
      show_emoji_picker: false,
      type: "text",
      placeholder: custom_styles,
      default: null,
    }
  ]

  return Field(
    {
      name,
      type: 'group',
      label,
      children
    }
  )
}

export default Advanced;