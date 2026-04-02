import Field from "../Field.mjs";
import flatChildren from "../utility/flatChildren.mjs";
import filterChildren from "../utility/filterChildren.mjs";
import fieldVisibility from '../utility/visibility.mjs';

const defaultScrollbarStyles = {
  width: 'thin',
  background_color: {},
  foreground_color: {}
}

const ScrollbarStyles = (options = {}, content = {}) => {
  const {
    name = 'scrollbar',
    label = 'Scrollbar',
    exclude = [],
    path = ['styles'],
    visibility = {},
    flat = false
  } = options

  const {
    width,
    background_color,
    foreground_color
  } = {
    ...defaultScrollbarStyles,
    ...content
  }

  const childPath = flat ? path : [...path, name];

  const children = [
    {
      name: 'width',
      label: 'Width',
      type: 'choice',
      choices: ['Thin', 'Auto', 'None'],
      default: width,
      inline_help_text: 'If "None" is selected, the results will still scroll but the scrollbar will not be visible.'
    },
    {
      name: 'background_color',
      label: 'Background Color',
      type: 'color',
      default: background_color,
      ...fieldVisibility(`${childPath.join('.')}.width`, 'NOT_EQUAL', 'none')
    },
    {
      name: 'foreground_color',
      label: 'Foreground Color',
      type: 'color',
      default: foreground_color,
      ...fieldVisibility(`${childPath.join('.')}.width`, 'NOT_EQUAL', 'none')
    }
  ]

  if (flat) {
    return flatChildren(children, exclude, path);
  }

  return Field(
    {
      name,
      path,
      label,
      type: 'group',
      visibility,
      children: filterChildren(children, exclude)
    }
  )
}

export default ScrollbarStyles;