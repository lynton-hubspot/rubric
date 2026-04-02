const filterChildren = (children, exclude = []) => {
  if (!Array.isArray(exclude)) throw new Error('Exclude in filterChildren should be an array.');
  return children.filter(child => !exclude.includes(child.name) && !exclude.includes(child.visibility?.controlling_field)).map(child => {
    if (child.children) {
      return {
        ...child,
        children: filterChildren(child.children, exclude),
      }
    }
    return child;
  });
};

export default filterChildren;