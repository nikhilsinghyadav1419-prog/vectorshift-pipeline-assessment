import { useState, useEffect } from "react";
import { BaseNode } from "./BaseNode";

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || "");
  const [variables, setVariables] = useState([]);

  // detect {{variables}}
  useEffect(() => {
    const matches = [...text.matchAll(/{{(.*?)}}/g)];
    const vars = matches.map((m) => m[1]);
    setVariables(vars);
  }, [text]);

  return (
    <BaseNode
      title="Text Node"
      inputs={variables.length ? variables : ["input"]}

      outputs={[`${id}-output`]}
      width={260}
    >
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter text with {{variables}}"
        style={{
          width: "100%",
          minHeight: 60,
          resize: "none",
          padding: 6
        }}
        rows={Math.max(2, text.split("\n").length)}
      />
    </BaseNode>
  );
};
