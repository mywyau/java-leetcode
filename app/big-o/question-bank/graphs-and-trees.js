export const graphQuestions = [
  {
    title: "Traverse an adjacency list",
    context: "The directed graph has V vertices and E edges, all reachable from start. The adjacency lists already exist.",
    code: `void breadthFirst(List<List<Integer>> graph, int start) {
    boolean[] seen = new boolean[graph.size()];
    ArrayDeque<Integer> queue = new ArrayDeque<>();
    seen[start] = true;
    queue.addLast(start);
    while (!queue.isEmpty()) {
        int node = queue.removeFirst();
        for (int next : graph.get(node)) {
            if (seen[next]) continue;
            seen[next] = true;
            queue.addLast(next);
        }
    }
}`,
    prompt: "What is the running time of the breadth-first traversal?",
    options: ["O(V + E)", "O(V × E)", "O(V²)", "O(E log V)"],
    answer: "O(V + E)",
    explanation: "Each vertex joins the queue once. When a vertex is removed, its outgoing list is scanned once, accounting for all E edges.",
  },
  {
    title: "Traverse an adjacency matrix",
    context: "The directed graph has V vertices. All are reachable from start, even if the graph has few edges.",
    code: `void breadthFirst(boolean[][] edges, int start) {
    boolean[] seen = new boolean[edges.length];
    ArrayDeque<Integer> queue = new ArrayDeque<>();
    seen[start] = true;
    queue.addLast(start);
    while (!queue.isEmpty()) {
        int node = queue.removeFirst();
        for (int next = 0; next < edges.length; next++) {
            if (!edges[node][next] || seen[next]) continue;
            seen[next] = true;
            queue.addLast(next);
        }
    }
}`,
    prompt: "What is the running time of the breadth-first traversal?",
    options: ["O(V)", "O(V²)", "O(V log V)", "O(V³)"],
    answer: "O(V²)",
    explanation: "Each of the V dequeued vertices scans an entire matrix row of length V. Empty entries still get checked.",
  },
  {
    title: "Store a graph in a matrix",
    context: "The matrix represents a graph with V vertices, and every possible ordered pair gets a slot.",
    code: `boolean[][] graphMatrix(int vertices) {
    return new boolean[vertices][vertices];
}`,
    prompt: "How much space does the matrix use?",
    options: ["O(V)", "O(V log V)", "O(V²)", "O(V³)"],
    answer: "O(V²)",
    explanation: "Allocation creates V rows of V cells. The memory depends on the number of possible edges, even when most slots are false.",
  },
  {
    title: "Store only the existing edges",
    context: "The directed graph has V vertices and E edges. Count the size of the returned adjacency lists.",
    code: `List<List<Integer>> adjacency(int vertices, int[][] edges) {
    List<List<Integer>> graph = new ArrayList<>();
    for (int i = 0; i < vertices; i++) graph.add(new ArrayList<>());
    for (int[] edge : edges) graph.get(edge[0]).add(edge[1]);
    return graph;
}`,
    prompt: "How much memory is used for this representation?",
    options: ["O(V × E)", "O(E)", "O(V)", "O(V + E)"],
    answer: "O(V + E)",
    explanation: "Each vertex has a list, including vertices with no outgoing edges. Each edge then contributes one entry to its source's list.",
  },
  {
    title: "Check for an edge in a matrix",
    context: "The directed graph's adjacency matrix already exists and the two vertex indices are valid.",
    code: `boolean hasEdge(boolean[][] matrix, int source, int destination) {
    return matrix[source][destination];
}`,
    prompt: "What is the running time of this query?",
    options: ["O(1)", "O(log V)", "O(V)", "O(V²)"],
    answer: "O(1)",
    explanation: "The source selects a row and the destination selects one cell. The number of other vertices does not change those accesses.",
  },
  {
    title: "Check for an edge in a list",
    context: "The source vertex has d outgoing neighbors in an unsorted list. Assume d is positive.",
    code: `boolean hasEdge(List<Integer> neighbors, int destination) {
    for (int next : neighbors) {
        if (next == destination) return true;
    }
    return false;
}`,
    prompt: "What is the worst-case running time?",
    options: ["O(1)", "O(d)", "O(log d)", "O(d²)"],
    answer: "O(d)",
    explanation: "If the destination is absent or last, the query inspects each of the d neighbors before returning.",
  },
  {
    title: "Flood a rectangular grid",
    context: "The grid has r rows and c columns. enqueueOpenNeighbors checks the four adjacent cells and marks a valid cell when it enqueues it.",
    code: `void flood(boolean[][] open, int row, int column) {
    boolean[][] seen = new boolean[open.length][open[0].length];
    ArrayDeque<Cell> queue = new ArrayDeque<>();
    seen[row][column] = true;
    queue.addLast(new Cell(row, column));
    while (!queue.isEmpty()) {
        Cell cell = queue.removeFirst();
        enqueueOpenNeighbors(cell, open, seen, queue);
    }
}`,
    prompt: "What is the worst-case running time?",
    options: ["O(r + c)", "O(max(r, c))", "O(r × c)", "O((r × c)²)"],
    answer: "O(r × c)",
    explanation: "Each reachable cell is enqueued once and checks a constant number of neighbors. In a fully open grid, every one of the r × c cells is reached.",
  },
  {
    title: "Hold a whole tree level in a queue",
    context: "The input is a perfect binary tree with n nodes. Count the live node references in the queue at its largest point.",
    code: `void visitByLevel(Node root) {
    ArrayDeque<Node> queue = new ArrayDeque<>();
    queue.addLast(root);
    while (!queue.isEmpty()) {
        Node node = queue.removeFirst();
        if (node.left != null) queue.addLast(node.left);
        if (node.right != null) queue.addLast(node.right);
    }
}`,
    prompt: "What is the worst-case auxiliary space for the queue?",
    options: ["O(log n)", "O(1)", "O(n log n)", "O(n)"],
    answer: "O(n)",
    explanation: "The last level contains roughly half the nodes. Once the previous level is processed, all those leaves are waiting in the queue together.",
  },
  {
    title: "Remove vertices in dependency order",
    context: "A directed acyclic graph has V vertices and E edges stored as adjacency lists. The array holds each vertex's current incoming degree.",
    code: `void orderDependencies(List<List<Integer>> graph, int[] degree) {
    ArrayDeque<Integer> ready = new ArrayDeque<>();
    for (int node = 0; node < degree.length; node++) {
        if (degree[node] == 0) ready.addLast(node);
    }
    while (!ready.isEmpty()) {
        int node = ready.removeFirst();
        for (int next : graph.get(node)) {
            if (--degree[next] == 0) ready.addLast(next);
        }
    }
}`,
    prompt: "What is the total running time?",
    options: ["O(V + E)", "O(V × E)", "O(V²)", "O(E log V)"],
    answer: "O(V + E)",
    explanation: "The initial scan considers all V vertices. Each vertex is removed from the queue once, and each outgoing edge reduces its destination's degree once.",
  },
  {
    title: "Repeat reachability from every source",
    context: "The directed graph has V vertices and E edges. reachableFrom clears its visited state and runs a full adjacency-list search from its source.",
    code: `void inspectEverySource(List<List<Integer>> graph) {
    for (int from = 0; from < graph.size(); from++) {
        reachableFrom(graph, from);
    }
}`,
    prompt: "What is the worst-case total running time?",
    options: ["O(V + E)", "O(V × (V + E))", "O(V × E²)", "O(log V × (V + E))"],
    answer: "O(V × (V + E))",
    explanation: "In a strongly connected graph, each search reaches all V vertices and examines all E edges. The outer loop repeats that work V times.",
  },
  {
    title: "Relax edges with an indexed heap",
    context: "The nonnegative weighted graph has V reachable vertices and E edges stored in adjacency lists. The indexed heap has at most one entry per vertex, with logarithmic removal and priority changes.",
    code: `void shortestPaths(List<List<Edge>> graph, IndexedMinHeap queue) {
    while (!queue.isEmpty()) {
        int node = queue.removeMin();
        for (Edge edge : graph.get(node)) {
            if (improveDistance(node, edge)) {
                queue.decreaseKey(edge.to);
            }
        }
    }
}`,
    prompt: "What is the worst-case running time?",
    options: ["O(V + E)", "O(V × E)", "O((V + E) log V)", "O(E × V²)"],
    answer: "O((V + E) log V)",
    explanation: "There are at most V removals and E opportunities to lower a priority. Heap work costs at most logarithmic time per operation.",
  },
  {
    title: "Scan every vertex to choose the next one",
    context: "The weighted graph uses a V-by-V adjacency matrix. pickNearest scans all V entries for the unsettled vertex with the smallest tentative distance.",
    code: `void shortestPaths(int[][] weights) {
    for (int round = 0; round < weights.length; round++) {
        int node = pickNearest();
        for (int next = 0; next < weights.length; next++) {
            relaxIfEdgeExists(node, next, weights[node][next]);
        }
    }
}`,
    prompt: "What is the total running time?",
    options: ["O(V log V)", "O(V³)", "O(V)", "O(V²)"],
    answer: "O(V²)",
    explanation: "The outer loop runs V rounds. Each round scans V distances and then V possible outgoing edges, so the work per round is linear in V.",
  },
  {
    title: "Scan the edge list in every relaxation pass",
    context: "The graph has V vertices and E edges. relax takes constant time per edge and the algorithm always completes every pass.",
    code: `void bellmanFord(int vertices, Edge[] edges) {
    for (int pass = 1; pass < vertices; pass++) {
        for (Edge edge : edges) relax(edge);
    }
}`,
    prompt: "What is the running time?",
    options: ["O(V × E)", "O(V + E)", "O(E log V)", "O(V² + E)"],
    answer: "O(V × E)",
    explanation: "Every pass makes E edge visits. There are V − 1 passes, so the two input sizes multiply.",
  },
  {
    title: "Allow every possible intermediate vertex",
    context: "The distance table has V rows and V columns. The method tries each vertex as a possible intermediate point for all ordered pairs.",
    code: `void allPairs(long[][] distance) {
    int vertices = distance.length;
    for (int mid = 0; mid < vertices; mid++) {
        for (int from = 0; from < vertices; from++) {
            for (int to = 0; to < vertices; to++) {
                distance[from][to] = Math.min(distance[from][to],
                    distance[from][mid] + distance[mid][to]);
            }
        }
    }
}`,
    prompt: "What is the running time?",
    options: ["O(V²)", "O(V³)", "O(V log V)", "O(V)"],
    answer: "O(V³)",
    explanation: "For each of V intermediate vertices, the inner two loops visit V² table cells. Each visit performs constant arithmetic and comparison work.",
  },
  {
    title: "Follow an unbalanced disjoint-set chain",
    context: "There are n elements. With arbitrary linking and no path compression, parent links can form one long chain.",
    code: `int find(int[] parent, int element) {
    while (parent[element] != element) element = parent[element];
    return element;
}`,
    prompt: "What is the worst-case running time of find?",
    options: ["O(log n)", "O(1)", "O(n)", "O(n²)"],
    answer: "O(n)",
    explanation: "An element at the bottom of a chain may have to follow n − 1 parent links to reach the root.",
  },
  {
    title: "Link smaller disjoint sets under larger ones",
    context: "There are n elements. Every union attaches the root of the smaller set to the larger one, and find does no path compression.",
    code: `void attach(int smallerRoot, int largerRoot, int[] parent, int[] size) {
    parent[smallerRoot] = largerRoot;
    size[largerRoot] += size[smallerRoot];
}`,
    prompt: "What is the worst-case running time of one find after a sequence of unions?",
    options: ["O(n)", "O(1)", "O(n log n)", "O(log n)"],
    answer: "O(log n)",
    explanation: "A node's depth grows only when its whole set attaches to a set at least as large. Its enclosing set then at least doubles. This can happen only logarithmically many times.",
  },
  {
    title: "Reconstruct a path from predecessors",
    context: "The predecessor array already exists. The target's path back to the source contains k vertices and terminates with −1.",
    code: `List<Integer> pathTo(int[] previous, int target) {
    List<Integer> path = new ArrayList<>();
    for (int node = target; node != -1; node = previous[node]) {
        path.add(node);
    }
    Collections.reverse(path);
    return path;
}`,
    prompt: "What is the time to build the returned path?",
    options: ["O(k)", "O(log k)", "O(k²)", "O(1)"],
    answer: "O(k)",
    explanation: "The loop makes one predecessor lookup per vertex. Reversing the collected path visits those k entries one more time.",
  },
  {
    title: "Recurse along a directed path",
    context: "The graph is a directed chain of V vertices. Every vertex except the last has one outgoing neighbor.",
    code: `void follow(List<List<Integer>> graph, int vertex) {
    for (int next : graph.get(vertex)) follow(graph, next);
}`,
    prompt: "How much space can the call stack use?",
    options: ["O(log V)", "O(V)", "O(1)", "O(V²)"],
    answer: "O(V)",
    explanation: "The first call waits for the second, which waits for the third. The chain can leave one frame per vertex live before the recursion returns.",
  },
  {
    title: "Sort edges before joining components",
    context: "A connected undirected graph has at least two vertices and E edges. Sorting takes worst-case O(E log E) time, and each disjoint-set operation takes at most O(log V).",
    code: `long minimumSpanningWeight(Edge[] edges, DisjointSet components) {
    Arrays.sort(edges, Comparator.comparingInt(edge -> edge.weight));
    long weight = 0;
    for (Edge edge : edges) {
        if (components.union(edge.from, edge.to)) weight += edge.weight;
    }
    return weight;
}`,
    prompt: "What is the worst-case running time of the method?",
    options: ["O(E)", "O(V + E)", "O(E log E)", "O(E²)"],
    answer: "O(E log E)",
    explanation: "Sorting costs E log E. The edge pass costs at most E log V, and a connected graph has V ≤ E + 1. Sorting keeps the overall bound at E log E.",
  },
  {
    title: "Prune a range search in a balanced tree",
    context: "A balanced binary search tree has n distinct keys. The range contains k keys, and visit takes constant time per key.",
    code: `void visitRange(Node node, int low, int high) {
    if (node == null) return;
    if (node.key > low) visitRange(node.left, low, high);
    if (node.key >= low && node.key <= high) visit(node.key);
    if (node.key < high) visitRange(node.right, low, high);
}`,
    prompt: "What is the running time to visit every key in the range?",
    options: ["O(k log n)", "O(log n)", "O(n × k)", "O(log n + k)"],
    answer: "O(log n + k)",
    explanation: "The algorithm visits the k matching keys and follows paths near the two range boundaries. Those boundary paths have length at most logarithmic in a balanced tree.",
  },
];
