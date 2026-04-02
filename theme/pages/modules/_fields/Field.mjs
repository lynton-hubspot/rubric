import { FIELD_TYPES } from "./constants.mjs";

const mergePath = (a, b) => {
  const newPath = [...a];
  let matching = true;
  b.forEach((item, index) => {
    if (matching && a[index] !== item) matching = false;
    if (!matching) newPath.push(item);
  });
  return newPath;
};

const fieldNameBlacklist = [
  'label',
  'type',
  'name',
  'id',
  'children',
];

const Field = (args) => {
  const { path = [], name } = args;
  const id = [...path, name];

  if (!name || fieldNameBlacklist.includes(name) || /[^a-zA-Z_0-9]/.test(name)) {
    throw new Error(`"${name}" is not allowed as a field name.`);
  }

  const fieldArgs = {
    id: id.join('.'),
    required: false,
    locked: false,
    ...args,
  };
  delete fieldArgs.path;

  if (!FIELD_TYPES.includes(fieldArgs.type)) {
    throw new Error(`"${fieldArgs.type}" on field "${name}" is not a valid field type.`)
  } else if (!fieldArgs.type) {
    throw new Error(`Undefined type for field "${name}".`);
  }

  if (args.occurrence?.sorting_label_field) {
    const newPath = args.occurrence.sorting_label_field.split('.');
    fieldArgs.occurrence.sorting_label_field = mergePath(id, newPath).join('.');
  }

  if (args.visibility?.visibility_rules === 'ADVANCED') {
    const advanced_visibility = fieldArgs.visibility.advanced_visibility;
    fieldArgs.visibility_rules = 'ADVANCED';
    fieldArgs.advanced_visibility = {
      ...advanced_visibility,
      criteria: advanced_visibility.criteria.map(criteria => {
        if (criteria.controlling_field_path) {
          const newPath = criteria.controlling_field_path.split('.');
          return {
            ...criteria,
            controlling_field_path: mergePath(path, newPath).join('.'),
          }
        } else {
          return {
            ...criteria
          }
        }
      }),
    };
    delete fieldArgs.visibility;
  } else if (args.visibility?.controlling_field && !args.visibility.external && path.length > 0) {
    const newPath = args.visibility.controlling_field.split('.');
    fieldArgs.visibility.controlling_field_path = mergePath(path, newPath).join('.');
    delete fieldArgs.visibility.controlling_field
  }

  if (args.type === 'group' && args.children) {
    fieldArgs.children = args.children.map(child => Field({ ...child, path: id }))

    // Fill in any repeater fields that don't have content set.
    if (!args.default || args.default.length < args.occurrence?.default) {
      const childItem = {};
      fieldArgs.children.forEach(child => {
        if (typeof child.default !== 'undefined') childItem[child.name] = child.default;
      });
      if (args.occurrence) {
        const count = args.occurrence.default || 0;
        if (!fieldArgs.default) fieldArgs.default = [];
        fieldArgs.default = [...fieldArgs.default, ...[...Array(count - fieldArgs.default.length)].map(() => childItem)];
      } else {
        fieldArgs.default = childItem;
      }
    }
  }

  if (fieldArgs.occurrence && fieldArgs.default && fieldArgs.default.length !== fieldArgs.occurrence.default) {
    fieldArgs.occurrence.default = fieldArgs.default.length;
  }

  if (args.type === 'choice') {
    if (args.choices?.length < 1) throw new Error(`No choices set for field "${name}".`);
    fieldArgs.choices = fieldArgs.choices.map(choice => {
      if (Array.isArray(choice)) return choice;
      return [choice.toLowerCase().replace(/\ /g,"-"), choice];
    });
  }

  return fieldArgs;
}

export default Field;
