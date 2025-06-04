import React, { useEffect, useRef } from 'react';
// @ts-expect-error: No types for @babel/standalone
import * as Babel from '@babel/standalone';
import * as ReactDOM from 'react-dom/client';

interface LivePreviewProps {
  jsxCode: string;
}

let root: ReactDOM.Root | null = null;

const LivePreview: React.FC<LivePreviewProps> = ({ jsxCode }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!jsxCode || !mountRef.current) return;

    try {
      const transformed = Babel.transform(jsxCode, {
        presets: ['react'],
      }).code;

      // Create a function that returns the component
      // eslint-disable-next-line no-new-func
      const getComponent = new Function('React', `${transformed}; return WelcomePage;`);
      const App = getComponent(React);

      // Use a persistent root for React 18 rendering
      const container = mountRef.current;
      if (!root) {
        root = ReactDOM.createRoot(container);
      }
      root.render(React.createElement(App));
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : String(e);
      if (mountRef.current) {
        mountRef.current.innerHTML = `<pre style=\"color:red;\">${message}</pre>`;
      }
    }
  }, [jsxCode]);

  return <div id="preview-root" ref={mountRef} style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#222', borderRadius: 8, minHeight: 80 }} />;
};

export default LivePreview; 