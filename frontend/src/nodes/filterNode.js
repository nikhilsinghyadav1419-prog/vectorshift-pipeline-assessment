import { useState } from "react";
import { BaseNode } from "./BaseNode";

export const FilterNode = ({ id }) => {
  const [condition, setCondition] = useState("");

  return (
    <BaseNode
      title="Filter Node"
      inputs={["data"]}
      outputs={["filtered"]}
    >
      <input
        type="text"
        placeholder="Condition"
        value={condition}
        onChange={(e)=>setCondition(e.target.value)}
      />
    </BaseNode>
  );
};
