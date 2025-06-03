'use client';
import React, { useState } from "react";
import SymbolCompiler, { SymbolNode } from "./SymbolCompiler";
console.log('SymbolCompiler loaded:', SymbolCompiler);

export default function Home() {
  const [jsonInput, setJsonInput] = useState(`{
  "type": "⟁",
  "children": [
    {
      "type": "Ψ",
      "name": "WelcomePage",
      "children": [
        { "type": "Δ", "fields": ["username", "password"] },
        { "type": "Σ", "theme": "dark" },
        { "type": "λ" }
      ]
    }
  ]
}`);
  const [ast, setAst] = useState<SymbolNode | null>(null);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-900 p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Symbolic UI-to-React Compiler</h1>
      <div className="w-full max-w-2xl flex flex-col gap-4">
        <textarea
          className="w-full h-40 p-3 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm font-mono"
          value={jsonInput}
          onChange={e => setJsonInput(e.target.value)}
          spellCheck={false}
        />
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition self-end"
          onClick={() => {
            try {
              setAst(JSON.parse(jsonInput));
            } catch {
              alert("Invalid JSON");
            }
          }}
        >
          Compile to JSX
        </button>
        <SymbolCompiler ast={ast} />
      </div>
    </div>
  );
}
