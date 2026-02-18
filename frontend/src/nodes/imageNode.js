import { BaseNode } from "./BaseNode";

export const ImageNode = ({ id }) => {
  return (
    <BaseNode
      title="Image Node"
      inputs={["image"]}
      outputs={["processed"]}
    >
      <p>Image processing node</p>
    </BaseNode>
  );
};
