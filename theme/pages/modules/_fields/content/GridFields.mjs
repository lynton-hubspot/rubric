import flatChildren from "../utility/flatChildren.mjs";
import filterChildren from "../utility/filterChildren.mjs";

const defaultGridFields = {
  width_type: 'even',
  max_width: null,
  columns: null,
  rowSpacing: null,
  columnSpacing: null,
  align: 'stretch',
  justify: 'space-evenly'
}

const GridFields = (options = {}, content = {}) => {
  const {
    name = 'grid',
    label = 'Grid',
    exclude = [],
    path = [],
    visibility = {},
    flat = false
  } = options;

  const {
    width_type,
    max_width,
    columns,
    rowSpacing,
    columnSpacing,
    justify,
    align
  } = {
    ...defaultGridFields,
    ...content
  }

  const childPath = flat ? path : [...path, name];

  const children = [
    {
      name: 'width_type',
      label: 'Width Type',
      type: 'choice',
      inline_help_text: 'Fit to Content and Max Width will fit as many items into a row as will fit. Even will give the option to set the max number of columns to a row.',
      choices: ['Even','Fit to Content','Max Width'],
      default: width_type
    },
    {
      name: 'max_width',
      label: 'Max Width',
      type: 'number',
      min: 0,
      suffix: "px",
      default: max_width,
      visibility: {
        controlling_field: 'width_type',
        operator: 'EQUAL',
        controlling_value_regex: 'max-width'
      }
    },
    {
      name: 'columns',
      label: `Items Per Row:`,
      type: 'number',
      min: 1,
      default: columns,
      visibility: {
        controlling_field: 'width_type',
        operator: 'EQUAL',
        controlling_value_regex: 'even'
      }
    },
    {
      name: 'row_spacing',
      label: `Spacing Between Rows:`,
      type: 'number',
      min: 0,
      suffix: 'px',
      default: rowSpacing
    },
    {
      name: 'column_spacing',
      label: `Spacing Between Items:`,
      type: 'number',
      min: 0,
      suffix: 'px',
      default: columnSpacing
    },
    {
      name: 'align',
      label: 'Align Content',
      type: 'choice',
      inline_help_text: 'How the items should align vertically with each other.',
      choices: [
        [
          'stretch',
          'Stretch'
        ],
        [
          'center',
          'Center'
        ],
        [
          'flex-start',
          'Top'
        ],
        [
          'flex-end',
          'Bottom'
        ]
      ],
      default: align
    },
    {
      name: 'justify',
      label: 'Justify Content',
      type: 'choice',
      inline_help_text: 'How the items should align horizontally within the row. Some options will only be noticeable on non-even columns and/or in rows that do not contain the max number of columns.',
      choices: [
        [
          'normal',
          'Default'
        ],
        [
          'start',
          'Left'
        ],
        [
          'center',
          'Center'
        ],
        [
          'end',
          'Right'
        ],
        [
          'space-between',
          'Space Between'
        ],
        [
          'space-around',
          'Space Around',
        ],
        [
          'space-evenly',
          'Space Evenly'
        ]
      ],
      default: justify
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
      children: filterChildren(children, exclude)
    }
  )
}

export default GridFields;
export {
  defaultGridFields
};