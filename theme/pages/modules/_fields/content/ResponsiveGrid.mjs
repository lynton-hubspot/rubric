import Field from "../Field.mjs";
import filterChildren from "../utility/filterChildren.mjs";
import flatChildren from "../utility/flatChildren.mjs";
import GridFields from "./GridFields.mjs";
import responsiveFields from "../utility/responsiveFields.mjs";

const defaultGridSettings = {
  width_type: ['even', 'even', 'fit-to-content'],
  max_width: [],
  columns: [],
  rowSpacing: [],
  columnSpacing: [],
  align: ['stretch','stretch','stretch'],
  justify: ['space-evenly', 'space-evenly', 'center']
}

const ResponsiveGrid = (options = {}, content = {}) => {
  const {
    name = 'layout',
    label = 'Layout',
    exclude = [],
    path = [],
    visibility = {},
    occurrence = null,
    flat = false,
    expanded = true
  } = options

  const {
    width_type = [],
    max_width = [],
    columns = [],
    rowSpacing = [],
    columnSpacing = [],
    justify = [],
    align = []
  } = {
    ...defaultGridSettings,
    ...content
  }

  const childPath = flat ? path : [...path, name];

  const responsiveChildFields = (name, index) => {
    return [
      ...GridFields({
        flat: true,
        path: [childPath, name]
      },{
        width_type: width_type[index],
        max_width: max_width[index],
        columns: columns[index],
        rowSpacing: rowSpacing[index],
        columnSpacing: columnSpacing[index],
        justify: justify[index],
        align: align[index]
      })
    ]
  }

  if (flat) {
    return flatChildren(responsiveFields(responsiveChildFields, visibility), exclude, path);
  }

  return Field({
    name,
    path,
    label,
    type: "group",
    visibility,
    occurrence,
    expanded,
    children: filterChildren(responsiveFields(responsiveChildFields, visibility), exclude)
  })
};

export default ResponsiveGrid;