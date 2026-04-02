import Field from "../Field.mjs";
import filterChildren from "../utility/filterChildren.mjs";
import placeholderImage from "../utility/placeholderImage.mjs";
import ThemeText from "./ThemeText.mjs";

const defaultQuoteContent = {
  quote: {
    elements: ['heading','body-text'],
    heading: "The Best Experience...",
    semantic_heading_level: 3,
    style_heading_level: 3,
    text: '<p>"Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam Voluptua. At Vero Eos Et Accusam Et Justo Duo Dolores Et Ea Rebum. Stet Clita Kasd Gubergren."</p>'
  },
  source_name: "Edna Krabappel",
  source_title: "Curriculum Developer",
  portrait: placeholderImage(470, 485),
};

const Quote = (options = {}, content = {}) => {
  const {
    name = 'quote',
    label = 'Quotes',
    exclude = [],
    path = [],
    visibility = {},
    occurrence = null,
  } = options;

  const {
    quote,
    source_name,
    source_title,
    portrait,
  } = {
    ...defaultQuoteContent,
    ...content,
  }

  const children = [
    ThemeText({
      name: 'quote',
      label: 'Quote',
      path: [name],
      lists: false
    }, quote),
    {
      name: "source_name",
      label: "Source Name",
      type: "text",
      default: source_name
    },
    {
      name: "source_title",
      label: "Source Title",
      type: "text",
      default: source_title
    },
    {
      name: "portrait",
      label: "Portrait",
      type: "image",
      default: portrait,
    }
  ];

  return Field({
    name,
    path,
    label,
    visibility,
    occurrence,
    type: 'group',
    children: filterChildren(children, exclude),
  })
};

export default Quote;
export {
  defaultQuoteContent,
}
