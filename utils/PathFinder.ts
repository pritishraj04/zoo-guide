import { navEdges, NavNode, navNodes } from '@/data/navGraph';

interface Graph {
    [key: string]: { [key: string]: number };
}

const buildGraph = (): Graph => {
    const graph: Graph = {};
    navNodes.forEach(node => {
        graph[node.id] = {};
    });

    navEdges.forEach(edge => {
        // Assuming undirected graph for walking paths usually, but edges structure suggests directed.
        // If it should be undirected, we'd add both ways. Dijkstra works on directed too.
        // Let's assume the edges defined are valid paths.
        // If the edge list is one-way, we might need to duplicate for reverse if paths are bidirectional.
        // For now, I'll treat them as bidirectional by adding reverse edges if not present,
        // or just strictly follow the defined edges. Let's make it bidirectional by default for a zoo path.
        if (!graph[edge.from]) graph[edge.from] = {};
        if (!graph[edge.to]) graph[edge.to] = {};

        graph[edge.from][edge.to] = edge.weight;
        graph[edge.to][edge.from] = edge.weight;
    });
    return graph;
};

const graph = buildGraph();

export const findClosestNode = (x: number, y: number): string | null => {
    let closestNode: string | null = null;
    let minDistance = Infinity;

    navNodes.forEach(node => {
        const dx = node.x - x;
        const dy = node.y - y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < minDistance) {
            minDistance = distance;
            closestNode = node.id;
        }
    });

    return closestNode;
};

export const findPath = (startNodeId: string, endNodeId: string): NavNode[] => {
    if (!graph[startNodeId] || !graph[endNodeId]) return [];

    const distances: { [key: string]: number } = {};
    const previous: { [key: string]: string | null } = {};
    const queue: string[] = [];

    navNodes.forEach(node => {
        if (node.id === startNodeId) {
            distances[node.id] = 0;
            queue.unshift(node.id);
        } else {
            distances[node.id] = Infinity;
            queue.push(node.id); // In a real priority queue, we'd update priorities. Simple array sort is O(N^2) effectively but fine for small graph.
        }
        previous[node.id] = null;
    });

    const visited = new Set<string>();

    while (queue.length > 0) {
        // Sort queue by distance (simple priority queue simulation)
        queue.sort((a, b) => distances[a] - distances[b]);
        const currentNodeId = queue.shift();

        if (!currentNodeId) break;
        if (currentNodeId === endNodeId) break;
        if (distances[currentNodeId] === Infinity) break;

        visited.add(currentNodeId);

        const neighbors = graph[currentNodeId];
        for (const neighborId in neighbors) {
            if (visited.has(neighborId)) continue;

            const alt = distances[currentNodeId] + neighbors[neighborId];
            if (alt < distances[neighborId]) {
                distances[neighborId] = alt;
                previous[neighborId] = currentNodeId;
            }
        }
    }

    // Reconstruct path
    const path: NavNode[] = [];
    let current: string | null = endNodeId;

    if (distances[endNodeId] === Infinity) {
        return []; // No path found
    }

    while (current) {
        const node = navNodes.find(n => n.id === current);
        if (node) path.unshift(node);
        current = previous[current];
    }

    return path;
};
