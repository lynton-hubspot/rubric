const marginValue = (top, bottom) => {
  if (typeof top === 'undefined') return {};
  if (typeof bottom === 'undefined') bottom = top;

  const units = 'px';

  return {
    top: {
      value: top,
      units,
    },
    bottom: {
      value: bottom,
      units,
    }
  };
}

export default marginValue;
