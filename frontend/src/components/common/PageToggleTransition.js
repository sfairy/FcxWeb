// PageToggleTransition component recovered from original webpack module 7664.
// The global stylesheet animates `.page-toggle-enter-active / .page-toggle-leave-active`.
export const PageToggleTransition = {
  name: "PageToggleTransition",
  functional: true,
  render(createElement, context) {
    const props = context.props || {};
    const payloadData = {
      props: {
        name: props.name || "page-toggle",
        mode: props.mode || "out-in",
        appear: props.appear !== false
      },
      on: context.listeners
    };
    return createElement("transition", payloadData, context.children);
  }
};
export default PageToggleTransition;
