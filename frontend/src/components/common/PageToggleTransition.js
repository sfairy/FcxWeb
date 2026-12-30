// PageToggleTransition component (semantic replacement for webpack module 7664).
export const PageToggleTransition = {
  name: "PageToggleTransition",
  functional: true,
  render(h, context) {
    const props = context.props || {};
    const data = {
      props: {
        name: props.name || "fade",
        mode: props.mode || "out-in",
        appear: props.appear !== false
      },
      on: context.listeners
    };
    return h("transition", data, context.children);
  }
};
export default PageToggleTransition;
