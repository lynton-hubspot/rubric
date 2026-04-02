import Field from "../Field.mjs";

const aspectRatioChoices = [
  [
    'unset',
    'Do Not Crop'
  ],
  [
    '1/1',
    '1:1'
  ],
  [
    '3/2',
    '3:2'
  ],
  [
    '4/3',
    '4:3'
  ],
  [
    '16/9',
    '16:9'
  ],
  [
    '9/16',
    '9:16'
  ],
  [
    '3/4',
    '3:4'
  ],
  [
    '2/3',
    '3:2'
  ]
];

const AspectRatio = (
  name = 'aspect_ratio',
  label = "Aspect Ratio",
  defaultValue = '16/9',
  path = [],
  visibility = {}
) => {
  return Field(
    {
      name,
      path,
      label,
      display: "select",
      choices: aspectRatioChoices,
      type: "choice",
      required: true,
      default: defaultValue,
      ...visibility
    },
  );
};

export default AspectRatio;
export {
  aspectRatioChoices,
};
