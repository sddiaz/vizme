# Vizme

Vizme is an interactive field guide to algorithms and data structures. Each topic opens with a practical problem, then lets you inspect the steps of a real algorithm trace. The interface uses restrained color, typography, and layered paper geometry so the state of the algorithm stays readable.

## Run locally

Requires Node.js 22.12+ (Node 26 is also supported by the current Vite toolchain).

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000). Topic pages have direct URLs such as `/sorting`, `/graph-traversal`, and `/hash-tables`; refresh and browser history work locally.

```bash
npm test          # deterministic trace and route checks
npm run build     # production files in dist/
npm run preview   # inspect the production build locally
```

A static production host must rewrite topic paths to `index.html` so direct loads and refreshes work. Set that rewrite in the host configuration when deploying.

## Interactive studies

- **Sorting:** manually order values, then step through bubble, selection, insertion, merge, quick, heap, counting, and radix sort. Bucket sort and TimSort are summarized in the method notes.
- **Searching:** compare linear and binary search.
- **Graph traversal:** compare breadth-first and depth-first search on a route map.
- **Stacks & queues:** resolve the next warmer day with a monotonic stack.
- **Tries:** follow a prefix through shared word paths.
- **Hash tables:** build buckets, inspect a collision chain, and look up a key.
- **Arrays & two pointers:** move a sliding window over daily counts.
- **Heaps & priority queues:** maintain the top K scores in a min heap.
- **Topological sorting:** run Kahn's algorithm over a dependency graph.
- **Shortest paths:** trace Dijkstra's decisions on a weighted map.
- **Union-Find:** merge connected groups with path compression and rank.
- **Traveling salesperson:** compare a nearest-neighbor tour with the exact optimum on five stops. This is an advanced case study, outside the core interview track.

- **Dynamic programming:** count stair climbs and paths through a grid.
- **Backtracking:** build subsets by choosing and undoing choices.
- **Greedy algorithms:** find the best stock trade in one pass.
- **Intervals:** merge overlapping ranges.
- **Bit manipulation:** use XOR to find the unpaired number.

## Interview code

Every topic includes one representative interview implementation in C++20, Python 3.10+, and TypeScript. The language tabs include a copy control. These are algorithm examples, separate from Vizme’s React UI code.

Run `npm run examples:check` to compile the C++ and TypeScript snippets and load the Python definitions. The examples assume valid interview inputs unless their code explicitly validates them.

The traces are deterministic functions in `src/*Trace.js`. Components use those snapshots for playback, stepping, and scrubbing. Topic descriptions and concise method summaries live in `src/topicCatalog.js`.

## References

The study set is curated, not a measured probability of any interview question. Further reading is linked within each topic. Core references include the [Tech Interview Handbook](https://www.techinterviewhandbook.org/algorithms/), [Interview Cake's sorting reference](https://www.interviewcake.com/sorting-algorithm-cheat-sheet.pdf), [NeetCode 150](https://neetcode.io/practice), and [VisuAlgo](https://visualgo.net/en).
