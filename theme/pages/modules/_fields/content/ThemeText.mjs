import groupDefaultValue from '../utility/groupDefaultValue.mjs';
import flatChildren from '../utility/flatChildren.mjs';
import filterChildren from '../utility/filterChildren.mjs';
import Field from '../Field.mjs';


const defaultThemeTextContent = {
  elements: ['eyebrow','heading','subheading','body-text'],
  eyebrow: 'Eyebrow Lorem Ipsum',
  heading: 'Lorem Ipsum Dolor Sit Amet',
  subheading: '',
  semantic_heading_level: 2,
  style_heading_level: 2,
  add_heading_link: false,
  heading_link: {},
  text: '<p>Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Donec odio. Quisque volutpat mattis eros. Nullam malesuada erat ut turpis. Suspendisse urna nibh, viverra non, semper suscipit, posuere a, pede. Lorem <a href="https://themes.lyntonweb.com">ipsum dolor sit amet</a>, consectetuer adipiscing elit.</p>',
  text_size: 'default',
  lists_icon: false,
  lists_columns: false,
  lists_columns_desktop: 2,
  lists_columns_tablet: 1,
  lists_columns_mobile: 1
};

const ThemeText = (options = {}, content = {}) => {
  const {
    name = 'text',
    label = 'Text',
    exclude = [],
    path = [],
    visibility = {},
    advanced_visibility = {
      criteria: []
    },
    occurrence = null,
    flat = false,
    lists = true
  } = options;

  const {
    elements,
    eyebrow,
    heading,
    semantic_heading_level,
    style_heading_level,
    add_heading_link,
    heading_link,
    subheading,
    text,
    text_size,
    lists_icon,
    lists_columns,
    lists_columns_desktop,
    lists_columns_tablet,
    lists_columns_mobile,
    theme_text = groupDefaultValue(occurrence),
  } = {
    ...defaultThemeTextContent,
    ...content,
  };

  const childPath = flat ? path : [...path, name];

  if (!lists) {
    const listFields = ['lists_icon','lists_columns','lists_column_count_desktop','lists_column_count_tablet','lists_column_count_mobile'];
    exclude.push(...listFields);
  }

  const elementVisibility = (element) => {
    return {
      controlling_field_path: [...childPath, "visible_elements"].join('.'),
      controlling_value_regex: `\\b${element}`,
      operator: "MATCHES_REGEX"
    }
  }

  const childVisibilityElement = (element) => {
    return [...childPath, element].join('.')
  }

  const hasHeadingVisibility = {
    controlling_field_path: childVisibilityElement("heading"),
    operator: "NOT_EMPTY",
  };

  const hasListColumnsVisibility = {
    visibility_rules: "ADVANCED",
    advanced_visibility: {
      boolean_operator: "AND",
      criteria: [
        visibility,
        ...advanced_visibility.criteria,
        elementVisibility('body-text'),
        {
          controlling_field_path: childVisibilityElement('text'),
          operator: 'MATCHES_REGEX',
          controlling_value_regex: '<ul>|<ol>'
        },
        {
          controlling_field_path: childVisibilityElement('lists_columns'),
          operator: 'EQUAL',
          controlling_value_regex: true
        }
      ]
    }
  };

  const children = [
    {
      name: 'visible_elements',
      label: 'Select text elements you want to appear:',
      type: 'choice',
      multiple: true,
      reordering_enabled: false,
      display: 'checkbox',
      choices: ['Eyebrow','Heading','Subheading','Body Text'],
      default: elements,
      visibility_rules: "ADVANCED",
      advanced_visibility: {
        boolean_operator: "AND",
        criteria: [
          visibility,
          ...advanced_visibility.criteria
        ]
      }
    },
    {
      name: 'eyebrow',
      label: 'Eyebrow Text',
      type: 'text',
      default: eyebrow,
      visibility_rules: "ADVANCED",
      advanced_visibility: {
        boolean_operator: "AND",
        criteria: [
          visibility,
          ...advanced_visibility.criteria,
          elementVisibility('eyebrow')
        ]
      }
    },
    {
      name: "heading",
      label: "Heading",
      type: "text",
      allow_new_line: true,
      default: heading,
      visibility_rules: "ADVANCED",
      advanced_visibility: {
        boolean_operator: "AND",
        criteria: [
          visibility,
          ...advanced_visibility.criteria,
          elementVisibility('heading')
        ]
      }
    },
    {
      name: "semantic_heading_level",
      label: "Semantic Heading Level",
      required: true,
      type: "number",
      default: semantic_heading_level,
      min: 1,
      max: 6,
      prefix: "h",
      help_text: "Headings should form a hierarchy on the page without skipping levels. For example, an h3 should not appear without an h2 preceding it somewhere.",
      inline_help_text: "HTML element to use for this heading.",
      visibility_rules: "ADVANCED",
      advanced_visibility: {
        boolean_operator: "AND",
        criteria: [
          elementVisibility('heading'),
          hasHeadingVisibility,
          visibility,
          ...advanced_visibility.criteria
        ]
      }
    },
    {
      name: "style_heading_level",
      label: "Style Heading Level",
      required: true,
      type: "number",
      default: style_heading_level,
      min: 1,
      max: 6,
      prefix: "h",
      inline_help_text: "Match the styles of another heading level, regardless of the semantic element level.",
      visibility_rules: "ADVANCED",
      advanced_visibility: {
        boolean_operator: "AND",
        criteria: [
          elementVisibility('heading'),
          hasHeadingVisibility,
          visibility,
          ...advanced_visibility.criteria
        ]
      }
    },
    {
      name: 'add_heading_link',
      label: 'Add link to heading',
      type: 'boolean',
      display: 'toggle',
      default: add_heading_link,
      visibility_rules: "ADVANCED",
      advanced_visibility: {
        boolean_operator: "AND",
        criteria: [
          elementVisibility('heading'),
          hasHeadingVisibility,
          visibility,
          ...advanced_visibility.criteria
        ]
      }
    },
    {
      name: "heading_link",
      label: "Heading Link",
      type: "link",
      default: heading_link,
      visibility_rules: "ADVANCED",
      advanced_visibility: {
        boolean_operator: "AND",
        criteria: [
          elementVisibility('heading'),
          hasHeadingVisibility,
          visibility,
          ...advanced_visibility.criteria,
          {
            controlling_field_path: childVisibilityElement('add_heading_link'),
            operator: 'EQUAL',
            controlling_value_regex: true
          }
        ]
      }
    },
    {
      name: "subheading",
      label: "Subheading",
      type: "richtext",
      enabled_features: ["standard_emphasis","link"],
      default: subheading,
      visibility_rules: "ADVANCED",
      advanced_visibility: {
        boolean_operator: "AND",
        criteria: [
          visibility,
          ...advanced_visibility.criteria,
          elementVisibility('subheading')
        ]
      }
    },
    {
      name: "text",
      label: "Text",
      type: "richtext",
      default: text,
      visibility_rules: "ADVANCED",
      advanced_visibility: {
        boolean_operator: "AND",
        criteria: [
          visibility,
          ...advanced_visibility.criteria,
          elementVisibility('body-text')
        ]
      }
    },
    {
      name: "text_size",
      label: "Text Size",
      inline_help_text: "Changes paragraph text to match one of the body presets in the Theme Settings.",
      type: 'choice',
      choices: ['Default','Medium','Small','Tiny'],
      default: text_size,
      visibility_rules: "ADVANCED",
      advanced_visibility: {
        boolean_operator: "AND",
        criteria: [
          visibility,
          ...advanced_visibility.criteria,
          elementVisibility('body-text'),
          {
            controlling_field_path: childVisibilityElement('text'),
            operator: 'NOT_EMPTY'
          }
        ]
      }
    },
    {
      name: "lists_icon",
      label: "Make list into icon list",
      type: 'boolean',
      default: lists_icon,
      visibility_rules: "ADVANCED",
      advanced_visibility: {
        boolean_operator: "AND",
        criteria: [
          visibility,
          ...advanced_visibility.criteria,
          elementVisibility('body-text'),
          {
            controlling_field_path: childVisibilityElement('text'),
            operator: 'MATCHES_REGEX',
            controlling_value_regex: '<ul>'
          }
        ]
      }
    },
    {
      name: "lists_columns",
      label: "Split list into columns",
      type: "boolean",
      default: lists_columns,
      visibility_rules: "ADVANCED",
      advanced_visibility: {
        boolean_operator: "AND",
        criteria: [
          visibility,
          ...advanced_visibility.criteria,
          elementVisibility('body-text'),
          {
            controlling_field_path: childVisibilityElement('text'),
            operator: 'MATCHES_REGEX',
            controlling_value_regex: '<ul>|<ol>'
          }
        ]
      }
    },
    {
      name: "lists_column_count_desktop",
      label: "List Column Count (Desktop)",
      type: "number",
      suffix: " Columns",
      min: 1,
      max: null,
      default: lists_columns_desktop,
      ...hasListColumnsVisibility
    },
    {
      name: "lists_column_count_tablet",
      label: "List Column Count (Tablet)",
      type: "number",
      suffix: " Columns",
      min: 1,
      max: null,
      default: lists_columns_tablet,
      ...hasListColumnsVisibility
    },
    {
      name: "lists_column_count_mobile",
      label: "List Column Count (Mobile)",
      type: "number",
      suffix: " Columns",
      min: 1,
      max: null,
      default: lists_columns_mobile,
      ...hasListColumnsVisibility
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
      default: theme_text,
      children: filterChildren(children, exclude),
    },
  )
}

export default ThemeText;

export { defaultThemeTextContent };
