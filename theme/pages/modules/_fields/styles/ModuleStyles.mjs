import filterChildren from '../../_fields/utility/filterChildren.mjs';
import Field from '../../_fields/Field.mjs';
import flatChildren from '../../_fields/utility/flatChildren.mjs';
import Animation from '../../_fields/styles/Animation.mjs';
import ResponsiveAlignment from '../../_fields/styles/ResponsiveAlignment.mjs';
import ResponsiveSpacing from './ResponsiveSpacing.mjs';
import BoxStyles from './BoxStyles.mjs';

const defaultModuleStyles = {
  max_width: null,
  spacing: {},
  alignment: {},
  animation: 'none',
  boxStyles: {}
};

const ModuleStyles = (options = {}, content = {}) => {
  const {
    name = 'module',
    label = 'Module',
    exclude = [],
    path = [],
    visibility = {},
    hideMargin = false,
    flat = false
  } = options;

  const {
    max_width,
    spacing,
    alignment,
    animation,
    boxStyles
  } = {
    ...defaultModuleStyles,
    ...content
  };

  const childPath = flat ? path : [...path, name];

  let children = [
    {
      name: 'max_width',
      label: 'Max Width',
      type: 'number',
      suffix: 'px',
      default: max_width
    },
    Animation('animation', 'Animation', animation, childPath),
    ResponsiveAlignment({
      path: childPath
    }, alignment),
    ...BoxStyles({
      path: ['styles'],
      exclude: ['spacing'],
      flat: true
    }, boxStyles),
    ResponsiveSpacing({
      path: childPath,
      hideMargin
    }, spacing)
  ];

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
  );
};

export default ModuleStyles;