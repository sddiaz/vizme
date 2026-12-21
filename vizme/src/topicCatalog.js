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
    problem: 'How do you put a list of values in order, such as cheapest price first?',
    context:
      'An online store shows the lowest prices first. A program needs clear steps for doing this with eight values or eight million. Different sorting methods trade off speed, memory, and simplicity.',
    idea: 'Compare values and move them until the whole list is in order. Each method does this with different steps.',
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
    problem: 'How do you find one item in a list without checking every item?',
    context:
      'To find a word in a dictionary, you open near the middle and rule out half the pages, then repeat. A program can do the same on a sorted list: each guess removes many items that cannot be the answer.',
    idea: 'Use the order of the list to rule out many items with every check.',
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
    problem: 'Starting at one place in a network, how do you visit every place you can reach?',
    context:
      'On a subway map, stations are linked by tracks. Starting at station A, you want to visit every station you can get to, once each, without going around in circles. Web crawlers and games explore networks the same way.',
    idea: 'Remember which places you have visited, and keep a list of places still to check.',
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
    problem: 'How do you decide which item to handle next: the newest or the oldest?',
    context:
      'An editor’s undo button reverses the most recent action first. A help desk serves the person who has waited the longest. Both keep items in order, but they take the next item from opposite ends.',
    idea: 'A stack gives back the newest item first. A queue gives back the oldest item first.',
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
    problem: 'How do you quickly find every saved word that starts with the letters someone typed?',
    context:
      'When you type “te” into a search box, autocomplete suggests “tea”, “team”, and “tent”. A trie (say “try”) stores words as paths of letters, so words that begin the same way share the same path.',
    idea: 'Store each word one letter at a time along shared paths. Following a prefix leads only to the words that start with it.',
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
    problem: 'How do you find a stored value by its name without scanning the whole list?',
    context:
      'A contacts app shows Maya’s details the moment you search, even with thousands of contacts. A hash table does this by turning each name into the spot where its details are stored, so there is no need to read every contact.',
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
    problem: 'How do you find the best stretch of consecutive days in a row of daily numbers?',
    context:
      'A website counts its visitors each day and stores the counts in a row, called an array. Each count has a numbered position called its index, and counting starts at 0: day 1 is stored at index 0, day 2 at index 1, and so on. A sliding window (a short stretch of neighboring days that moves along one day at a time) finds the busiest three days in a row.',
    idea: 'Slide the window along the row: add the new day, drop the oldest day, and keep the best total.',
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
    problem:
      'How do you quickly get the highest-priority item from a collection that keeps changing?',
    context:
      'A game shows the three highest scores while new scores keep arriving. Sorting everything after each score is slow. A heap keeps the item you care about at the top, so you can read or replace it right away.',
    idea: 'Keep a small heap of the best scores so far. Its top is the lowest of them, so it is the first to be replaced by a better score.',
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
    type: 'Algorithm',
    status: 'Interactive study',
    tags: ['graph', 'dag', 'dependencies', 'ordering', 'build system', 'prerequisite', 'kahn'],
    problem: 'Given courses and their prerequisites, in what order can you take them all?',
    context:
      'To graduate, you must take a list of classes, and some require others first: Algorithms needs Intro CS and Calculus. Topological sorting finds an order where every course comes after its prerequisites. Build tools and task planners use the same idea.',
    idea: 'Start with courses that have no prerequisites. As you finish each one, unlock the courses that were waiting for it.',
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
    type: 'Algorithm',
    status: 'Interactive study',
    tags: ['graph', 'bfs', 'dijkstra', 'weighted', 'route', 'distance'],
    problem: 'What is the cheapest route between two locations?',
    context:
      'A map app finds the quickest way from your start to your destination when every road takes a different amount of time. Each road has a cost, such as minutes of travel, and the best route has the smallest total. Here, find the cheapest route from A to F.',
    idea: 'Always extend the cheapest route found so far, then update the best known cost of the places next to it.',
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
    problem: 'How do you quickly tell whether two items are already connected?',
    context:
      'As new roads are built, a map app must answer: can you get from town A to town B? Searching the whole map after every new road is slow. Union-Find keeps towns in groups, each with a leader, so the check is just comparing two leaders.',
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
    type: 'Algorithm',
    status: 'Interactive study',
    tags: ['graph', 'tsp', 'route', 'optimization', 'cities', 'traveling salesman'],
    problem: 'What is the shortest round trip that visits every stop exactly once?',
    context:
      'A delivery driver must visit several addresses and then return to the depot. The number of possible orders explodes as stops are added, so checking them all gets very slow. A quick shortcut is to always drive to the nearest stop not yet visited, but that can miss the best route.',
    idea: 'Compare a quick method (go to the nearest unvisited stop) with checking every possible order to find the true shortest.',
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
