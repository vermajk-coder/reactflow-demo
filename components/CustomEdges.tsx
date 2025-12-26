import React from 'react';
import {
    BaseEdge,
    EdgeLabelRenderer,
    EdgeProps,
    getSmoothStepPath,
    getBezierPath,
    getStraightPath,
} from '@xyflow/react';

export const LabeledEdge = ({
    id,
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
    style = {},
    markerEnd,
    markerStart,
    label,
    data,
}: EdgeProps) => {
    // Default to smoothstep path, but can be made configurable
    const [edgePath, labelX, labelY] = getSmoothStepPath({
        sourceX,
        sourceY,
        sourcePosition,
        targetX,
        targetY,
        targetPosition,
    });

    // Use data.labelPosition (0-1) to calculate custom label position if provided
    // Note: getSmoothStepPath returns the center label position by default.
    // To strictly follow the path with a percentage is complex for smoothstep without a path library.
    // However, we can do a simple interpolation for straight lines or use the default for now.
    // A robust solution for ANY path requires measuring the SVG path length, which is heavy.
    // For this specific request, we can use a simplified approach:
    // If labelPosition is provided, we interpolate between source and target (linear approximation)
    // or we can just offset the default labelX/Y.

    let customLabelX = labelX;
    let customLabelY = labelY;

    if (typeof data?.labelPosition === 'number') {
        const t = data.labelPosition;
        // Simple linear interpolation for positioning (works best for straight-ish paths)
        // For complex paths, this might be off the line, but it gives control.
        customLabelX = sourceX + (targetX - sourceX) * t;
        customLabelY = sourceY + (targetY - sourceY) * t;
    }

    if (typeof data?.offsetX === 'number') {
        customLabelX += data.offsetX;
    }

    if (typeof data?.offsetY === 'number') {
        customLabelY += data.offsetY;
    }

    return (
        <>
            <BaseEdge path={edgePath} markerEnd={markerEnd} markerStart={markerStart} style={style} />
            {label && (
                <EdgeLabelRenderer>
                    <div
                        style={{
                            position: 'absolute',
                            transform: `translate(-50%, -50%) translate(${customLabelX}px,${customLabelY}px)`,
                            fontSize: 12,
                            // everything inside EdgeLabelRenderer has no pointer events by default
                            // if you have an interactive element, set pointer-events: all
                            pointerEvents: 'all',
                        }}
                        className="nodrag nopan bg-white px-1 py-0.5 border border-gray-200 rounded shadow-sm text-[10px] text-black font-medium"
                    >
                        {label}
                    </div>
                </EdgeLabelRenderer>
            )}
        </>
    );
};
