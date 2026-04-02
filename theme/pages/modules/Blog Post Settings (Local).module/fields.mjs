import Field from "../_fields/Field.mjs";
import BlogPostSettings from "../_fields/content/BlogPostSettings.mjs";
import visibility from "../_fields/utility/visibility.mjs";

export default (fieldOptions) => {
  return [
    Field({
      name: 'overwrite',
      label: 'Overwrite Global Settings',
      type: 'boolean',
      display: 'toggle',
      default: false
    }),
    BlogPostSettings({
      ...visibility('overwrite','EQUAL',true)
    })
  ];
};
