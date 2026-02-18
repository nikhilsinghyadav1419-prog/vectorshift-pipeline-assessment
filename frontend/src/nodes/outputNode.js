import { useState } from "react";
import { BaseNode } from "./BaseNode";

export const OutputNode = ({ id, data }) => {
  const [outputName, setOutputName] = useState(
    data?.outputName || id.replace("customOutput-", "output_")
  );
  const [outputType, setOutputType] = useState(data?.outputType || "Text");

  return (
    <BaseNode
      title="Output Node"
      inputs={[`${id}-value`]}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <label>
          Name:
          <input
            type="text"
            value={outputName}
            onChange={(e) => setOutputName(e.target.value)}
          />
        </label>

        <label>
          Type:
          <select
            value={outputType}
            onChange={(e) => setOutputType(e.target.value)}
          >
            <option value="Text">Text</option>
            <option value="Image">Image</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};
