declare global {
  namespace JSX {
    interface IntrinsicElements {
    'main-component': React.DetailedHTMLProps<
      React.HTMLAttributes<HTMLElement> & { count?: string; title?: string },
      HTMLElement
    >;
    }
  }
}