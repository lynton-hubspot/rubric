const visibility = (path, operator, regex, flat = false) => {
  if (flat) {
    return {
      controlling_field_path: path,
      controlling_value_regex: regex,
      operator: operator
    }
  } else {
    return {
      visibility: {
        controlling_field_path: path,
        controlling_value_regex: regex,
        operator: operator
      }
    }
  }
}

export default visibility;