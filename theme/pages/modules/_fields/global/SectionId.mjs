import Field from "../Field.mjs";

const SectionId = (defaultValue = '', required = false) => {
  return Field(
    {
      name: 'section_id',
      label: "Section ID",
      help_text: "This allows you to set the module's ID, which you can use to create an anchor link that will take the user directly to this module. Enter the URL of the page, followed by a <code>#</code> hashtag symbol, followed by this section ID.",
      validation_regex: "[^\\s]+",
      allow_new_line: false,
      show_emoji_picker: false,
      type: "text",
      required,
      default: defaultValue,
    }
  );
};

export default SectionId;
