const toTitleCase = s => s.replace(/^_*(.)|_+(.)/g, (s, c, d) => c ? c.toUpperCase() : ' ' + d.toUpperCase());

// where "children" is a callback that returns the children for each group
const responsiveFields = (children, visibility) => {
  return ['desktop', 'tablet', 'mobile'].map((name, index) => ({
    name,
    label: toTitleCase(name),
    type: 'group',
    visibility,
    children: children(name, index)
  }));
};

export default responsiveFields;
