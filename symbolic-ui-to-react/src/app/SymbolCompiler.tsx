'use client';

import React, { useMemo } from "react";
import LivePreview from "./LivePreview";

interface SymbolNode {
  type: string;
  name?: string;
  fields?: string[];
  theme?: string;
  children?: SymbolNode[];
}

function indent(code: string, spaces: number) {
  return code
    .split("\n")
    .map((line) => (line ? " ".repeat(spaces) + line : line))
    .join("\n");
}

// Symbol registry for extensibility
const glyphLibrary: Record<string, {
  description: string;
  compile: (node: SymbolNode, children: string[]) => string;
}> = {
  "⟁": {
    description: "Root scope",
    compile: (node, children) => children.join('\n'),
  },
  "Ψ": {
    description: "Component definition",
    compile: (node, children) =>
      `function ${node.name || "Component"}() {\n  return (\n    <div>\n${indent(children.join('\n'), 6)}\n    </div>\n  );\n}`,
  },
  "Δ": {
    description: "Input fields",
    compile: (node) =>
      (node.fields || []).map((f) => `<input placeholder=\"${f}\" />`).join('\n'),
  },
  "Σ": {
    description: "Theme wrapper",
    compile: (node, children) =>
      `<div className=\"${node.theme || "theme"}\">\n${indent(children.join('\n'), 4)}\n</div>`,
  },
  "λ": {
    description: "Render output trigger",
    compile: () => "{/* Render output here */}",
  },
};

function compile(node: SymbolNode): string {
  const glyph = glyphLibrary[node.type];
  // Special logic for Ψ: auto-nest λ into Σ if both are siblings
  if (node.type === "Ψ" && node.children) {
    const inputs = node.children;
    const lambda = inputs.find((c) => c.type === "λ");
    const children = inputs.map((child) => {
      if (child.type === "λ") return '';
      if (child.type === "Σ" && lambda) {
        child.children = [...(child.children || []), lambda];
      }
      return compile(child);
    });
    return glyph.compile(node, children);
  }
  // Default: compile children and pass to glyph
  const children = node.children?.map(compile) || [];
  return glyph?.compile ? glyph.compile(node, children) : `/* Unknown symbol: ${node.type} */`;
}

const SymbolCompiler: React.FC<{ ast: SymbolNode | null }> = ({ ast }) => {
  const jsxCode = useMemo(() => (ast ? compile(ast) : ""), [ast]);

  return (
    <div className="mt-4">
      <label className="block mb-2 font-semibold">Generated JSX:</label>
      <pre className="bg-gray-900 text-green-200 rounded p-4 overflow-x-auto text-sm min-h-[120px]">
        {jsxCode || "// Output will appear here"}
      </pre>
      {jsxCode && (
        <>
          <h2 className="mt-8 mb-2 text-lg font-bold text-white">Live Preview:</h2>
          <LivePreview jsxCode={jsxCode} />
        </>
      )}
    </div>
  );
};

export default SymbolCompiler;
export type { SymbolNode }; 