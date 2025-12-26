"use client";

import React, { useCallback, useState } from 'react';
import {
    ReactFlow,
    MiniMap,
    Controls,
    Background,
    useNodesState,
    useEdgesState,
    addEdge,
    Connection,
    Edge,
    BackgroundVariant,
    Node,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { nodeTypes } from './CustomNodes';
import { LabeledEdge } from './CustomEdges';
import { DetailsDialog } from './DetailsDialog';
import { initialNodes, initialEdges } from '@/data/diagramConfig';

const edgeTypes = {
    labeled: LabeledEdge,
};

export default function AdmsDiagram() {
    const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
    const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

    const onConnect = useCallback(
        (params: Connection) => setEdges((eds) => addEdge(params, eds)),
        [setEdges],
    );

    const [dialogOpen, setDialogOpen] = useState(false);
    const [dialogData, setDialogData] = useState<{ title: string; data: Record<string, any> }>({ title: '', data: {} });

    const onNodeClick = useCallback((event: React.MouseEvent, node: Node) => {
        setDialogData({
            title: 'Node Details',
            data: {
                ID: node.id,
                Type: node.type,
                Label: node.data.label || 'N/A',
                // Add more specific data fields if needed
            },
        });
        setDialogOpen(true);
    }, []);

    const onEdgeClick = useCallback((event: React.MouseEvent, edge: Edge) => {
        setDialogData({
            title: 'Link Details',
            data: {
                ID: edge.id,
                Source: edge.source,
                Target: edge.target,
                Label: edge.label || 'N/A',
                Type: edge.type,
            },
        });
        setDialogOpen(true);
    }, []);

    return (
        <div className="w-full h-screen bg-gray-50">
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onNodeClick={onNodeClick}
                onEdgeClick={onEdgeClick}
                nodeTypes={nodeTypes}
                edgeTypes={edgeTypes}
                defaultEdgeOptions={{ interactionWidth: 20 }} // Ensure edges are easy to hover
                fitView
                className="bg-gray-50"
            >
                <Controls />
                {/* <MiniMap /> */}
                <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
            </ReactFlow>
            <DetailsDialog
                isOpen={dialogOpen}
                onClose={() => setDialogOpen(false)}
                title={dialogData.title}
                data={dialogData.data}
            />
        </div>
    );
}
