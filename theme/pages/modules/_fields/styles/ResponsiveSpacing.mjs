import filterChildren from '../../_fields/utility/filterChildren.mjs';
import Field from '../../_fields/Field.mjs';
import flatChildren from '../../_fields/utility/flatChildren.mjs';

const defaultResponsiveSpacing = {
  spacing_desktop: {},
  spacing_tablet: {},
  spacing_mobile: {}
};

const ResponsiveSpacing = (options = {}, content = {}) => {
  const {
    type = 'spacing',
    name = 'spacing',
    label = 'Spacing',
    exclude = [],
    path = [],
    visibility = {},
    hideMargin = false,
    flat = false
  } = options;

  const {
    spacing_desktop,
    spacing_tablet,
    spacing_mobile
  } = {
    ...defaultResponsiveSpacing,
    ...content
  };

  const childPath = flat ? path : [...path, name];

  const marginVisibility = () => {
    if (hideMargin) {
      return {
        hidden_subfields: {
          margin: true
        }
      }
    }
  }

  let children = [
    {
      name: 'desktop',
      label: 'Desktop',
      type: 'spacing',
      visibility: {
        ...marginVisibility
      },
      default: spacing_desktop
    },
    {
      name: 'tablet',
      label: 'Tablet',
      type: 'spacing',
      visibility: {
        ...marginVisibility
      },
      default: spacing_tablet
    },
    {
      name: 'mobile',
      label: 'Mobile',
      type: 'spacing',
      visibility: {
        ...marginVisibility
      },
      default: spacing_mobile
    }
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

export default ResponsiveSpacing;
