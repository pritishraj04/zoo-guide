export interface NavNode {
    id: string;
    x: number; // 0-100%
    y: number; // 0-100%
}

export interface NavEdge {
    from: string;
    to: string;
    weight: number;
}

export const navNodes: NavNode[] = [
    { id: 'entrance', x: 50, y: 95 },
    { id: 'main_circle', x: 50, y: 50 },
    { id: 'panther', x: 20, y: 30 },
    { id: 'cafeteria', x: 80, y: 30 },
    { id: 'lions', x: 70, y: 20 },
    { id: 'giraffes', x: 30, y: 20 },
];

export const navEdges: NavEdge[] = [
    { from: 'entrance', to: 'main_circle', weight: 1 },
    { from: 'main_circle', to: 'panther', weight: 1 },
    { from: 'main_circle', to: 'cafeteria', weight: 1 },
    { from: 'panther', to: 'entrance', weight: 2 }, // example cycle or alternative
    { from: 'main_circle', to: 'lions', weight: 1.5 },
    { from: 'main_circle', to: 'giraffes', weight: 1.5 },
    // more connections to make it a graph
    { from: 'panther', to: 'giraffes', weight: 1 },
    { from: 'cafeteria', to: 'lions', weight: 1 }
];
