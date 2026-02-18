import { useState } from "react";
import { BaseNode } from "./BaseNode";

export const EmailNode = ({ id }) => {
  const [email, setEmail] = useState("");

  return (
    <BaseNode
      title="Email Node"
      inputs={["message"]}
      outputs={["sent"]}
    >
      <input
        type="text"
        placeholder="Enter email"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
      />
    </BaseNode>
  );
};
