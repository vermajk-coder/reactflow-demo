import React, { memo } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { cn } from '@/lib/utils';
import { Database } from 'lucide-react';

const HandleComponent = ({
    targetPosition = Position.Top,
    sourcePosition = Position.Bottom,
    targetPositions,
    sourcePositions
}: {
    targetPosition?: Position,
    sourcePosition?: Position,
    targetPositions?: Position[],
    sourcePositions?: Position[]
}) => {
    const targets = targetPositions || [targetPosition];
    const sources = sourcePositions || [sourcePosition];

    const getStyle = (pos: Position, index: number, total: number) => {
        if (total <= 1) return {};
        // Distribute along the edge. 
        // For Left/Right, vary 'top'. For Top/Bottom, vary 'left'.
        const step = 100 / (total + 1);
        const value = `${step * (index + 1)}%`;

        if (pos === Position.Left || pos === Position.Right) {
            return { top: value };
        }
        return { left: value };
    };

    // Group by position to calculate distribution
    const groupedTargets = targets.reduce((acc, pos) => {
        acc[pos] = (acc[pos] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    const groupedSources = sources.reduce((acc, pos) => {
        acc[pos] = (acc[pos] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    const targetCounts: Record<string, number> = {};
    const sourceCounts: Record<string, number> = {};

    return (
        <>
            {targets.map((pos, i) => {
                const total = groupedTargets[pos];
                const index = targetCounts[pos] || 0;
                targetCounts[pos] = index + 1;

                return (
                    <Handle
                        key={`target-${i}`}
                        type="target"
                        position={pos}
                        className="opacity-0"
                        id={`target-${pos}${total > 1 ? `-${index}` : ''}`}
                        style={getStyle(pos, index, total)}
                    />
                );
            })}
            {sources.map((pos, i) => {
                const total = groupedSources[pos];
                const index = sourceCounts[pos] || 0;
                sourceCounts[pos] = index + 1;

                return (
                    <Handle
                        key={`source-${i}`}
                        type="source"
                        position={pos}
                        className="opacity-0"
                        id={`source-${pos}${total > 1 ? `-${index}` : ''}`}
                        style={getStyle(pos, index, total)}
                    />
                );
            })}
        </>
    );
};

interface CustomNodeProps extends NodeProps {
    targetPosition?: Position;
    sourcePosition?: Position;
    targetPositions?: Position[];
    sourcePositions?: Position[];
}

export const ContainerNode = memo(({ data, selected }: CustomNodeProps) => {
    return (
        <div className={cn(
            "h-full w-full border-2 rounded-md p-2 relative group",
            data.className as string,
            selected ? "border-blue-500 shadow-lg" : ""
        )}>
            {!!data.label && (
                <div className={cn(
                    "absolute -top-3 left-4 bg-white px-2 text-sm font-bold text-gray-700 border border-gray-300 rounded shadow-sm",
                    data.labelClassName as string
                )}>
                    {data.label as string}
                </div>
            )}
            <HandleComponent
                targetPosition={data.targetPosition as Position}
                sourcePosition={data.sourcePosition as Position}
                targetPositions={data.targetPositions as Position[]}
                sourcePositions={data.sourcePositions as Position[]}
            />
        </div>
    );
});

export const ServiceNode = memo(({ data, selected }: CustomNodeProps) => {
    return (
        <div className={cn(
            "px-4 py-2 rounded shadow-sm border text-center text-xs font-medium min-w-[80px] flex items-center justify-center bg-white relative",
            data.className as string,
            selected ? "ring-2 ring-blue-500" : "border-gray-400"
        )}>
            {data.label as string}
            <HandleComponent
                targetPosition={data.targetPosition as Position}
                sourcePosition={data.sourcePosition as Position}
                targetPositions={data.targetPositions as Position[]}
                sourcePositions={data.sourcePositions as Position[]}
            />
        </div>
    );
});

export const DatabaseNode = memo(({ data, selected }: CustomNodeProps) => {
    return (
        <div className="flex flex-col items-center justify-center">
            <div className={cn(
                "w-12 h-14 rounded-full border-2 flex items-center justify-center relative bg-white",
                data.className as string,
                selected ? "ring-2 ring-blue-500" : "border-gray-400"
            )}>
                <Database className="w-6 h-6 text-gray-600" />
                <HandleComponent
                    targetPosition={data.targetPosition as Position}
                    sourcePosition={data.sourcePosition as Position}
                    targetPositions={data.targetPositions as Position[]}
                    sourcePositions={data.sourcePositions as Position[]}
                />
            </div>
            <span className="text-[10px] font-bold mt-1 text-center max-w-[80px] leading-tight">
                {data.label as string}
            </span>
        </div>
    );
});

export const VerticalLabelNode = memo(({ data }: CustomNodeProps) => {
    return (
        <div className={cn(
            "h-full w-full flex items-center justify-center border-2 rounded bg-orange-100 border-orange-300",
            data.className as string
        )}>
            <span className="[writing-mode:vertical-rl] rotate-180 text-xs font-bold tracking-wider text-orange-800 uppercase whitespace-nowrap">
                {data.label as string}
            </span>
            <HandleComponent
                targetPosition={data.targetPosition as Position}
                sourcePosition={data.sourcePosition as Position}
                targetPositions={data.targetPositions as Position[]}
                sourcePositions={data.sourcePositions as Position[]}
            />
        </div>
    );
});

export const TextNode = memo(({ data }: CustomNodeProps) => {
    return (
        <div className={cn(
            "flex items-center justify-center text-center text-[10px] font-medium text-gray-700 bg-transparent",
            data.className as string
        )}>
            {data.label as string}
            <HandleComponent
                targetPosition={data.targetPosition as Position}
                sourcePosition={data.sourcePosition as Position}
                targetPositions={data.targetPositions as Position[]}
                sourcePositions={data.sourcePositions as Position[]}
            />
        </div>
    );
});

export const nodeTypes = {
    container: ContainerNode,
    service: ServiceNode,
    database: DatabaseNode,
    vertical: VerticalLabelNode,
    text: TextNode,
};
