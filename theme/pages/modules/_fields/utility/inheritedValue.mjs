const inheritedValue = (value, type) => {
  if (!value || value == null) {
    return
  } else if (typeof value === 'object' || type == 'props') {
    if (Object.keys(value).length === 0 || Object.values(value).every(x => x === null || x === '')) {
      return
    } else {
      return {
        inherited_value: {
          property_value_paths: value
        }
      }
    }
  } else {
    return {
      inherited_value: {
        default_value_path: value
      }
    }
  }
}

export default inheritedValue