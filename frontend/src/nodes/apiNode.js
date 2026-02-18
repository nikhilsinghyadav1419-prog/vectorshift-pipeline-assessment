import { useState } from "react";
import { BaseNode } from "./BaseNode";

export const APINode = ({ id }) => {
  const [url, setUrl] = useState("");

  return (
    <BaseNode
      title="API Node"
      inputs={["request"]}
      outputs={["response"]}
    >
      <input
        type="text"
        placeholder="Enter API URL"
        value={url}
        onChange={(e)=>setUrl(e.target.value)}
      />
    </BaseNode>
  );
};
