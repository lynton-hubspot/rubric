import Field from "../Field.mjs";
import filterChildren from "./filterChildren.mjs";

const flatChildren = (children = [], exclude = [], path = []) => {
  return filterChildren(children, exclude).map(child => Field({ ...child, path }));
}

export default flatChildren;
