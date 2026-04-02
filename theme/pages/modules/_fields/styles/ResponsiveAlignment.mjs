import filterChildren from '../../_fields/utility/filterChildren.mjs';
import Field from '../../_fields/Field.mjs';
import flatChildren from '../../_fields/utility/flatChildren.mjs';
import Alignment from './Alignment.mjs';

const defaultResponsiveAlignmentContent = {
  align_desktop: null,
  align_tablet: null,
  align_mobile: null
};

const ResponsiveAlignment = (options = {}, content = {}) => {
  const {
    type = 'alignment',
    name = 'alignment',
    label = 'Alignment',
    exclude = [],
    path = [],
    visibility = {},
    flat = false
  } = options;

  const {
    align_desktop,
    align_tablet,
    align_mobile
  } = {
    ...defaultResponsiveAlignmentContent,
    ...content
  };

  const childPath = flat ? path : [...path, name];

  let children = [
    Alignment({
      type: type,
      name: 'desktop',
      label: 'Desktop',
      path: childPath
    }, align_desktop),
    Alignment({
      type: type,
      name: 'tablet',
      label: 'Tablet',
      path: childPath
    }, align_tablet),
    Alignment({
      type: type,
      name: 'mobile',
      label: 'Mobile',
      path: childPath
    }, align_mobile)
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

export default ResponsiveAlignment;
