import Font from "../../pages/modules/_fields/styles/Font.mjs";

const FontFields = (data, margin = true, dark = true, hover = false) => {
  const toTitleCase = s => s.replace(/^_*(.)|_+(.)/g, (s, c, d) => c ? c.toUpperCase() : ' ' + d.toUpperCase());

  return Object.entries(data).map(([fontKey, fontValue]) => {
    let excludes = ['text_alignment'];

    if (fontKey == "placeholder" || !margin) {
      excludes.push('margin')
    }

    if (!dark) {
      excludes.push('dark_mode')
    }

    if (!hover) {
      excludes.push('font_hover')
    }

    return Font({
      name: fontKey,
      label: toTitleCase(fontKey),
      exclude: excludes,
      minimum: fontValue.minimum
    }, fontValue)
  });
}

export default FontFields;