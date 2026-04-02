import Field from "../Field.mjs";

const linkCardStyleChoices = [
  [
    "feature",
    "Feature",
  ],
  [
    "boxed-in",
    "Boxed In",
  ],
  [
    "normal",
    "Normal",
  ],
];

const LinkCardStyles = (options = {}) => {
  const {
    name = 'link_cards',
    path = ['styles'],
  } = options;

  return Field(
    {
      name,
      path,
      type: 'group',
      label: 'Link Cards',
      children: [
        {
          name: "gutter",
          label: "Gutter",
          type: "number",
          min: 0,
          max: 100,
          suffix: "px",
        },
        {
          name: "cards_per_row",
          label: "Cards Per Row",
          required: true,
          type: "number",
          default: 3,
          min: 1,
          max: 12,
          visibility: {
            controlling_field: "link_card_style",
            controlling_value_regex: "feature",
            operator: "NOT_EQUAL",
          },
        },
        {
          name: "cards_per_row_tablet",
          label: "Cards Per Row (Tablet)",
          required: true,
          type: "number",
          default: 2,
          min: 1,
          max: 12,
          visibility: {
            controlling_field: "link_card_style",
            controlling_value_regex: "feature",
            operator: "NOT_EQUAL",
          }
        },
        {
          name: "link_card_style",
          label: "Link Card Style",
          required: true,
          type: "choice",
          default: "boxed-in",
          choices: linkCardStyleChoices,
        },
      ],
    },
  );
};

export default LinkCardStyles;
export {
  linkCardStyleChoices,
};
