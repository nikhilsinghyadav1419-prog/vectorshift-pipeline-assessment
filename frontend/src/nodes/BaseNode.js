import { Handle, Position } from "reactflow";

export const BaseNode = ({
  title,
  children,
  inputs = [],
  outputs = [],
  width = 220
}) => {
  return (
    <div
      style={{
        width: width,
        border: "1px solid #444",
        borderRadius: 12,
        padding: 12,
        background: "#ffffff",
        boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
        position: "relative"
      }}
    >
      {/* Title */}
      <div style={{ fontWeight: "bold", marginBottom: 10 }}>
        {title}
      </div>

      {/* Inner content */}
      <div>{children}</div>

      {/* Input handles */}
      {inputs.map((inp, index) => (
        <Handle
          key={inp}
          type="target"
          position={Position.Left}
          id={inp}
          style={{ top: 50 + index * 20 }}
        />
      ))}

      {/* Output handles */}
      {outputs.map((out, index) => (
        <Handle
          key={out}
          type="source"
          position={Position.Right}
          id={out}
          style={{ top: 50 + index * 20 }}
        />
      ))}
    </div>
  );
};
