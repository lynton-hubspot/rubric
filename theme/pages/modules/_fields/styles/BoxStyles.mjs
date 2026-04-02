import filterChildren from '../../_fields/utility/filterChildren.mjs';
import Field from '../../_fields/Field.mjs';
import flatChildren from '../../_fields/utility/flatChildren.mjs';
import Borders from './Borders.mjs';
import BoxShadow from './BoxShadow.mjs';
import Background from './Background.mjs';
import inheritedValue from '../utility/inheritedValue.mjs';

const defaultBoxStyles = {
  background: {},
  borders: {},
  boxshadow: {},
  spacing: {
    padding: {
      top: {
        value: null,
        units: "px"
      },
      bottom: {
        value: null,
        units: "px"
      },
      left: {
        value: null,
        units: "px"
      },
      right: {
        value: null,
        units: "px"
      }
    }
  },
  inherit: {
    spacing: {}
  }
};

const BoxStyles = (options = {}, content = {}) => {
  const {
    name = 'box_styles',
    label = 'Box Styles',
    exclude = [],
    path = [],
    visibility = {},
    margin_visibility = true,
    flat = false,
    box_type = "normal",
    mobile_spacing = false
  } = options;

  const {
    background,
    borders,
    boxshadow,
    spacing,
    spacnig_mobile,
    inherit
  } = {
    ...defaultBoxStyles,
    ...content
  };

  const marginVisibility = () => {
    if (margin_visibility) {
      return {
        visibility: {
          ...visibility,
          hidden_subfields: {
            margin: true
          }
        }
      }
    } else {
      return visibility;
    }
  }

  const childPath = flat ? path : [...path, name];

  let children = [
    Background({
      path: childPath,
      exclude: exclude,
      box_type,
      visibility
    }, background),
    Borders({
      path: childPath,
      exclude: exclude,
      box_type,
      visibility
    }, borders),
    BoxShadow({
      path: childPath,
      exclude: exclude,
      box_type,
      visibility
    }, boxshadow),
    {
      name: 'spacing',
      label: 'Spacing',
      type: 'spacing',
      default: spacing,
      ...marginVisibility(),
      ...inheritedValue(inherit.spacing, 'props')
    },
    {
      name: 'spacing_mobile',
      label: 'Spacing (Mobile)',
      type: 'spacing',
      default: spacing,
      ...marginVisibility(),
      ...inheritedValue(inherit.spacing, 'props')
    }
  ];

  if (box_type == "field") {
    children = children.slice(0, 2).concat(children.slice(2+1));
  }

  if (box_type == "tab") {
    exclude.push('box_shadow');
  }

  if (!mobile_spacing) {
    exclude.push('spacing_mobile');
  }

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

export default BoxStyles;
