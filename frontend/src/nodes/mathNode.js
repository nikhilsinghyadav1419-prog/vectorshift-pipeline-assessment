import { useState } from "react";
import { BaseNode } from "./BaseNode";

export const MathNode = ({ id }) => {
  const [operation, setOperation] = useState("add");

  return (
    <BaseNode
      title="Math Node"
      inputs={["a", "b"]}
      outputs={["result"]}
    >
      <label>Operation:</label>
      <select value={operation} onChange={(e)=>setOperation(e.target.value)}>
        <option value="add">Add</option>
        <option value="subtract">Subtract</option>
        <option value="multiply">Multiply</option>
      </select>
    </BaseNode>
  );
};
