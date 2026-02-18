import { useStore } from "./store";

export const SubmitButton = () => {

  const handleSubmit = async () => {
    const { nodes, edges } = useStore.getState();

    try {
      const response = await fetch("http://127.0.0.1:8000/pipelines/parse", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ nodes, edges })
      });

      const data = await response.json();

      alert(
        `Pipeline Info:
Nodes: ${data.num_nodes}
Edges: ${data.num_edges}
Is DAG: ${data.is_dag ? "Yes" : "No"}`
      );

    } catch (error) {
      alert("Backend connection error");
      console.error(error);
    }
  };

  return (
    <div style={{textAlign:"center", marginTop:20}}>
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
};
