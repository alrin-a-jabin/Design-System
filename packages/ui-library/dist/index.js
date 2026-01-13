import { jsx } from "react/jsx-runtime";
const Text = ({
  children,
  as = "p"
}) => {
  const Element = as;
  return /* @__PURE__ */ jsx(Element, { children });
};
export {
  Text
};
