'use client';

import React, { useMemo } from "react";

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

function compile(node: SymbolNode, level = 0): string {
  switch (node.type) {
    case "⟁": // Root
      return node.children?.map((child) => compile(child, level)).join("\n\n") || "";
    case "Ψ": { // Component declaration
      const inputs = node.children || [];
      // Auto-nest λ into Σ if present
      const jsxBody = inputs.map((child) => {
        if (child.type === "λ") {
          // Skip λ for now unless it's inside Σ
          return '';
        }
        // Attach λ to Σ if one exists
        if (child.type === "Σ") {
          const lambda = inputs.find((c) => c.type === "λ");
          if (lambda) {
            child.children = [...(child.children || []), lambda];
          }
        }
        return compile(child, level + 1);
      }).join("\n");
      return `function ${node.name || "Component"}() {\n  return (\n    <div>\n${indent(jsxBody, 6)}\n    </div>\n  );\n}`;
    }
    case "Δ": // State/data block
      return (node.fields || [])
        .map((field) => `<input placeholder=\"${field}\" />`)
        .join("\n");
    case "Σ": { // Styling block
      const inner = node.children?.map((child) => compile(child, level + 1)).join("\n") || '';
      return `<div className=\"${node.theme || "theme"}\">\n${inner}\n</div>`;
    }
    case "λ": // Output/rendering trigger
      return "{/* Render output here */}";
    default:
      return `/* Unknown symbol: ${node.type} */`;
  }
}

const SymbolCompiler: React.FC<{ ast: SymbolNode | null }> = ({ ast }) => {
  const jsxCode = useMemo(() => (ast ? compile(ast) : ""), [ast]);

  return (
    <div className="mt-4">
      <label className="block mb-2 font-semibold">Generated JSX:</label>
      <pre className="bg-gray-900 text-green-200 rounded p-4 overflow-x-auto text-sm min-h-[120px]">
        {jsxCode || "// Output will appear here"}
      </pre>
    </div>
  );
};

export default SymbolCompiler;
export type { SymbolNode }; 