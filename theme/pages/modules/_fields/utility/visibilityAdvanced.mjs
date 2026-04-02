const visibilityAdvanced = (operator, criteria) => {
  const criteria_object = []

  criteria.forEach(value => {
    criteria_object.push({
      controlling_field_path: value[0],
      controlling_value_regex: value[2],
      operator: value[1]
    })
  });

  return {
    visibility_rules: "ADVANCED",
    advanced_visibility: {
      boolean_operator: operator,
      criteria: criteria_object
    }
  }
}

export default visibilityAdvanced;