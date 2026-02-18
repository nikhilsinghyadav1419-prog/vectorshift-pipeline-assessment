// toolbar.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {

    return (
        <div style={{ padding: '10px', background:"#0f172a" }}>
            <div style={{ 
                marginTop: '20px', 
                display: 'flex', 
                flexWrap: 'wrap', 
                gap: '10px' 
            }}>

                {/* Existing */}
                <DraggableNode type='customInput' label='Input' />
                <DraggableNode type='llm' label='LLM' />
                <DraggableNode type='customOutput' label='Output' />
                <DraggableNode type='text' label='Text' />

                {/* New 5 nodes */}
                <DraggableNode type='math' label='Math' />
                <DraggableNode type='api' label='API' />
                <DraggableNode type='image' label='Image' />
                <DraggableNode type='email' label='Email' />
                <DraggableNode type='filter' label='Filter' />

            </div>
        </div>
    );
};
