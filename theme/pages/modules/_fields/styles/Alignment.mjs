import Field from "../Field.mjs";

const Alignment = (options = {}, content = null) => {
  const {
    type = 'alignment',
    path = [],
    label = 'Alignment',
    name = 'alignment',
    required = false,
  } = options;

  const alignment_direction = type === 'textalignment' || !options.alignment_direction ? 'HORIZONTAL' : options.alignment_direction;

  let defaultValue;
  if (content) {
    if (type === 'choice') {
      defaultValue = content.toLowerCase();
    } else if (alignment_direction === 'BOTH') {
      defaultValue = content;
    } else if (type === 'textalignment') {
      defaultValue = { text_align: content.toUpperCase() };
    } else if (alignment_direction === 'VERTICAL') {
      defaultValue = { vertical_align: content.toUpperCase() };
    } else if (alignment_direction === 'HORIZONTAL') {
      defaultValue = { horizontal_align: content.toUpperCase() };
    }
  }

  return Field({
    label,
    type,
    name,
    path,
    required,
    alignment_direction,
    default: defaultValue,
    choices: [
      [
        'left',
        'Left',
      ],
      [
        'center',
        'Center',
      ],
      [
        'right',
        'Right'
      ],
    ]
  });
};

export default Alignment;
