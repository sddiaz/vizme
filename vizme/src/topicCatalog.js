import { patternLessons } from './patternLessons.js';
import { structureLessons } from './structureLessons.js';

// Concise field notes. Sources are linked in the UI; this is a curated study set,
// not a claim that any particular topic is guaranteed in an interview.
export const topics = [
  {
    id: 'sorting',
    name: 'Sorting',
    type: 'Algorithm',
    status: 'Interactive study',
    tags: ['array', 'order', 'prices', 'sort'],
    problem: 'How can a program put data in order?',
    context:
      'A store lists prices, a leaderboard ranks scores, and a scheduler orders jobs by deadline. The rule must work for eight values and for millions.',
    idea: 'Compare values and move them into a consistent order. The choice of method changes the work, memory, and guarantees.',
    methods: [
      ['Bubble sort', 'Swap neighboring values that are out of order until a pass makes no swaps.'],
      ['Selection sort', 'Find the smallest remaining value and place it at the next position.'],
      ['Insertion sort', 'Take each new value and insert it into the ordered prefix.'],
      [
        'Merge sort',
        'Sort two halves, then combine them by repeatedly taking the smaller front value.',
      ],
      ['Quick sort', 'Partition around a pivot, then repeat on the regions on either side.'],
      [
        'Heap sort',
        'Build a max heap, repeatedly move its largest value to the end, and restore the heap.',
      ],
      [
        'Counting sort',
        'Count occurrences of bounded integer keys, then reconstruct the ordered output.',
      ],
      [
        'Radix sort',
        'Order values one digit or character position at a time with a stable inner sort.',
      ],
      ['Bucket sort', 'Distribute values into ranges, sort each range, then concatenate them.'],
      ['TimSort', 'Identify ordered runs, extend short runs with insertion sort, and merge them.'],
    ],
    sources: [
      [
        'Tech Interview Handbook',
        'https://www.techinterviewhandbook.org/algorithms/sorting-searching/',
      ],
      [
        'Interview Cake sorting reference',
        'https://www.interviewcake.com/sorting-algorithm-cheat-sheet.pdf',
      ],
    ],
  },
  {
    id: 'searching',
    name: 'Searching',
    type: 'Algorithm',
    status: 'Interactive study',
    tags: ['array', 'linear search', 'binary search', 'dictionary', 'lookup', 'find'],
    problem: 'How do you find one item without checking everything?',
    context:
      'A dictionary finds a word, a store looks up a product, and an app locates a contact. Ordered data lets each inspection eliminate many candidates.',
    idea: 'Use the structure of the data to decide where to look next.',
    methods: [
      ['Linear search', 'Check items in sequence until the target is found or the list ends.'],
      ['Binary search', 'Inspect the midpoint of sorted data and discard the impossible half.'],
      [
        'Binary search on answer',
        'Test whether a candidate answer is feasible, then narrow a monotonic range.',
      ],
    ],
    sources: [
      [
        'Tech Interview Handbook',
        'https://www.techinterviewhandbook.org/algorithms/sorting-searching/',
      ],
    ],
  },
  {
    id: 'graph-traversal',
    name: 'Graph traversal',
    type: 'Algorithm',
    status: 'Interactive study',
    tags: ['graph', 'bfs', 'dfs', 'breadth first', 'depth first', 'network', 'route', 'grid'],
    problem: 'Which places can you reach from here?',
    context:
      'Transit maps connect stations, crawlers follow webpages, and games search grid cells. A traversal explores these networks without getting trapped in cycles.',
    idea: 'Track visited nodes and a frontier of nodes still to examine.',
    methods: [
      [
        'Breadth-first search',
        'Use a queue to explore every node at the current distance before going farther.',
      ],
      ['Depth-first search', 'Use a stack or recursion to follow one branch before backtracking.'],
      [
        'Grid traversal',
        'Treat neighboring cells as edges; check bounds and visited state before entering.',
      ],
      ['Bidirectional BFS', 'Search from both ends and stop when the two frontiers meet.'],
    ],
    sources: [
      [
        'Tech Interview Handbook graph guide',
        'https://www.techinterviewhandbook.org/algorithms/graph/',
      ],
    ],
  },
  {
    id: 'stacks',
    name: 'Stacks & queues',
    type: 'Data structure',
    status: 'Interactive study',
    tags: [
      'stack',
      'queue',
      'deque',
      'monotonic stack',
      'next greater',
      'parentheses',
      'histogram',
    ],
    problem: 'What should be processed next when order matters?',
    context:
      'An editor undoes the latest action, a service queue handles the oldest request, and a forecast finds the next warmer day. Each needs a different rule for what to process next.',
    idea: 'A stack removes the newest item; a queue removes the oldest. A monotonic stack discards candidates that a newer value makes irrelevant.',
    methods: [
      ['Stack / LIFO', 'Push new work on top and pop the most recent item first.'],
      ['Queue / FIFO', 'Enqueue work and remove it in arrival order.'],
      [
        'Monotonic increasing stack',
        'Keep candidates in increasing order to find a previous or next smaller value.',
      ],
      [
        'Monotonic decreasing stack',
        'Keep candidates in decreasing order to find a previous or next greater value.',
      ],
      ['Balanced delimiters', 'Push opening symbols; a closing symbol must match the top.'],
      [
        'Expression evaluation',
        'Use stacks to respect operator precedence and nested expressions.',
      ],
    ],
    sources: [
      [
        'Tech Interview Handbook study plan',
        'https://www.techinterviewhandbook.org/coding-interview-study-plan/',
      ],
      ['NeetCode 150', 'https://neetcode.io/practice/practice/neetcode150?topics=Stack'],
    ],
  },
  {
    id: 'tries',
    name: 'Tries',
    type: 'Data structure',
    status: 'Interactive study',
    tags: ['trie', 'prefix tree', 'autocomplete', 'word search', 'dictionary', 'strings'],
    problem: 'How can a dictionary answer prefix questions quickly?',
    context:
      'Autocomplete suggests words, a spell-checker tests prefixes, and a router matches path segments. Shared prefixes avoid rechecking every whole string.',
    idea: 'Store characters along shared paths. Following a prefix reaches only the words beneath it.',
    methods: [
      ['Insert', 'Walk or create one edge per character and mark the terminal node.'],
      ['Exact search', 'Follow the word and require a terminal marker at its end.'],
      ['Prefix search', 'Follow the prefix; any reachable node confirms that prefix exists.'],
      ['Wildcard search', 'Branch over possible child edges when a character can match anything.'],
      [
        'Grid word search',
        'Traverse board cells and trie prefixes together, pruning dead paths early.',
      ],
    ],
    sources: [
      [
        'Tech Interview Handbook trie guide',
        'https://www.techinterviewhandbook.org/algorithms/trie/',
      ],
      [
        'NeetCode trie practice',
        'https://neetcode.io/problems/implement-prefix-tree/question?list=neetcode150',
      ],
    ],
  },
  {
    id: 'hash-tables',
    name: 'Hash tables',
    type: 'Data structure',
    status: 'Interactive study',
    tags: ['hash map', 'dictionary', 'key value', 'lookup', 'collision', 'set', 'frequency'],
    problem: 'How can you retrieve a value by name quickly?',
    context:
      'A contact list finds a name, a cache retrieves a saved result, and a frequency counter tallies repeated values. Each needs fast access by key.',
    idea: 'Use a hash function to choose where to store a key. If two keys land together, keep both.',
    methods: [
      ['Hash map', 'Associate keys with values for fast average-case lookup and updates.'],
      ['Hash set', 'Store membership when the value itself is the key.'],
      [
        'Frequency map',
        'Count occurrences to expose duplicates, anagrams, or the most common item.',
      ],
      [
        'Collision handling',
        'Keep multiple keys that hash to the same location without losing either.',
      ],
    ],
    sources: [
      [
        'Tech Interview Handbook study plan',
        'https://www.techinterviewhandbook.org/coding-interview-study-plan/',
      ],
    ],
  },
  {
    id: 'arrays',
    name: 'Arrays & two pointers',
    type: 'Data structure',
    status: 'Interactive study',
    tags: ['array', 'list', 'index', 'two pointers', 'sliding window', 'prefix sum'],
    problem: 'How do you inspect ordered positions efficiently?',
    context:
      'A playlist jumps to a track, a sorted list finds a pair with a target sum, and a dashboard totals a range of daily scores. Positions make each operation possible.',
    idea: 'An array keeps items in order. Use their positions to find and compare them.',
    methods: [
      ['Two pointers', 'Move two indices according to a condition, often from opposite ends.'],
      ['Sliding window', 'Maintain a valid contiguous range while moving its boundaries.'],
      [
        'Prefix sums',
        'Precompute running totals so a range sum is the difference of two prefixes.',
      ],
      ['In-place partition', 'Rearrange values around a condition with a moving boundary.'],
    ],
    sources: [
      [
        'Tech Interview Handbook study plan',
        'https://www.techinterviewhandbook.org/coding-interview-study-plan/',
      ],
    ],
  },
  {
    id: 'heaps',
    name: 'Heaps & priority queues',
    type: 'Data structure',
    status: 'Interactive study',
    tags: ['heap', 'priority queue', 'top k', 'kth largest', 'min heap', 'max heap'],
    problem: 'How do you keep the next most important item ready?',
    context:
      'A scheduler chooses the next urgent job, a leaderboard keeps the top ten scores, and a stream merges sorted logs. Each needs the next best item quickly.',
    idea: 'Keep the smallest item at the top of a heap so it is easy to find.',
    methods: [
      ['Min / max heap', 'Maintain a complete tree whose parent outranks its children.'],
      ['Top K', 'Keep a heap of only the K best candidates seen so far.'],
      [
        'Heap merge',
        'Take the smallest current item from several sorted streams, then refill from that stream.',
      ],
    ],
    sources: [
      [
        'Tech Interview Handbook study plan',
        'https://www.techinterviewhandbook.org/coding-interview-study-plan/',
      ],
    ],
  },
  {
    id: 'topological-sort',
    name: 'Topological sorting',
    type: 'Graph algorithm',
    status: 'Interactive study',
    tags: ['graph', 'dag', 'dependencies', 'ordering', 'build system', 'prerequisite', 'kahn'],
    problem: 'What order makes every dependency come first?',
    context:
      'A build compiles dependencies first, a course plan respects prerequisites, and a workflow starts tasks only when their inputs are ready.',
    idea: 'Start with tasks that have no prerequisites. As you finish each one, unlock the tasks waiting for it.',
    methods: [
      [
        'Kahn’s algorithm',
        'Queue nodes with no unmet prerequisites; remove them and update their dependents.',
      ],
      [
        'DFS ordering',
        'Finish exploring every dependent path before placing a node into the order.',
      ],
      [
        'Cycle detection',
        'If no valid ordering covers every node, a dependency cycle blocks the schedule.',
      ],
    ],
    sources: [
      [
        'Tech Interview Handbook graph guide',
        'https://www.techinterviewhandbook.org/algorithms/graph/',
      ],
    ],
  },
  {
    id: 'shortest-path',
    name: 'Shortest paths',
    type: 'Graph algorithm',
    status: 'Interactive study',
    tags: ['graph', 'bfs', 'dijkstra', 'weighted', 'route', 'distance'],
    problem: 'What is the least expensive route from here?',
    context:
      'A map finds the fewest transfers, a delivery service minimizes travel time, and a game character seeks the least costly path. Edge weights determine which method applies.',
    idea: 'Always explore the cheapest route found so far, then update the cost of its neighbors.',
    methods: [
      [
        'BFS shortest path',
        'Explore unweighted routes in layers; the first arrival uses the fewest edges.',
      ],
      [
        'Dijkstra’s algorithm',
        'Repeatedly finalize the closest unsettled node using a min priority queue.',
      ],
      [
        'Path reconstruction',
        'Follow stored predecessors backward from the destination to recover the route.',
      ],
    ],
    sources: [
      [
        'Tech Interview Handbook graph guide',
        'https://www.techinterviewhandbook.org/algorithms/graph/',
      ],
    ],
  },
  {
    id: 'union-find',
    name: 'Union-Find',
    type: 'Data structure',
    status: 'Interactive study',
    tags: ['graph', 'disjoint set', 'connectivity', 'cycle', 'kruskal', 'components'],
    problem: 'Do these two items belong to the same group?',
    context:
      'A network groups connected devices, a map merges new roads into regions, and a graph builder rejects cycle-forming edges. Repeated traversals waste work as connections arrive.',
    idea: 'Give each group a leader. When two groups connect, join them under one leader.',
    methods: [
      ['Find', 'Follow parent links to the root that represents a group.'],
      ['Union', 'Join two roots when a new connection merges their groups.'],
      ['Cycle detection', 'An edge connecting items already in the same group closes a cycle.'],
    ],
    sources: [
      [
        'NeetCode graph essentials',
        'https://www.linkedin.com/posts/neetcodeio_there-are-100s-of-graph-algorithms-but-these-activity-7428105725048061952-jB5q',
      ],
    ],
  },
  {
    id: 'traveling-salesperson',
    name: 'Traveling salesperson',
    type: 'Advanced graph problem',
    status: 'Interactive study',
    tags: ['graph', 'tsp', 'route', 'optimization', 'cities', 'traveling salesman'],
    problem: 'What is the shortest route that visits every stop?',
    context:
      'A courier visits every delivery stop, a machine drills every required point, and a technician inspects every site before returning. Possible routes grow rapidly with the number of stops.',
    idea: 'Try the closest stop first for a quick route, or check every route to find the shortest one.',
    methods: [
      ['Exhaustive search', 'Check every possible tour; accurate but scales factorially.'],
      ['Subset dynamic programming', 'Reuse the best cost for a visited subset and last stop.'],
      [
        'Nearest neighbor heuristic',
        'Repeatedly take the nearest unvisited stop; fast but not always optimal.',
      ],
    ],
    sources: [['VisuAlgo TSP module', 'https://visualgo.net/en/tsp']],
  },
  structureLessons['linked-lists'],
  structureLessons.trees,
  ...Object.values(patternLessons),
];
