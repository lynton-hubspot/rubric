const borderRepeater = (style, value, units, opacity, color) => {
  return {
    top: {
      style,
      width: {
        value,
        units
      },
      opacity,
      color
    },
    right: {
      style,
      width: {
        value,
        units
      },
      opacity,
      color
    },
    bottom: {
      style,
      width: {
        value,
        units
      },
      opacity,
      color
    },
    left: {
      style,
      width: {
        value,
        units
      },
      opacity,
      color
    },
  };
}

export default borderRepeater;
