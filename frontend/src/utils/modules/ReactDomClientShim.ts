// any-boundary: React 17 adapter for Univer's react-dom/client imports
const ReactDOMClient: any = require("react-dom");

export function createRoot(container: any) {
  return {
    render(element: any) {
      ReactDOMClient.render(element, container);
    },
    unmount() {
      ReactDOMClient.unmountComponentAtNode(container);
    }
  };
}
