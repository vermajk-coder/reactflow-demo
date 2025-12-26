import { Node, Edge, MarkerType, Position } from '@xyflow/react';

interface CustomNode extends Node {
    targetPositions?: Position[];
    sourcePositions?: Position[];
}

export const initialNodes: CustomNode[] = [
    // --- Title ---
    {
        id: 'title',
        type: 'service',
        data: { label: 'ADMS Systems Flowchart', className: 'bg-white border-blue-500 text-blue-800 font-bold text-lg shadow-md' },
        position: { x: 450, y: -80 },
        style: { width: 300, height: 60 },
    },

    // --- Legend ---
    {
        id: 'legend',
        type: 'container',
        data: { label: 'Legend', className: 'bg-white border-black' },
        position: { x: 1400, y: 50 },
        style: { width: 150, height: 350 },
    },
    { id: 'leg-gcs', type: 'service', data: { label: 'GCS', className: 'bg-blue-400 border-blue-600' }, position: { x: 10, y: 40 }, parentId: 'legend', style: { width: 130 } },
    { id: 'leg-pdit-int', type: 'service', data: { label: 'PDIT Interface Team', className: 'bg-red-200 border-red-400' }, position: { x: 10, y: 90 }, parentId: 'legend', style: { width: 130 } },
    { id: 'leg-pdit-out', type: 'service', data: { label: 'PDIT Outage Apps Team', className: 'bg-green-400 border-green-600' }, position: { x: 10, y: 140 }, parentId: 'legend', style: { width: 130 } },
    { id: 'leg-pdit-data', type: 'service', data: { label: 'PDIT Data Team', className: 'bg-gray-300 border-gray-500' }, position: { x: 10, y: 190 }, parentId: 'legend', style: { width: 130 } },
    { id: 'leg-nee', type: 'service', data: { label: 'NEE ETS Team', className: 'bg-yellow-200 border-yellow-400' }, position: { x: 10, y: 240 }, parentId: 'legend', style: { width: 130 } },
    { id: 'leg-mule', type: 'service', data: { label: 'MuleSoft', className: 'bg-white border-none text-blue-500 font-bold' }, position: { x: 10, y: 290 }, parentId: 'legend', style: { width: 130 } },

    // --- Left Column: External Systems ---
    { id: 'cis', type: 'service', data: { label: 'CIS', className: 'bg-red-200 border-red-400', sourcePosition: Position.Bottom }, position: { x: 50, y: 50 }, style: { width: 80 } },
    { id: 'cams', type: 'service', data: { label: 'CAMS', className: 'bg-red-200 border-red-400', sourcePosition: Position.Bottom }, position: { x: 150, y: 50 }, style: { width: 80 } },
    { id: 'merged-customer', type: 'text', data: { label: 'Merged Customer File', targetPosition: Position.Top, sourcePosition: Position.Bottom }, position: { x: 90, y: 130 }, style: { width: 100, height: 20 } },

    { id: 'ams-gis', type: 'service', data: { label: 'AMS/GIS', className: 'bg-red-200 border-red-400', sourcePosition: Position.Right }, position: { x: 50, y: 250 } },
    { id: 'network-model', type: 'text', data: { label: 'Network Model', targetPosition: Position.Left, sourcePosition: Position.Right }, position: { x: 140, y: 255 }, style: { width: 80, height: 20 } },

    { id: 'eo', type: 'service', data: { label: 'EO (Electric Office)', className: 'bg-red-200 border-red-400', sourcePosition: Position.Right }, position: { x: 50, y: 300 } },
    { id: 'oim-files', type: 'text', data: { label: 'OIM Files', targetPosition: Position.Left, sourcePosition: Position.Right }, position: { x: 180, y: 305 }, style: { width: 80, height: 20 } },

    { id: 'ami', type: 'service', data: { label: 'AMI', className: 'bg-red-200 border-red-400', sourcePosition: Position.Right }, position: { x: 50, y: 350 } },
    { id: 'epe', type: 'service', data: { label: 'EPE', className: 'bg-red-200 border-red-400', targetPosition: Position.Left, sourcePosition: Position.Right }, position: { x: 150, y: 350 } },

    { id: 'gtunity', type: 'service', data: { label: 'Gtunity', className: 'bg-yellow-200 border-yellow-400', targetPosition: Position.Top, sourcePosition: Position.Right }, position: { x: 70, y: 170 }, style: { width: 60 } },
    { id: 'fusion-1', type: 'service', data: { label: 'Fusion', className: 'bg-yellow-200 border-yellow-400', targetPosition: Position.Left, sourcePosition: Position.Right }, position: { x: 240, y: 170 }, style: { width: 60 } },

    // --- Left Column: Customer Channels ---
    {
        id: 'customer-channels-group',
        type: 'container',
        data: {
            label: 'Customer Channels', className: 'bg-orange-50/50 border-orange-200',
            targetPositions: [Position.Right, Position.Right, Position.Right, Position.Right, Position.Right],
            sourcePositions: [Position.Right, Position.Right, Position.Right, Position.Right, Position.Right]
        },
        position: { x: -20, y: 550 },
        style: { width: 180, height: 250 },
    },
    { id: 'wors', type: 'service', data: { label: 'WORS / Mobile App', className: 'bg-red-200 border-red-400', sourcePosition: Position.Right, targetPosition: Position.Right }, position: { x: 20, y: 40 }, parentId: 'customer-channels-group', extent: 'parent' },
    { id: 'ivr', type: 'service', data: { label: 'IVR', className: 'bg-red-200 border-red-400', sourcePosition: Position.Right, targetPosition: Position.Right }, position: { x: 20, y: 100 }, parentId: 'customer-channels-group', extent: 'parent' },
    { id: 'pearl', type: 'service', data: { label: 'Pearl', className: 'bg-red-200 border-red-400', sourcePositions: [Position.Right, Position.Bottom], targetPositions: [Position.Right, Position.Bottom] }, position: { x: 20, y: 160 }, parentId: 'customer-channels-group', extent: 'parent' },
    { id: 'ivr-overflow', type: 'service', data: { label: 'IVR CALL OVERFLOW', className: 'bg-red-200 border-red-400', sourcePosition: Position.Right }, position: { x: -20, y: 840 } },

    // --- Center: Outage Interface Services ---
    { id: 'outage-interface-left', type: 'vertical', data: { label: 'OUTAGE INTERFACE SERVICES', className: 'bg-orange-100 border-orange-300', targetPositions: [Position.Left, Position.Top], sourcePosition: Position.Right }, position: { x: 220, y: 430 }, style: { width: 30, height: 350, zIndex: 100 } },
    { id: 'apigee-left', type: 'vertical', data: { label: 'Apigee', className: 'bg-yellow-100 border-yellow-300' }, position: { x: 260, y: 430 }, style: { width: 30, height: 350, zIndex: 100 } },
    { id: 'mulesoft-left', type: 'service', data: { label: 'MuleSoft', className: 'bg-blue-100 border-blue-300 rounded-full w-12 h-12 flex items-center justify-center text-[8px]', targetPosition: Position.Right, sourcePositions: [Position.Left, Position.Right] }, position: { x: 230, y: 800 } },

    // --- Center: GCS ---
    {
        id: 'gcs-container',
        type: 'container',
        data: { label: 'GCS', className: 'bg-red-500 border-red-800 text-black' }, // Made transparent
        position: { x: 320, y: 20 },
        style: { width: 500, height: 670 },
    },
    { id: 'scada', type: 'service', data: { label: 'SCADA', className: 'bg-white text-black' }, position: { x: 200, y: 10 }, parentId: 'gcs-container', style: { width: 60, height: 30 } },

    { id: 'firewall-left', type: 'vertical', data: { label: 'Firewall', className: 'bg-red-400 border-red-600 text-white' }, position: { x: 10, y: 50 }, parentId: 'gcs-container', style: { width: 20, height: 550 } },

    {
        id: 'adms-system',
        type: 'container',
        data: { label: 'ADMS SYSTEM', className: 'bg-blue-200 border-blue-600', targetPositions: [Position.Left, Position.Top], sourcePosition: Position.Right }, // Made transparent
        position: { x: 40, y: 70 },
        parentId: 'gcs-container',
        style: { width: 400, height: 550 },
    },
    { id: 'model-manager', type: 'service', data: { label: 'Model Manager', className: 'bg-white text-[10px]', targetPosition: Position.Left, sourcePosition: Position.Right }, position: { x: 20, y: 120 }, parentId: 'adms-system', style: { width: 50 } },

    { id: 'dms', type: 'service', data: { label: 'DMS', className: 'bg-white' }, position: { x: 40, y: 40 }, parentId: 'adms-system', style: { width: 60 } },
    { id: 'oms', type: 'service', data: { label: 'OMS', className: 'bg-white' }, position: { x: 140, y: 40 }, parentId: 'adms-system', style: { width: 60 } },
    { id: 'outage-assist', type: 'service', data: { label: 'Outage Assist', className: 'bg-white' }, position: { x: 240, y: 40 }, parentId: 'adms-system', style: { width: 80 } },

    {
        id: 'oms-interface-server',
        type: 'container',
        data: {
            label: 'OMS Interface Server',
            className: 'bg-white border-gray-300',
            labelClassName: 'top-1/3 left-1/2 -translate-x-1/2',
            sourcePositions: [Position.Right, Position.Right, Position.Right, Position.Bottom, Position.Bottom, Position.Bottom],
            targetPositions: [Position.Left, Position.Bottom, Position.Bottom, Position.Bottom, Position.Right],
            style: { top: 120 },
        },
        position: { x: 150, y: 120 },
        parentId: 'adms-system',
        style: { width: 150, height: 200 },
    },

    //{ id: 'call-service', type: 'service', data: { label: 'Call Service (Fargate)', className: 'bg-blue-200 border-blue-400 text-[10px]' }, position: { x: 20, y: 400 }, parentId: 'adms-system' },
    //{ id: 'inquiry-service', type: 'service', data: { label: 'Inquiry Service (Fargate)', className: 'bg-blue-200 border-blue-400 text-[10px]' }, position: { x: 20, y: 450 }, parentId: 'adms-system' },
    { id: 'archiver', type: 'service', data: { label: 'Archiver', className: 'bg-white' }, position: { x: 220, y: 390 }, parentId: 'adms-system', sourcePositions: [Position.Right, Position.Right, Position.Bottom], targetPositions: [Position.Left, Position.Bottom, Position.Bottom, Position.Bottom, Position.Right] },
    { id: 'nrt-db', type: 'database', data: { label: 'NRT DB', sourcePositions: [Position.Bottom, Position.Left, Position.Left, Position.Right] }, position: { x: 300, y: 450 }, parentId: 'adms-system' },
    { id: 'ems-db', type: 'database', data: { label: 'EMS DB', sourcePositions: [Position.Right] }, position: { x: 330, y: 350 }, parentId: 'adms-system' },

    { id: 'firewall-right', type: 'vertical', data: { label: 'Firewall', className: 'bg-red-400 border-red-600 text-white' }, position: { x: 460, y: 50 }, parentId: 'gcs-container', style: { width: 20, height: 550 } },

    // --- Right Column: Interfaces ---
    { id: 'outage-interface-right', type: 'vertical', data: { label: 'OUTAGE INTERFACE SERVICES', className: 'bg-orange-100 border-orange-300', targetPosition: Position.Left, sourcePosition: Position.Right }, position: { x: 830, y: 150 }, style: { width: 30, height: 450, zIndex: 100 } },
    { id: 'apigee-right', type: 'vertical', data: { label: 'Apigee', className: 'bg-yellow-100 border-yellow-300' }, position: { x: 870, y: 150 }, style: { width: 30, height: 350, zIndex: 100 } },

    // --- Right Column: Apps & Stacks ---
    { id: 'etr-manager', type: 'service', data: { label: 'ETR Manager Tool', className: 'bg-green-400 border-green-600', targetPosition: Position.Left, sourcePosition: Position.Left }, position: { x: 950, y: 50 } },
    { id: 'green-ticket', type: 'service', data: { label: 'Green Ticket App', className: 'bg-green-400 border-green-600' }, position: { x: 1100, y: 50 } },
    { id: 'foc', type: 'service', data: { label: 'FOC', className: 'bg-green-400 border-green-600', sourcePosition: Position.Left }, position: { x: 950, y: 100 } },
    { id: 'outage-4u', type: 'service', data: { label: 'Outage 4U', className: 'bg-green-400 border-green-600' }, position: { x: 1100, y: 100 } },

    { id: 'mulesoft', type: 'service', data: { label: 'MuleSoft', className: 'bg-blue-100 border-blue-300 rounded-full w-12 h-12 flex items-center justify-center text-[8px]', sourcePosition: Position.Right, targetPosition: Position.Left }, position: { x: 940, y: 200 } },
    { id: 'fusion-right', type: 'service', data: { label: 'Fusion', className: 'bg-yellow-200 border-yellow-400', sourcePosition: Position.Right, targetPosition: Position.Left }, position: { x: 940, y: 300 } },

    // Right Stack
    { id: 'crew-model', type: 'service', data: { label: 'Crew Model', className: 'bg-red-200 border-red-400', targetPosition: Position.Left }, position: { x: 1150, y: 145 } },
    // create a group conatiner for cwe, smobile, avl, smart-ping, wms
    {
        id: 'cwe-group',
        type: 'container',
        data: { label: 'CWE Group', className: 'border-red-400', targetPosition: Position.Left },
        position: { x: 1110, y: 190 },
        style: { width: 150, height: 400 },
    },
    { id: 'cwe', type: 'service', data: { label: 'CWE', className: 'bg-red-200 border-red-400', targetPosition: Position.Left }, position: { x: 20, y: 40 }, parentId: 'cwe-group', extent: 'parent' },
    { id: 'smobile', type: 'service', data: { label: 'sMobile', className: 'bg-red-200 border-red-400', targetPosition: Position.Left }, position: { x: 20, y: 80 }, parentId: 'cwe-group', extent: 'parent' },
    { id: 'avl', type: 'service', data: { label: 'AVL', className: 'bg-red-200 border-red-400', targetPosition: Position.Left }, position: { x: 20, y: 120 }, parentId: 'cwe-group', extent: 'parent' },
    { id: 'smart-ping', type: 'service', data: { label: 'Smart Ping', className: 'bg-red-200 border-red-400', targetPosition: Position.Left }, position: { x: 20, y: 160 }, parentId: 'cwe-group', extent: 'parent' },
    { id: 'wms', type: 'service', data: { label: 'WMS', className: 'bg-red-200 border-red-400', targetPosition: Position.Left }, position: { x: 20, y: 200 }, parentId: 'cwe-group', extent: 'parent' },
    { id: 'plexus', type: 'service', data: { label: 'Plexus', className: 'bg-red-200 border-red-400', targetPosition: Position.Left }, position: { x: 20, y: 240 }, parentId: 'cwe-group', extent: 'parent' },
    { id: 'fmos', type: 'service', data: { label: 'FMOS', className: 'bg-red-200 border-red-400', targetPosition: Position.Left }, position: { x: 20, y: 280 }, parentId: 'cwe-group', extent: 'parent' },
    { id: 'frg', type: 'service', data: { label: 'FRG', className: 'bg-red-200 border-red-400', targetPosition: Position.Left }, position: { x: 20, y: 320 }, parentId: 'cwe-group', extent: 'parent' },

    // --- Databases (Outside PDIT Data) ---
    { id: 'postgres', type: 'database', data: { label: 'Postgres (AWS)', targetPositions: [Position.Top, Position.Right, Position.Left], sourcePosition: Position.Right }, position: { x: 950, y: 550 } },
    { id: 'dpdc', type: 'database', data: { label: 'DPDC', targetPosition: Position.Left, sourcePosition: Position.Right }, position: { x: 1050, y: 550 } },

    // --- PDIT Data Team (Restructured) ---
    {
        id: 'pdit-data-group',
        type: 'container',
        data: { label: 'PDIT Data Team', className: 'bg-gray-100/50 border-gray-500' },
        position: { x: 320, y: 750 }, // Below GCS
        style: { width: 550, height: 300 },
    },
    { id: 'op-reporting', type: 'service', data: { label: 'Operational Reporting', className: 'bg-gray-300 border-gray-500', targetPosition: Position.Bottom }, position: { x: 20, y: 35 }, parentId: 'pdit-data-group' },
    { id: 'rel-reporting', type: 'service', data: { label: 'Reliability Reporting', className: 'bg-gray-300 border-gray-500', targetPosition: Position.Bottom }, position: { x: 180, y: 35 }, parentId: 'pdit-data-group', zIndex: 60 },

    { id: 'edp-outage', type: 'service', data: { label: 'EDP Outage Data Service', className: 'bg-gray-300 border-gray-500', sourcePositions: [Position.Right, Position.Bottom, Position.Top, Position.Top], targetPositions: [Position.Left, Position.Top] }, position: { x: 20, y: 120 }, parentId: 'pdit-data-group' },
    { id: 'fusion-data', type: 'service', data: { label: 'Fusion', className: 'bg-yellow-200 border-yellow-400', targetPosition: Position.Left, sourcePosition: Position.Right }, position: { x: 260, y: 120 }, parentId: 'pdit-data-group' },
    { id: 'ocs', type: 'database', data: { label: 'OCS', targetPosition: Position.Left, sourcePosition: Position.Right }, position: { x: 380, y: 120 }, parentId: 'pdit-data-group' },
    { id: 'dpdcsql', type: 'database', data: { label: 'DPDCSQL', targetPosition: Position.Left, sourcePosition: Position.Right }, position: { x: 480, y: 120 }, parentId: 'pdit-data-group' },

    { id: 'dss', type: 'service', data: { label: 'DSS', className: 'bg-gray-300 border-gray-500', targetPositions: [Position.Top, Position.Top, Position.Top], sourcePositions: [Position.Top, Position.Top, Position.Top] }, position: { x: 80, y: 240 }, parentId: 'pdit-data-group' },

    // --- Bottom: Outage Applications (Moved Right) ---
    {
        id: 'outage-apps-group',
        type: 'container',
        data: { label: 'Outage Applications', className: 'bg-transparent border-none', labelClassName: 'left-1/2 -translate-x-1/2 top- -1/2' },
        position: { x: 1200, y: 725 },
        style: { width: 1100, height: 250, marginTop: -20 },
    },
    // Spacing maintained
    { id: 'mv-ticket', type: 'service', data: { label: 'MV Ticket Ticker', className: 'bg-green-400 border-green-600', targetPosition: Position.Top, sourcePosition: Position.Right }, position: { x: 0, y: 0 }, parentId: 'outage-apps-group' },
    { id: 'ticket-ticker', type: 'service', data: { label: 'Ticket Ticker', className: 'bg-green-400 border-green-600', targetPosition: Position.Left }, position: { x: 180, y: 0 }, parentId: 'outage-apps-group' },
    { id: 'ops-dashboard', type: 'service', data: { label: 'Ops Dashboard', className: 'bg-green-400 border-green-600' }, position: { x: 360, y: 0 }, parentId: 'outage-apps-group' },
    { id: 'restoration-workload', type: 'service', data: { label: 'Restoration Workload', className: 'bg-green-400 border-green-600' }, position: { x: 540, y: 0 }, parentId: 'outage-apps-group' },
    { id: 'restoration-status', type: 'service', data: { label: 'Restoration Status Tool', className: 'bg-green-400 border-green-600' }, position: { x: 720, y: 0 }, parentId: 'outage-apps-group' },
    { id: 'ticket-summary', type: 'service', data: { label: 'Ticket Summary', className: 'bg-green-400 border-green-600' }, position: { x: 900, y: 0 }, parentId: 'outage-apps-group' },

    { id: 'ioms', type: 'service', data: { label: 'IOMS', className: 'bg-green-400 border-green-600', targetPosition: Position.Left }, position: { x: 0, y: 60 }, parentId: 'outage-apps-group' },
    { id: 'notification', type: 'service', data: { label: 'Notification Subscription', className: 'bg-green-400 border-green-600' }, position: { x: 360, y: 60 }, parentId: 'outage-apps-group' },
    { id: 'restoration-verification', type: 'service', data: { label: 'Restoration Verification', className: 'bg-green-400 border-green-600' }, position: { x: 540, y: 60 }, parentId: 'outage-apps-group' },
    { id: 'ops-dashboard-2', type: 'service', data: { label: 'Ops Dashboard', className: 'bg-green-400 border-green-600' }, position: { x: 720, y: 60 }, parentId: 'outage-apps-group' },

    { id: 'rsv3', type: 'service', data: { label: 'RSV3', className: 'bg-green-400 border-green-600', targetPosition: Position.Left }, position: { x: 0, y: 120 }, parentId: 'outage-apps-group' },
    { id: 'feeder-dashboard', type: 'service', data: { label: 'Feeder Dashboard', className: 'bg-green-400 border-green-600' }, position: { x: 180, y: 120 }, parentId: 'outage-apps-group' },
    { id: 'dcart', type: 'service', data: { label: 'DCART', className: 'bg-green-400 border-green-600' }, position: { x: 360, y: 120 }, parentId: 'outage-apps-group' },
    { id: 'feeder-outage', type: 'service', data: { label: 'Feeder Outage', className: 'bg-green-400 border-green-600' }, position: { x: 540, y: 120 }, parentId: 'outage-apps-group' },
    { id: 'power-tracker', type: 'service', data: { label: 'Power Tracker', className: 'bg-green-400 border-green-600' }, position: { x: 720, y: 120 }, parentId: 'outage-apps-group' },
    { id: 'inotify', type: 'service', data: { label: 'iNotify', className: 'bg-green-400 border-green-600' }, position: { x: 900, y: 120 }, parentId: 'outage-apps-group' },

    { id: 'legacy-apps', type: 'service', data: { label: 'Legacy Outage Apps', className: 'bg-green-400 border-green-600', targetPosition: Position.Left }, position: { x: 180, y: 180 }, parentId: 'outage-apps-group' },
    { id: 'inotify-current', type: 'service', data: { label: 'iNotify (Current)', className: 'bg-green-400 border-green-600' }, position: { x: 360, y: 180 }, parentId: 'outage-apps-group' },
];

// --- Edge Styling Configuration ---

export const SectionColors = {
    External: '#ef4444', // Red-500 (matches bg-red-200 nodes)
    CustomerChannels: '#f97316', // Orange-500
    GCS: '#3b82f6', // Blue-500
    OutageApps: '#22c55e', // Green-500
    PDITData: '#6b7280', // Gray-500
    Interfaces: '#eab308', // Yellow-500
    Default: '#333333',
};

export const createEdgeStyle = (color: string = SectionColors.Default, width: number = 1.5, bidirectional: boolean = false) => {
    return {
        style: { stroke: color, strokeWidth: width },
        markerEnd: { type: MarkerType.ArrowClosed, color: color },
        markerStart: bidirectional ? { type: MarkerType.ArrowClosed, color: color } : undefined,
        interactionWidth: 20, // Increases hit area for hover
    };
};

export const initialEdges: Edge[] = [
    // --- Left Column: External Systems (Red) ---
    { id: 'e-scada-adms', source: 'scada', target: 'adms-system', type: 'straight', ...createEdgeStyle(SectionColors.GCS), targetHandle: 'target-top' },
    { id: 'e1', source: 'cis', target: 'gtunity', type: 'smoothstep', ...createEdgeStyle(SectionColors.External) },
    { id: 'e2', source: 'cams', target: 'gtunity', type: 'smoothstep', ...createEdgeStyle(SectionColors.External) },
    { id: 'e4', source: 'gtunity', target: 'fusion-1', type: 'smoothstep', ...createEdgeStyle(SectionColors.Interfaces) }, // Interface to Fusion
    { id: 'e5', source: 'fusion-1', target: 'model-manager', type: 'smoothstep', ...createEdgeStyle(SectionColors.Interfaces) },

    { id: 'e-ams-fusion', source: 'ams-gis', target: 'fusion-1', type: 'smoothstep', ...createEdgeStyle(SectionColors.External) },
    { id: 'e-eo-fusion', source: 'eo', target: 'fusion-1', type: 'smoothstep', ...createEdgeStyle(SectionColors.External) },

    { id: 'e-ami-epe', source: 'ami', target: 'epe', type: 'straight', ...createEdgeStyle(SectionColors.External) },
    { id: 'e-epe-adms', source: 'epe', target: 'outage-interface-left', type: 'smoothstep', ...createEdgeStyle(SectionColors.External), targetHandle: 'target-top' },

    // --- Customer Channels (Orange) ---
    // { id: 'e-wors-oms', source: 'wors', target: 'oms-interface-server', type: 'smoothstep', ...createEdgeStyle(SectionColors.CustomerChannels), targetHandle: 'target-bottom' },
    // { id: 'e-oms-wors', source: 'oms-interface-server', target: 'wors', type: 'smoothstep', ...createEdgeStyle(SectionColors.CustomerChannels), sourceHandle: 'source-bottom-0' },

    // { id: 'e-ivr-oms', source: 'ivr', target: 'oms-interface-server', type: 'smoothstep', ...createEdgeStyle(SectionColors.CustomerChannels), targetHandle: 'target-bottom' },
    // { id: 'e-oms-ivr', source: 'oms-interface-server', target: 'ivr', type: 'smoothstep', ...createEdgeStyle(SectionColors.CustomerChannels), sourceHandle: 'source-bottom-0' },

    // { id: 'e-pearl-oms', source: 'pearl', target: 'oms-interface-server', type: 'smoothstep', ...createEdgeStyle(SectionColors.CustomerChannels), targetHandle: 'target-bottom' },
    //{ id: 'e-oms-pearl', source: 'oms-interface-server', target: 'pearl', type: 'smoothstep', ...createEdgeStyle(SectionColors.CustomerChannels), sourceHandle: 'source-bottom-1' },
    // --- Interfaces (Yellow/Mixed) ---
    { id: 'e-foc-outage-int', source: 'foc', target: 'oms-interface-server', type: 'smoothstep', ...createEdgeStyle(SectionColors.Interfaces, 1.5, true), sourceHandle: 'source-left', targetHandle: 'target-right' },
    { id: 'e-oms-mulesoft', source: 'oms-interface-server', target: 'mulesoft', type: 'smoothstep', ...createEdgeStyle(SectionColors.Interfaces, 1.5, true), sourceHandle: 'source-right-0' },

    // OMS <-> ETR Manager
    { id: 'e-oms-etr', source: 'oms-interface-server', target: 'etr-manager', type: 'smoothstep', ...createEdgeStyle(SectionColors.Interfaces), sourceHandle: 'source-right-2', targetHandle: 'target-left' },
    { id: 'e-etr-oms', source: 'etr-manager', target: 'oms-interface-server', type: 'smoothstep', ...createEdgeStyle(SectionColors.Interfaces, 1.5, true), sourceHandle: 'source-left', targetHandle: 'target-right' },

    { id: 'e-mulesoft-cwe', source: 'mulesoft', target: 'cwe', type: 'smoothstep', ...createEdgeStyle(SectionColors.Interfaces) },
    { id: 'e-oms-archiver', source: 'oms-interface-server', target: 'archiver', type: 'straight', ...createEdgeStyle(SectionColors.GCS), sourceHandle: 'source-bottom-0' },
    { id: 'e-archiver-postgres', source: 'archiver', target: 'postgres', type: 'smoothstep', ...createEdgeStyle(SectionColors.GCS), targetHandle: 'target-top', sourceHandle: 'source-bottom' },
    // connection from oms-interface-server to right fusion
    { id: 'e-oms-fusion', source: 'oms-interface-server', target: 'fusion-right', type: 'smoothstep', ...createEdgeStyle(SectionColors.Interfaces), sourceHandle: 'source-right-1', targetHandle: 'target-left' },
    // connection from right fusion to wms
    { id: 'e-fusion-wms', source: 'fusion-right', target: 'wms', type: 'smoothstep', ...createEdgeStyle(SectionColors.Interfaces) },
    // --- Databases & Reporting (Gray/Mixed) ---
    { id: 'e-postgres-dpdc', source: 'postgres', target: 'dpdc', type: 'smoothstep', ...createEdgeStyle(SectionColors.PDITData) },
    { id: 'e-dpdcsql-legacy', source: 'dpdcsql', target: 'legacy-apps', type: 'smoothstep', ...createEdgeStyle(SectionColors.PDITData) },
    { id: 'e-ocs-dpdcsql', source: 'ocs', target: 'dpdcsql', type: 'straight', ...createEdgeStyle(SectionColors.PDITData) },

    // --- PDIT Data Team (Gray) ---
    { id: 'e-edp-ioms', source: 'edp-outage', target: 'ioms', type: 'smoothstep', ...createEdgeStyle(SectionColors.PDITData), sourceHandle: 'source-bottom' },
    { id: 'e-edp-rsv3', source: 'edp-outage', target: 'rsv3', type: 'smoothstep', ...createEdgeStyle(SectionColors.PDITData), sourceHandle: 'source-bottom' },

    { id: 'e-edp-dss', source: 'edp-outage', target: 'dss', type: 'straight', ...createEdgeStyle(SectionColors.PDITData, 1.5, true), sourceHandle: 'source-bottom', targetHandle: 'target-top-0' },
    { id: 'e-dss-edp', source: 'dss', target: 'edp-outage', type: 'straight', ...createEdgeStyle(SectionColors.PDITData), sourceHandle: 'source-top', targetHandle: 'source-bottom' },

    { id: 'e-edp-mule', source: 'edp-outage', target: 'mulesoft-left', type: 'smoothstep', ...createEdgeStyle(SectionColors.PDITData), sourceHandle: 'source-top-1', targetHandle: 'target-right' },
    // { id: 'e-edp-mulesoft-right', source: 'edp-outage', target: 'mulesoft', type: 'smoothstep', ...createEdgeStyle(SectionColors.PDITData), sourceHandle: 'source-right', targetHandle: 'target-left' },
    { id: 'e-mule-pearl', source: 'mulesoft-left', target: 'pearl', type: 'smoothstep', ...createEdgeStyle(SectionColors.Interfaces), sourceHandle: 'source-left', targetHandle: 'target-bottom', label: 'Incident History Details', data: { labelPosition: 0.3, offsetY: -25 } },

    // --- Outage Apps (Green) ---
    { id: 'e-nrt-mv', source: 'nrt-db', target: 'mv-ticket', type: 'smoothstep', ...createEdgeStyle(SectionColors.OutageApps) },
    { id: 'e-mv-ticket', source: 'mv-ticket', target: 'ticket-ticker', type: 'smoothstep', ...createEdgeStyle(SectionColors.OutageApps) },

    // NRT DB to Customer Channels (Blue to Orange)
    { id: 'e-nrt-channels', source: 'nrt-db', target: 'customer-channels-group', type: 'smoothstep', ...createEdgeStyle(SectionColors.GCS), targetHandle: 'target-right-0', sourceHandle: 'source-left-0', label: 'Police fire api', data: { labelPosition: 0.1, offsetY: -25 } },
    { id: 'e-nrt-channels-inquiry', source: 'nrt-db', target: 'customer-channels-group', type: 'smoothstep', ...createEdgeStyle(SectionColors.GCS, 1.5, true), targetHandle: 'target-right-1', sourceHandle: 'source-left-1', label: 'inquiry service', data: { labelPosition: 0.2, offsetY: 5 } },

    // PDIT Data Team Internal
    { id: 'e-edp-fusion-data', source: 'edp-outage', target: 'fusion-data', type: 'smoothstep', ...createEdgeStyle(SectionColors.PDITData) },
    { id: 'e-fusion-data-ocs', source: 'fusion-data', target: 'ocs', type: 'smoothstep', ...createEdgeStyle('#960b0b') }, // Custom Red Override

    { id: 'e-edp-op-reporting', source: 'edp-outage', target: 'op-reporting', type: 'smoothstep', ...createEdgeStyle(SectionColors.PDITData), sourceHandle: 'source-top-0', targetHandle: 'target-bottom' },
    { id: 'e-edp-rel-reporting', source: 'edp-outage', target: 'rel-reporting', type: 'smoothstep', ...createEdgeStyle(SectionColors.PDITData), sourceHandle: 'source-top-1', targetHandle: 'target-bottom' },
    { id: 'e-dss-rel-reporting', source: 'dss', target: 'rel-reporting', type: 'smoothstep', ...createEdgeStyle(SectionColors.PDITData), style: { stroke: SectionColors.PDITData, strokeWidth: 2.5, strokeDasharray: '10,10' }, sourceHandle: 'source-top-2', targetHandle: 'target-bottom' },

    //connection from  outage interfaces to crew  model
    { id: 'e-outage-int-crew', source: 'oms-interface-server', target: 'crew-model', type: 'labeled', ...createEdgeStyle(SectionColors.Interfaces), sourceHandle: 'source-right-2', label: 'Merged Crew File', data: { labelPosition: 0.7, offsetY: -55 } },
    // link from oms interface server to cwe group
    { id: 'e-outage-int-cwe', source: 'oms-interface-server', target: 'cwe-group', type: 'labeled', ...createEdgeStyle(SectionColors.Interfaces, 1.5, true), sourceHandle: 'source-right-2', label: 'AWS', data: { labelPosition: 0.7 } },
    // connection from ivr to oms interface server
    //{ id: 'e-ivr-oms', source: 'ivr', target: 'oms-interface-server', type: 'smoothstep', ...createEdgeStyle(SectionColors.CustomerChannels), targetHandle: 'target-bottom' },
    // connection from ivr overflow to oms interface server
    { id: 'e-ivr-overflow-oms', source: 'ivr-overflow', target: 'oms-interface-server', type: 'smoothstep', ...createEdgeStyle(SectionColors.CustomerChannels), targetHandle: 'target-bottom-0' },
    // Two-way connection between customer-channels-group and oms-interface-server
    { id: 'e-customer-channels-oms', source: 'customer-channels-group', target: 'oms-interface-server', type: 'smoothstep', ...createEdgeStyle(SectionColors.CustomerChannels, 1.5, true), targetHandle: 'target-bottom-1', sourceHandle: 'source-right-4' },
    // create connection from ioms to oms interface server
    { id: 'e-ioms-oms', source: 'ioms', target: 'oms-interface-server', type: 'smoothstep', ...createEdgeStyle(SectionColors.CustomerChannels), targetHandle: 'target-bottom-2', label: 'Cancel orders', data: { labelPosition: 0.7, offsetY: -55 } },
    // create a connection from nrt to edp outage
    { id: 'e-nrt-edp-outage', source: 'nrt-db', target: 'edp-outage', type: 'smoothstep', ...createEdgeStyle(SectionColors.GCS), sourceHandle: 'source-bottom', targetHandle: 'target-top' },
    // connection from ems db to frg
    { id: 'e-ems-frg', source: 'ems-db', target: 'frg', type: 'smoothstep', ...createEdgeStyle(SectionColors.GCS, 1.5, true), sourceHandle: 'source-right', targetHandle: 'target-left' },
];
