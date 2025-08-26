// src/MainComponent.js
import { createRoot } from 'react-dom/client';
import ReactComponent from './MainReactComponent';

class MainComponent extends HTMLElement {
  connectedCallback() {
    const initialCount = Number(this.getAttribute('count')) || 0;
    const title = this.getAttribute('title') || 'Título por defecto';

    const mountPoint = document.createElement('div');
    this.appendChild(mountPoint);

    const root = createRoot(mountPoint);
    root.render(<ReactComponent initialCount={initialCount} title={title} />);
  }
}

customElements.define('main-component', MainComponent);
