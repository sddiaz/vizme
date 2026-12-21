export const codeExamplesC = {
  'topological-sort': {
    main: {
      name: "Kahn's algorithm",
      summary: 'Repeatedly take tasks with no unmet prerequisites.',
      code: {
        cpp: `#include <queue>
#include <utility>
#include <vector>

std::vector<int> topologicalSort(int count,
                                  const std::vector<std::pair<int, int>>& edges) {
  std::vector<std::vector<int>> next(count);
  std::vector<int> indegree(count, 0), order;
  for (auto [before, after] : edges) {
    next[before].push_back(after);
    ++indegree[after];
  }
  std::queue<int> ready;
  for (int node = 0; node < count; ++node)
    if (indegree[node] == 0) ready.push(node);
  while (!ready.empty()) {
    int node = ready.front(); ready.pop();
    order.push_back(node);
    for (int child : next[node])
      if (--indegree[child] == 0) ready.push(child);
  }
  return static_cast<int>(order.size()) == count ? order : std::vector<int>{};
}`,
        python: `from collections import deque

def topological_sort(count: int, edges: list[tuple[int, int]]) -> list[int]:
    next_nodes = [[] for _ in range(count)]
    indegree = [0] * count
    for before, after in edges:
        next_nodes[before].append(after)
        indegree[after] += 1
    ready = deque(node for node in range(count) if indegree[node] == 0)
    order: list[int] = []
    while ready:
        node = ready.popleft()
        order.append(node)
        for child in next_nodes[node]:
            indegree[child] -= 1
            if indegree[child] == 0:
                ready.append(child)
    return order if len(order) == count else []`,
        typescript: `function topologicalSort(count: number,
  edges: ReadonlyArray<readonly [number, number]>): number[] {
  const next: number[][] = Array.from({ length: count }, () => []);
  const indegree = Array<number>(count).fill(0);
  for (const [before, after] of edges) {
    next[before].push(after);
    indegree[after]++;
  }
  const ready: number[] = [];
  for (let node = 0; node < count; node++)
    if (indegree[node] === 0) ready.push(node);
  const order: number[] = [];
  let head = 0;
  while (head < ready.length) {
    const node = ready[head++];
    order.push(node);
    for (const child of next[node])
      if (--indegree[child] === 0) ready.push(child);
  }
  return order.length === count ? order : [];
}`,
      },
    },
    bonus: {
      name: 'From scratch: DFS ordering with cycle detection',
      summary: 'Use a three-state array to detect back edges before reversing finish order.',
      code: {
        cpp: `#include <algorithm>
#include <vector>

std::vector<int> topoDfs(const std::vector<std::vector<int>>& graph) {
  std::vector<int> color(graph.size(), 0), order;
  auto visit = [&](auto&& self, int node) -> bool {
    color[node] = 1; // active
    for (int child : graph[node]) {
      if (color[child] == 1) return false; // cycle
      if (color[child] == 0 && !self(self, child)) return false;
    }
    color[node] = 2; // finished
    order.push_back(node);
    return true;
  };
  for (int node = 0; node < static_cast<int>(graph.size()); ++node)
    if (color[node] == 0 && !visit(visit, node)) return {};
  std::reverse(order.begin(), order.end());
  return order;
}`,
        python: `def topo_dfs(graph: list[list[int]]) -> list[int]:
    color = [0] * len(graph)  # unseen, active, finished
    order: list[int] = []

    def visit(node: int) -> bool:
        color[node] = 1
        for child in graph[node]:
            if color[child] == 1:
                return False
            if color[child] == 0 and not visit(child):
                return False
        color[node] = 2
        order.append(node)
        return True

    for node in range(len(graph)):
        if color[node] == 0 and not visit(node):
            return []
    return order[::-1]`,
        typescript: `function topoDfs(graph: readonly number[][]): number[] {
  const color = Array<number>(graph.length).fill(0);
  const order: number[] = [];
  const visit = (node: number): boolean => {
    color[node] = 1; // active
    for (const child of graph[node]) {
      if (color[child] === 1) return false;
      if (color[child] === 0 && !visit(child)) return false;
    }
    color[node] = 2; // finished
    order.push(node);
    return true;
  };
  for (let node = 0; node < graph.length; node++)
    if (color[node] === 0 && !visit(node)) return [];
  return order.reverse();
}`,
      },
    },
  },
  'shortest-path': {
    main: {
      name: "Dijkstra's algorithm",
      summary: 'Settle the cheapest reachable node, then relax its outgoing edges.',
      code: {
        cpp: `#include <limits>
#include <utility>
#include <vector>

std::vector<int> dijkstra(
    const std::vector<std::vector<std::pair<int, int>>>& graph, int start) {
  const int INF = std::numeric_limits<int>::max();
  std::vector<int> distance(graph.size(), INF);
  std::vector<bool> settled(graph.size(), false);
  distance[start] = 0;
  for (int step = 0; step < static_cast<int>(graph.size()); ++step) {
    int node = -1;
    for (int i = 0; i < static_cast<int>(graph.size()); ++i)
      if (!settled[i] && distance[i] != INF &&
          (node == -1 || distance[i] < distance[node])) node = i;
    if (node == -1) break;
    settled[node] = true;
    for (auto [next, cost] : graph[node])
      if (!settled[next] && distance[node] + cost < distance[next])
        distance[next] = distance[node] + cost;
  }
  return distance; // unreachable nodes stay INF
}`,
        python: `from math import inf

def dijkstra(graph: list[list[tuple[int, int]]], start: int) -> list[float]:
    distance = [inf] * len(graph)
    settled = [False] * len(graph)
    distance[start] = 0
    for _ in graph:
        node = min((i for i in range(len(graph)) if not settled[i]),
                   key=lambda i: distance[i], default=None)
        if node is None or distance[node] == inf:
            break
        settled[node] = True
        for neighbor, cost in graph[node]:
            if not settled[neighbor]:
                distance[neighbor] = min(distance[neighbor],
                                         distance[node] + cost)
    return distance`,
        typescript: `function dijkstra(
  graph: ReadonlyArray<ReadonlyArray<readonly [number, number]>>,
  start: number): number[] {
  const distance = Array<number>(graph.length).fill(Infinity);
  const settled = Array<boolean>(graph.length).fill(false);
  distance[start] = 0;
  for (let step = 0; step < graph.length; step++) {
    let node = -1;
    for (let i = 0; i < graph.length; i++)
      if (!settled[i] && Number.isFinite(distance[i]) &&
          (node === -1 || distance[i] < distance[node])) node = i;
    if (node === -1) break;
    settled[node] = true;
    for (const [next, cost] of graph[node])
      if (!settled[next])
        distance[next] = Math.min(distance[next], distance[node] + cost);
  }
  return distance;
}`,
      },
    },
    bonus: {
      name: 'From scratch: reconstruct a route',
      summary: 'When relaxing an edge, record its predecessor; walk those links backward.',
      code: {
        cpp: `#include <algorithm>
#include <vector>

std::vector<int> buildPath(const std::vector<int>& parent,
                           int start, int target) {
  std::vector<int> path;
  for (int node = target; node != -1; node = parent[node]) {
    path.push_back(node);
    if (node == start) break;
  }
  if (path.empty() || path.back() != start) return {};
  std::reverse(path.begin(), path.end());
  return path;
}
// On a better relaxation: parent[next] = node. Initialize parents to -1.`,
        python: `def build_path(parent: list[int], start: int, target: int) -> list[int]:
    path: list[int] = []
    node = target
    while node != -1:
        path.append(node)
        if node == start:
            break
        node = parent[node]
    return path[::-1] if path[-1] == start else []
# On a better relaxation: parent[neighbor] = node.
# Initialize parents to -1.`,
        typescript: `function buildPath(parent: readonly number[], start: number,
                   target: number): number[] {
  const path: number[] = [];
  for (let node = target; node !== -1; node = parent[node]) {
    path.push(node);
    if (node === start) break;
  }
  return path.at(-1) === start ? path.reverse() : [];
}
// On a better relaxation: parent[next] = node.
// Initialize parents to -1.`,
      },
    },
  },
  'union-find': {
    main: {
      name: 'Disjoint Set Union',
      summary: 'Find a group root and merge roots using rank and path compression.',
      code: {
        cpp: `#include <numeric>
#include <utility>
#include <vector>

class DSU {
  std::vector<int> parent, rank;
public:
  explicit DSU(int count) : parent(count), rank(count, 0) {
    std::iota(parent.begin(), parent.end(), 0);
  }
  int find(int node) {
    if (parent[node] != node) parent[node] = find(parent[node]);
    return parent[node];
  }
  bool unite(int a, int b) {
    a = find(a); b = find(b);
    if (a == b) return false;
    if (rank[a] < rank[b]) std::swap(a, b);
    parent[b] = a;
    if (rank[a] == rank[b]) ++rank[a];
    return true;
  }
  bool connected(int a, int b) { return find(a) == find(b); }
};`,
        python: `class DSU:
    def __init__(self, count: int) -> None:
        self.parent = list(range(count))
        self.rank = [0] * count

    def find(self, node: int) -> int:
        if self.parent[node] != node:
            self.parent[node] = self.find(self.parent[node])
        return self.parent[node]

    def unite(self, a: int, b: int) -> bool:
        a, b = self.find(a), self.find(b)
        if a == b:
            return False
        if self.rank[a] < self.rank[b]:
            a, b = b, a
        self.parent[b] = a
        if self.rank[a] == self.rank[b]:
            self.rank[a] += 1
        return True

    def connected(self, a: int, b: int) -> bool:
        return self.find(a) == self.find(b)`,
        typescript: `class DSU {
  private readonly parent: number[];
  private readonly rank: number[];
  constructor(count: number) {
    this.parent = Array.from({ length: count }, (_, i) => i);
    this.rank = Array<number>(count).fill(0);
  }
  find(node: number): number {
    if (this.parent[node] !== node)
      this.parent[node] = this.find(this.parent[node]);
    return this.parent[node];
  }
  unite(a: number, b: number): boolean {
    a = this.find(a); b = this.find(b);
    if (a === b) return false;
    if (this.rank[a] < this.rank[b]) [a, b] = [b, a];
    this.parent[b] = a;
    if (this.rank[a] === this.rank[b]) this.rank[a]++;
    return true;
  }
  connected(a: number, b: number): boolean {
    return this.find(a) === this.find(b);
  }
}`,
      },
    },
    bonus: {
      name: 'From scratch: components with array DFS',
      summary: 'Count connected groups without DSU or a built-in set.',
      code: {
        cpp: `#include <utility>
#include <vector>

int countComponents(int n, const std::vector<std::pair<int, int>>& edges) {
  std::vector<std::vector<int>> graph(n);
  for (auto [a, b] : edges) {
    graph[a].push_back(b); graph[b].push_back(a);
  }
  std::vector<bool> seen(n, false);
  int groups = 0;
  for (int start = 0; start < n; ++start) {
    if (seen[start]) continue;
    ++groups;
    std::vector<int> stack{start};
    while (!stack.empty()) {
      int node = stack.back(); stack.pop_back();
      if (seen[node]) continue;
      seen[node] = true;
      for (int next : graph[node]) if (!seen[next]) stack.push_back(next);
    }
  }
  return groups;
}`,
        python: `def count_components(n: int, edges: list[tuple[int, int]]) -> int:
    graph: list[list[int]] = [[] for _ in range(n)]
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)
    seen = [False] * n
    groups = 0
    for start in range(n):
        if seen[start]:
            continue
        groups += 1
        stack = [start]
        while stack:
            node = stack.pop()
            if seen[node]:
                continue
            seen[node] = True
            stack.extend(next_node for next_node in graph[node]
                         if not seen[next_node])
    return groups`,
        typescript: `function countComponents(n: number,
  edges: ReadonlyArray<readonly [number, number]>): number {
  const graph: number[][] = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) { graph[a].push(b); graph[b].push(a); }
  const seen = Array<boolean>(n).fill(false);
  let groups = 0;
  for (let start = 0; start < n; start++) {
    if (seen[start]) continue;
    groups++;
    const stack = [start];
    while (stack.length) {
      const node = stack.pop()!;
      if (seen[node]) continue;
      seen[node] = true;
      for (const next of graph[node]) if (!seen[next]) stack.push(next);
    }
  }
  return groups;
}`,
      },
    },
  },
  'traveling-salesperson': {
    main: {
      name: 'Nearest-neighbor tour',
      summary: 'Repeatedly visit the closest unvisited stop, then return to the start.',
      code: {
        cpp: `#include <cmath>
#include <limits>
#include <vector>

struct Point { double x, y; };
std::vector<int> nearestTour(const std::vector<Point>& points) {
  if (points.empty()) return {};
  std::vector<bool> used(points.size(), false);
  std::vector<int> route{0};
  used[0] = true;
  while (route.size() < points.size()) {
    int best = -1;
    double bestCost = std::numeric_limits<double>::infinity();
    for (int i = 1; i < static_cast<int>(points.size()); ++i) {
      if (used[i]) continue;
      double cost = std::hypot(points[i].x - points[route.back()].x,
                               points[i].y - points[route.back()].y);
      if (cost < bestCost) { best = i; bestCost = cost; }
    }
    used[best] = true;
    route.push_back(best);
  }
  route.push_back(0);
  return route;
}`,
        python: `from math import dist

def nearest_tour(points: list[tuple[float, float]]) -> list[int]:
    if not points:
        return []
    remaining = list(range(1, len(points)))
    route = [0]
    while remaining:
        current = route[-1]
        next_stop = min(remaining, key=lambda i: dist(points[current], points[i]))
        remaining.remove(next_stop)
        route.append(next_stop)
    route.append(0)
    return route`,
        typescript: `type Point = { x: number; y: number };
function nearestTour(points: readonly Point[]): number[] {
  if (!points.length) return [];
  const remaining = new Set(points.map((_, i) => i).slice(1));
  const route = [0];
  while (remaining.size) {
    let best = -1, bestCost = Infinity;
    for (const index of remaining) {
      const a = points[route[route.length - 1]], b = points[index];
      const cost = Math.hypot(a.x - b.x, a.y - b.y);
      if (cost < bestCost) { best = index; bestCost = cost; }
    }
    remaining.delete(best);
    route.push(best);
  }
  return [...route, 0];
}`,
      },
    },
    bonus: {
      name: 'From scratch: exact subset dynamic programming',
      summary: 'Use a bitmask and a table of best partial tours to guarantee the optimum.',
      code: {
        cpp: `#include <algorithm>
#include <limits>
#include <vector>

int exactTour(const std::vector<std::vector<int>>& cost) {
  int n = static_cast<int>(cost.size());
  if (n <= 1) return 0;
  int full = 1 << n;
  const int INF = std::numeric_limits<int>::max() / 4;
  std::vector dp(full, std::vector<int>(n, INF));
  dp[1][0] = 0;
  for (int mask = 1; mask < full; mask += 2)
    for (int last = 0; last < n; ++last) {
      if (dp[mask][last] == INF) continue;
      for (int next = 1; next < n; ++next)
        if (!(mask & (1 << next)))
          dp[mask | (1 << next)][next] = std::min(
              dp[mask | (1 << next)][next], dp[mask][last] + cost[last][next]);
    }
  int best = INF;
  for (int last = 1; last < n; ++last)
    best = std::min(best, dp[full - 1][last] + cost[last][0]);
  return best;
}`,
        python: `def exact_tour(cost: list[list[int]]) -> int:
    n = len(cost)
    if n <= 1:
        return 0
    full = 1 << n
    inf = float("inf")
    dp = [[inf] * n for _ in range(full)]
    dp[1][0] = 0
    for mask in range(1, full, 2):
        for last in range(n):
            if dp[mask][last] == inf:
                continue
            for nxt in range(1, n):
                if not mask & (1 << nxt):
                    state = mask | (1 << nxt)
                    dp[state][nxt] = min(dp[state][nxt],
                                         dp[mask][last] + cost[last][nxt])
    return int(min(dp[full - 1][last] + cost[last][0]
                   for last in range(1, n)))`,
        typescript: `function exactTour(cost: readonly number[][]): number {
  const n = cost.length;
  if (n <= 1) return 0;
  const full = 1 << n; // suitable for small n (bitmasks use 32-bit integers)
  const dp = Array.from({ length: full }, () => Array<number>(n).fill(Infinity));
  dp[1][0] = 0;
  for (let mask = 1; mask < full; mask += 2)
    for (let last = 0; last < n; last++) {
      if (!Number.isFinite(dp[mask][last])) continue;
      for (let next = 1; next < n; next++) {
        if (mask & (1 << next)) continue;
        const state = mask | (1 << next);
        dp[state][next] = Math.min(dp[state][next],
                                   dp[mask][last] + cost[last][next]);
      }
    }
  return Math.min(...Array.from({ length: n - 1 }, (_, i) =>
    dp[full - 1][i + 1] + cost[i + 1][0]));
}`,
      },
    },
  },
};
