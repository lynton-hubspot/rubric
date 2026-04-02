import BlogPostSettings from "../_fields/content/BlogPostSettings.mjs"
import PageSettings from "../_fields/content/PageSettings.mjs";

export default (fieldOptions) => {
  return [
    PageSettings({
      exclude: ['add_social_meta','social_meta']
    }),
    BlogPostSettings()
  ];
};
