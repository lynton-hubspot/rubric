import filterChildren from "../utility/filterChildren.mjs";
import groupDefaultValue from "../utility/groupDefaultValue.mjs";
import Field from "../Field.mjs";
import ThemeText from "./ThemeText.mjs";
import flatChildren from "../utility/flatChildren.mjs";
import fieldVisibility from "../utility/visibility.mjs";

const defaultFormOptions = {
  single_line_form: false,
  inset_labels: false,
  multistep: false,
  form: {
    response_type: "redirect",
    message: "Thanks for submitting the form."
  },
  text: {
    elements: ['heading'],
    heading: null,
    semantic_heading_level: 3,
    style_heading_level: 3
  },
};

const Form = (options = {}, content = {}) => {
  const {
    name = 'form',
    label = 'Form',
    exclude = ['buttons'],
    path = [],
    visibility = {},
    occurrence = null,
    expanded = false,
    flat = false,
  } = options;

  const {
    single_line_form,
    inset_labels,
    multistep,
    form,
    text,
    formGroup = groupDefaultValue(occurrence),
  } = {
    ...defaultFormOptions,
    ...content,
  };

  const childPath = flat ? path : [...path, name];

  const childVisibilityElement = (element) => {
    return [...childPath, element].join('.')
  }

  const children = [
    ThemeText({
      path: childPath,
      name: 'form_heading',
      label: 'Form Heading',
      visibility
    }, text),
    Field({
      name: 'form_layout',
      label: 'Form Layout',
      type: 'group',
      visibility,
      children: [
        {
          name: 'multistep',
          label: 'Multi-Step Form?',
          inline_help_text: 'Form will be split into navigable sections after every Rich Text in the form.',
          type: 'boolean',
          default: multistep,
          ...fieldVisibility(childVisibilityElement('form_layout.single_line_form'),'EQUAL',false)
        },
        {
          name: 'single_line_form',
          label: 'Single Line Form?',
          type: 'boolean',
          inline_help_text: 'If there is only one field in the form, checking this will move the submit button to be on the same line as the field.',
          visibility,
          default: single_line_form,
          ...fieldVisibility(childVisibilityElement('form_layout.multistep'),'EQUAL',false)
        },
        {
          name: 'inset_labels',
          label: 'Inset Labels?',
          type: 'boolean',
          inline_help_text: 'Moves labels inside of input fields when empty and not in focus. Does not apply to checkbox, radio, file, select, or fields with placeholder text.',
          visibility,
          default: inset_labels
        },
        {
          name: 'button_position',
          label: 'Button Position',
          type: 'choice',
          choices: ['Left','Center','Right','Full'],
          default: 'center',
          visibility_rules: "ADVANCED",
          advanced_visibility: {
            boolean_operator: "AND",
            criteria: [
              visibility,
              {
                controlling_field: childPath ? [...childPath, "form_layout.single_line_form"].join('.') : "single_line_form",
                controlling_value_regex: false,
                operator: "EQUAL",
              }
            ]
          }
        }
      ]
    }),
    {
      name: 'form_strings',
      label: 'Form Strings',
      type: 'group',
      children: [
        {
          name: 'step_text',
          label: 'Step Progress Text',
          type: 'text',
          inline_help_text: 'Text displayed for each step in the progress bar. Use % to dictate where to insert the step number.',
          required: true,
          default: 'Step %'
        },
        {
          name: 'finish_text',
          label: 'Step Last Text',
          type: 'text',
          required: true,
          inline_help_text: 'Text displayed for the last step in the progress bar.',
          default: 'Finish'
        },
        {
          name: 'next_button_text',
          label: 'Next Button Text',
          type: 'text',
          required: true,
          inline_help_text: 'Text displayed in the next button at the end of each form section.',
          default: 'Continue'
        }
      ],
      visibility_rules: "ADVANCED",
      advanced_visibility: {
        boolean_operator: "AND",
        criteria: [
          visibility,
          {
            controlling_field: childPath ? [...childPath, "form_layout.multistep"].join('.') : "form_layout.multistep",
            operator: "EQUAL",
            controlling_value_regex: true
          }
        ]
      }
    },
    {
      name: "hs_form",
      label: "Form",
      type: "form",
      visibility,
      default: form
    },
    {
      name: "notifications_are_overridden",
      label: "Send form notifications to specified email addresses instead of the form defaults",
      default: false,
      type: "boolean",
      display: "checkbox",
      visibility_rules: "ADVANCED",
      advanced_visibility: {
        boolean_operator: "AND",
        criteria: [
          visibility,
          {
            controlling_field: childPath ? [...childPath, "hs_form"].join('.') : "hs_form",
            controlling_value_regex: "^((?!\\\"form_type\\\":\\\"TICKET_FORM\\\").)*$",
            operator: "MATCHES_REGEX",
          }
        ]
      }
    },
    {
      name: "notifications_override_email_addresses",
      label: "Email Addresses",
      type: "email",
      allow_custom_email_addresses: false,
      visibility_rules: "ADVANCED",
      advanced_visibility: {
        boolean_operator: "AND",
        criteria: [
          visibility,
          {
            controlling_field: childPath ? [...childPath, "notifications_are_overridden"].join('.') : "notifications_are_overridden",
            controlling_value_regex: "true",
            operator: "EQUAL"
          }
        ]
      }
    },
    {
      name: "sfdc_campaign",
      label: "Salesforce campaign",
      type: "salesforcecampaign",
      visibility
    },
  ];

  if (flat) {
    return flatChildren(children, exclude, path);
  }

  return Field(
    {
      name,
      expanded,
      path,
      label,
      type: "group",
      visibility,
      occurrence,
      default: formGroup,
      children: filterChildren(children, exclude),
    },
  )
};

export default Form;
export {
  defaultFormOptions,
};
