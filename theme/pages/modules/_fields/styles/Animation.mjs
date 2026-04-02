import Field from "../Field.mjs";

const animationChoices = [
  [
    'none',
    'None'
  ],
  [
    "fade-in",
    "Fade In"
  ],
  [
    "fade-up",
    "Fade In Up"
  ],
  [
    "fade-right",
    "Fade In Right"
  ],
  [
    "fade-down",
    "Fade In Down"
  ],
  [
    "fade-left",
    "Fade In Left"
  ]
];

const Animation = (name = 'animation', label = 'animation', defaultValue = 'none', path = []) => {
  return Field(
    {
      name,
      path,
      label: "Animation",
      display: "select",
      choices: animationChoices,
      type: "choice",
      default: defaultValue,
    },
  );
};

export default Animation;
export {
  animationChoices,
};
