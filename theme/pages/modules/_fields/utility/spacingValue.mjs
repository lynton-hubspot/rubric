const spacingValue = (top, right, bottom, left, units = 'px') => {
  if (typeof top === 'undefined') return {};
  if (typeof left === 'undefined' && typeof right !== 'undefined') left = right;
  if (typeof bottom === 'undefined') bottom = top;
  if (typeof right === 'undefined') {
    right = top;
    left = top;
  }

  return {
    top: {
      value: top,
      units,
    },
    right: {
      value: right,
      units,
    },
    bottom: {
      value: bottom,
      units,
    },
    left: {
      value: left,
      units,
    },
  };
}

export default spacingValue;
