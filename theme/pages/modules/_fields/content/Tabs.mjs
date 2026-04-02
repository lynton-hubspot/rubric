import Field from "../Field.mjs";

const Tabs = (options = {}, content = null) => {
  const {
    name = 'tabs',
    label = 'Tabs',
    path = [],
    visibility = {},
    count = 1,
    min = 1,
    max = null,
    children = [],
  } = options;

  return Field({
    name,
    path,
    label,
    type: "group",
    inline_help_text: "Tabs will only be rendered if there is more than one tab item.",
    visibility,
    default: content,
    occurrence: {
      min,
      max,
      sorting_label_field: `${name}.tab_title`,
      default: Math.max(min, count),
    },
    children: [
      {
        name: "tab_title",
        label: "Title",
        required: true,
        type: "text",
        default: "Tab Title",
        inline_help_text: "Appears in the tab navigation."
      },
      ...children
    ]
  });
};

export default Tabs;
