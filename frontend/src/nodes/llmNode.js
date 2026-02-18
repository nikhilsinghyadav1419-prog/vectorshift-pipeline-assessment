import { useState } from "react";
import { BaseNode } from "./BaseNode";

export const LLMNode = ({ id, data }) => {
  const [model, setModel] = useState(data?.model || "gpt-4");
  const [prompt, setPrompt] = useState(data?.prompt || "");

  return (
    <BaseNode
      title="LLM Node"
      inputs={[`${id}-input`]}
      outputs={[`${id}-response`]}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <label>
          Model:
          <select value={model} onChange={(e) => setModel(e.target.value)}>
            <option value="gpt-4">GPT-4</option>
            <option value="gpt-3.5">GPT-3.5</option>
          </select>
        </label>

        <label>
          Prompt:
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />
        </label>
      </div>
    </BaseNode>
  );
};

