// Teaching content for every lesson, following the Vizme lesson framework:
// mental model and mechanics (before the visual), then why it works, cost,
// when to use it, common mistakes, and practice (after the visual).
// Keep each section short: teach only what the target idea needs.

export const lessonGuides = {
  sorting: {
    model:
      'Sorting means fixing whatever is out of order until nothing is. Every method does this, but they split the work differently.',
    mechanics: [
      'Compare-and-swap methods (bubble, selection, insertion) fix one value at a time with simple passes.',
      'Divide-and-conquer methods (merge, quick) split the list, sort the parts, and combine them.',
      'Heap sort uses a heap to pull out the largest value again and again.',
      'Counting and radix sort never compare two values. They group values by their digits or exact amount, so they only work on whole numbers in a known range.',
      'A stable sort keeps equal values in their original order. Sorting shoppers by price keeps same-priced items in name order.',
    ],
    why: 'Simple sorts end each pass with at least one more value in its final place, so after n passes everything is placed. Merge sort works because merging two already-sorted halves only ever needs to compare their front values.',
    complexity: [
      ['Bubble, selection, insertion', 'O(n²)', 'O(1)'],
      ['Merge sort (stable)', 'O(n log n)', 'O(n)'],
      ['Quick sort', 'O(n log n) average, O(n²) worst', 'O(log n)'],
      ['Heap sort', 'O(n log n)', 'O(1)'],
      ['Counting sort (values up to k)', 'O(n + k)', 'O(k)'],
      ['Radix sort (d digits)', 'O(d·(n + 10))', 'O(n)'],
    ],
    complexityNote:
      'Any method that only compares pairs of values needs about n log n comparisons in the worst case. Counting and radix sort avoid this limit by not comparing at all.',
    recognize: [
      'Sorting first makes the rest easy: two pointers, merging intervals, binary search, greedy choices.',
      'In an interview you usually call the built-in sort. Know that it costs O(n log n).',
      'Ask whether you need stability when items have more than one key.',
    ],
    misconceptions: [
      'Quick sort is not always fastest: with a poor pivot (like the last value of an already-sorted list) it takes O(n²).',
      'O(n²) sorts are not useless. Insertion sort is very fast on small or nearly sorted lists, which is why real libraries use it inside bigger sorts.',
    ],
  },

  searching: {
    model:
      'Guess the middle. Because the list is sorted, the answer tells you which half cannot contain the target, so you throw that half away.',
    mechanics: [
      'lo and hi mark the part of the list that could still hold the target.',
      'mid is the position halfway between them.',
      'If the middle value is too small, the target must be to the right: move lo past mid. If too big, move hi before mid.',
      'Stop when you find it, or when lo passes hi (nothing left to check).',
    ],
    why: 'The rule that keeps it correct (its invariant): if the target is in the list, it is always between lo and hi. Every step keeps that true while removing half of what is left. Halving 1,000,000 items takes only about 20 steps, which is where O(log n) comes from.',
    complexity: [
      ['Linear search', 'O(n)', 'O(1)'],
      ['Binary search', 'O(log n)', 'O(1)'],
    ],
    complexityNote:
      'Binary search needs sorted data. If you have to sort first, that costs O(n log n), worth it only when you will search many times.',
    recognize: [
      'The input is sorted, or you are told to beat O(n).',
      '“Find the first or last position where…”',
      '“Find the smallest value that works.” If a yes/no check flips only once (no, no, no, yes, yes), you can binary search on the answer.',
    ],
    misconceptions: [
      'Binary search does not work on an unsorted list.',
      'Most bugs are off-by-one: lo <= hi versus lo < hi, and mid versus mid ± 1. Decide what lo and hi mean, then keep that promise.',
    ],
  },

  'graph-traversal': {
    model:
      'A graph is a set of places (nodes) joined by connections (edges). Breadth-first search spreads out like ripples, one layer at a time. Depth-first search explores a maze: follow one corridor to the end, then back up.',
    mechanics: [
      'Each node keeps a list of its neighbors (an adjacency list).',
      'The frontier holds places found but not yet explored. BFS keeps it in a queue (oldest first); DFS keeps it in a stack (newest first).',
      'The visited set remembers places already reached, so a loop like A → B → A cannot trap the search forever.',
      'A grid is a graph too: every cell is a node, and its up, down, left, and right neighbors are its edges.',
    ],
    why: 'Every place you can reach gets added to the frontier from a neighbor that was reached first, so nothing reachable is missed. BFS finishes each distance before the next, so the first time it reaches a place, it used the fewest possible edges.',
    complexity: [['BFS or DFS', 'O(V + E)', 'O(V)']],
    complexityNote:
      'V is the number of places and E the number of connections. Each place enters the frontier once, and each connection is checked once (twice if it goes both ways).',
    recognize: [
      '“Can you reach…”, “are these connected…”, “how many separate regions…”: either BFS or DFS.',
      '“Fewest steps or moves”: BFS.',
      '“Explore every path” or “go as deep as possible”: DFS.',
      'Grids of land and water, mazes, and boards are graphs in disguise.',
    ],
    misconceptions: [
      'BFS finds the fewest edges, not the cheapest route when connections have different costs. That needs a shortest-path algorithm.',
      'DFS does not find the shortest path.',
    ],
  },

  stacks: {
    model:
      'A stack is a pile of plates: you add and remove at the top, so the newest item leaves first (LIFO). A queue is a checkout line: people join at the back and leave from the front, so the oldest leaves first (FIFO).',
    mechanics: [
      'Stack: push adds to the top, pop removes the top, peek looks at the top. Each is O(1).',
      'Queue: enqueue adds to the back, dequeue removes the front. Each is O(1). Breadth-first search uses a queue.',
      'A monotonic stack keeps its items in order. In this lesson, the stack holds days still waiting for a warmer day, with the coldest on top.',
    ],
    why: 'When a warmer day arrives, every colder day on top of the stack has found its answer, so pop them. A day still on the stack is warmer than every day above it, so nothing above can answer it first. Each day is pushed once and popped at most once, so the whole pass is O(n) even though there is a loop inside a loop.',
    complexity: [
      ['Check every later day for each day', 'O(n²)', 'O(1)'],
      ['Monotonic stack', 'O(n)', 'O(n)'],
    ],
    complexityNote:
      'This is an amortized cost: one step can pop many days, but across the whole pass, each day is popped only once.',
    recognize: [
      '“Next greater” or “next smaller” element, or “how long until…”.',
      'Matching pairs that nest, like brackets: push openers, pop on closers.',
      'Undo history, or anything where the most recent item matters most.',
      'Processing in arrival order (tasks, BFS): use a queue.',
    ],
    misconceptions: [
      'A while loop inside a for loop is not automatically O(n²). Count how many times each item can be removed.',
    ],
  },

  tries: {
    model:
      'A trie is a tree of letters. Words that start the same way share the same path, like “tea” and “team” sharing t → e → a.',
    mechanics: [
      'The root is empty. Each step down adds one letter.',
      'Each node’s children are the possible next letters.',
      'An end-of-word marker shows where a real word stops, so “te” can be a path without being a stored word.',
      'A prefix search only needs the path to exist. A whole-word search also needs the end-of-word marker.',
    ],
    why: 'Every word with a given prefix starts with the same letters, so it must sit below that prefix’s path, and no other word can be down there. Following the prefix leads straight to exactly the matching words.',
    complexity: [
      ['Check a prefix against a list of n words', 'O(n · m)', 'O(1)'],
      ['Trie insert, search, or prefix check', 'O(m)', 'O(total letters stored)'],
    ],
    complexityNote:
      'm is the length of the word or prefix. A hash set can check a whole word in O(m) too, but it cannot answer “which words start with te?” without checking every word.',
    recognize: [
      'Autocomplete and “starts with” questions.',
      'Many lookups against one fixed dictionary.',
      'Word games on a grid where you can stop exploring as soon as no word starts with the letters so far.',
    ],
    misconceptions: [
      'Trie lookups are not O(1): they take one step per letter, no matter how many words are stored.',
      'Tries can use a lot of memory, since every new letter path is a new node.',
    ],
  },

  'hash-tables': {
    model:
      'A hash table works like a coat check. You hand over a name, it becomes a hook number, and you walk straight to that hook instead of searching every coat.',
    mechanics: [
      'A key is what you look up (a name). A value is what is stored with it (a phone number).',
      'A hash function turns the key into a slot number. The demo adds letter codes, a toy rule; real hash functions spread keys much more evenly.',
      'A collision is two keys landing in the same slot. Here each slot holds a small list (a bucket), and you check the keys in it.',
      'When the table gets too full, it grows and re-places every key, which keeps buckets short.',
    ],
    why: 'The same key always produces the same slot, so a lookup goes straight to the one bucket that could hold it. With a good hash function and resizing, buckets stay tiny, so lookups take about the same time no matter how many keys there are.',
    complexity: [
      ['Two Sum by checking every pair', 'O(n²)', 'O(1)'],
      ['Two Sum by sorting + two pointers', 'O(n log n)', 'O(n)'],
      ['Two Sum with a hash map', 'O(n)', 'O(n)'],
    ],
    complexityNote:
      'Hash lookups are O(1) on average. In the worst case, when every key collides, one bucket holds everything and a lookup becomes O(n). The code below uses the same lookup as the demo: it asks “have I seen target − x?” for each number.',
    recognize: [
      '“Have I seen this before?” or “find a duplicate”.',
      'Counting how often things appear.',
      'Grouping items by a shared key, such as anagrams.',
      'Trading extra memory for speed.',
    ],
    misconceptions: [
      'O(1) is an average, not a promise.',
      'A hash map does not keep keys in sorted order.',
    ],
  },

  arrays: {
    model:
      'A sliding window is a frame moving along a strip of film. Each move, one new value slides in on the right and one old value slides out on the left.',
    mechanics: [
      'An array stores values side by side. Reading any position by its index is instant (O(1)); inserting in the middle is slow (O(n)) because everything after it shifts.',
      'The window covers a fixed number of neighboring positions.',
      'To move it, add the value entering on the right and subtract the value leaving on the left.',
      'Keep the best total seen so far.',
    ],
    why: 'Two neighboring windows share every value except the one that left and the one that entered. Recomputing the whole sum would redo work you already did; one addition and one subtraction gives the same answer.',
    complexity: [
      ['Re-add every window from scratch', 'O(n · k)', 'O(1)'],
      ['Sliding window', 'O(n)', 'O(1)'],
    ],
    complexityNote:
      'k is the window size. The sliding version does the same small update at every step.',
    aside: {
      title: 'The other half: two pointers',
      body: [
        'Two pointers solves a related problem: find two values in a sorted array that add up to a target.',
        'Start one pointer at each end. If the sum is too small, move the left pointer right (to a bigger value). If it is too big, move the right pointer left.',
        'Each move is safe because the value you skip cannot be part of any answer: it is already too small (or too big) when paired with the best remaining partner. That makes it O(n) instead of checking every pair in O(n²). The code is in “Build it yourself” below.',
        'A window can also change size: grow it until a rule breaks, then shrink it from the left until the rule holds again.',
      ],
    },
    recognize: [
      '“Contiguous subarray or substring”: a stretch of neighbors.',
      '“Best, longest, or shortest stretch that…”.',
      '“Find a pair in a sorted array”: two pointers.',
      'The problem asks for O(1) extra space.',
    ],
    misconceptions: [
      'A sliding window only works on neighboring (contiguous) values, not on any group of values.',
      'Two pointers from both ends needs sorted data (or another reason a move can never skip an answer).',
    ],
  },

  heaps: {
    model:
      'A priority queue is a waiting line where the most important item always goes first. A heap is the usual way to build one: it keeps only the top item guaranteed in place, which is much cheaper than keeping everything sorted.',
    mechanics: [
      'A heap is a binary tree filled level by level, stored in an array: the children of position i sit at 2i + 1 and 2i + 2.',
      'In a min heap, every parent is smaller than or equal to its children, so the smallest item is always at the top.',
      'Adding an item: put it at the end, then swap it upward while it is smaller than its parent.',
      'Removing the top: move the last item to the top, then swap it downward with its smaller child.',
    ],
    why: 'To keep the K largest scores, use a min heap of size K. Its top is the weakest of the current top K, like a bouncer: a new score gets in only if it beats the bouncer, who is then removed. The heap never holds more than K items, and checking the bouncer takes O(1).',
    complexity: [
      ['Sort every score, take the top K', 'O(n log n)', 'O(n)'],
      ['Size-K min heap', 'O(n log k)', 'O(k)'],
    ],
    complexityNote:
      'A heap filled level by level is only about log n levels tall, so an item moves through at most log n swaps when added or removed.',
    recognize: [
      '“Top K”, “Kth largest”, or “Kth smallest”.',
      '“Repeatedly take the smallest (or largest) remaining item.”',
      'Merging several sorted lists.',
      'Scheduling by priority, and shortest-path algorithms.',
    ],
    misconceptions: [
      'A heap is not a sorted list: only the top is guaranteed.',
      'Finding an arbitrary item in a heap takes O(n).',
      'Keeping the largest K uses a min heap, not a max heap.',
    ],
  },

  'topological-sort': {
    model:
      'Think of a course map with arrows from each prerequisite to the course that needs it. A valid plan takes every course only after all its arrows have been satisfied.',
    mechanics: [
      'A directed graph has one-way arrows. Here, an arrow means “must come before”.',
      'A course’s in-degree is its number of unmet prerequisites.',
      'Courses with in-degree 0 are ready to take.',
      'Taking a course removes its arrows, which lowers the in-degree of the courses that needed it.',
    ],
    why: 'A course only becomes ready after every course pointing to it has been taken, so in the final order every arrow points forward. If some courses never become ready, they are stuck in a loop (a cycle): A needs B and B needs A, so no valid order exists.',
    complexity: [["Kahn's algorithm", 'O(V + E)', 'O(V)']],
    complexityNote:
      'V is the number of courses and E the number of prerequisite arrows. Each course is taken once and each arrow is removed once.',
    recognize: [
      'Prerequisites, build steps, or tasks that depend on other tasks.',
      '“Is this schedule possible?”: check whether every item gets ordered.',
      'Any rule of the form “X must come before Y”.',
    ],
    misconceptions: [
      'There is often more than one valid order. Here, Calculus could come before Intro CS.',
      'A topological order only exists when there are no cycles. A graph with no cycles is called a DAG.',
    ],
  },

  'shortest-path': {
    model:
      'Explore outward from the start like spilled water, always advancing from whichever place is currently cheapest to reach.',
    mechanics: [
      'In a weighted graph, each connection has a cost, such as minutes of travel.',
      'Every place has a best known total cost, starting at 0 for the start and unknown (∞) everywhere else.',
      'Relaxing a connection asks: “Is going through here cheaper than what I knew?” If so, update the cost and remember where you came from.',
      'A settled place has its final cost and is never updated again.',
    ],
    why: 'Fewest connections is not the same as cheapest. In this map, A → B costs 4 directly, but A → C → B costs 2 + 1 = 3. Dijkstra always settles the cheapest unsettled place next. Any other route to it would pass through a place that already costs at least as much, and costs are never negative, so no later route can beat it.',
    complexity: [
      ['Dijkstra, scanning for the cheapest place (shown)', 'O(V²)', 'O(V)'],
      ['Dijkstra with a priority queue (heap)', 'O((V + E) log V)', 'O(V)'],
    ],
    complexityNote:
      'The code below uses the simple scan. On large maps with few roads per place, a heap finds the cheapest place faster.',
    recognize: [
      '“Minimum cost, time, or distance” when connections have different costs.',
      'All costs are zero or more: Dijkstra. All costs are equal: plain BFS is enough.',
      'To print the route, store each place’s predecessor and walk backward from the destination.',
    ],
    misconceptions: [
      'Dijkstra can give wrong answers when a cost is negative. That case needs a different algorithm (Bellman-Ford).',
      'BFS only finds the cheapest route when every connection costs the same.',
    ],
  },

  'union-find': {
    model:
      'Every group of connected towns has one leader. To check whether two towns are connected, ask each for its leader and compare.',
    mechanics: [
      'Each town stores a parent, the town it points to. A leader points to itself.',
      'Find follows parents up to the leader.',
      'Union connects two groups by making one leader point to the other.',
      'Path compression: after a find, point every town you passed straight at the leader, so the next find is shorter.',
      'Union by rank: attach the shorter tree under the taller one, so trees stay flat.',
    ],
    why: 'Two towns are connected exactly when they share a leader, because every union merges two whole groups under one leader. Without the two shortcuts, chains could grow long and each find would take O(n). With both, each operation takes nearly constant time on average.',
    complexity: [
      ['Search the whole map after each new road', 'O(V + E) per question', 'O(V)'],
      ['Union-Find with both shortcuts', 'Nearly O(1) per operation (amortized)', 'O(V)'],
    ],
    complexityNote:
      'Nearly constant means the cost grows so slowly that it never exceeds a small number for any real input.',
    recognize: [
      'Connections arrive one at a time and you keep asking “are these connected?”.',
      'Counting how many separate groups exist.',
      'Spotting the connection that closes a loop in an undirected graph.',
      'Building a minimum spanning tree (Kruskal’s algorithm).',
    ],
    misconceptions: [
      'Union-Find cannot split a group back apart.',
      'It tells you whether two items are connected, not the route between them.',
    ],
  },

  'traveling-salesperson': {
    model:
      'Picture writing down every possible order of stops and measuring each one. That works for 5 stops, but the list grows explosively as stops are added.',
    mechanics: [
      'A tour starts at the depot, visits every stop exactly once, and returns.',
      'With n stops there are (n − 1)! possible orders. Ten stops already means 362,880 orders.',
      'The nearest-neighbor method always drives to the closest stop not yet visited. It is a greedy method: fast, but with no guarantee.',
      'The exact method checks every possibility (or uses dynamic programming over sets of visited stops) and is guaranteed to find the best.',
    ],
    why: 'Nearest-neighbor makes good local choices, but an early short hop can force a long trip later. On this map the quick tour costs 24 and the best costs 19. No known method finds the best tour quickly for every map; computer scientists call such problems NP-hard.',
    complexity: [
      ['Check every order', 'O(n!)', 'O(n)'],
      ['Dynamic programming over subsets (Held-Karp)', 'O(n² · 2ⁿ)', 'O(n · 2ⁿ)'],
      ['Nearest neighbor', 'O(n²)', 'O(n)'],
    ],
    complexityNote:
      'Distances in the demo are rounded, so the totals are approximate. The demo counts each loop in both directions, so its 24 orders are 12 distinct loops.',
    recognize: [
      'In interviews, “visit every node” with up to about 15 nodes usually means dynamic programming over a bitmask of visited nodes.',
      'Otherwise TSP is a discussion topic: know the difference between a fast “good enough” answer and a slow guaranteed one.',
    ],
    misconceptions: [
      'Always taking the nearest stop does not give the shortest tour. This is the classic example of greedy failing.',
    ],
  },

  'linked-lists': {
    model:
      'A linked list is a scavenger hunt: each clue tells you where the next one is. You can only move forward, one clue at a time.',
    mechanics: [
      'Each node holds a value and a next pointer to the node after it.',
      'The last node points to null, meaning “nothing here”.',
      'You only keep the first node, the head.',
      'Reversing uses three pointers: previous (already reversed), current (being turned), and next (saved so the rest is not lost).',
    ],
    why: 'At each step, save current.next, point current back to previous, then move both previous and current forward. Everything behind current is already reversed and everything ahead is untouched, so when current reaches null, previous is the new head.',
    complexity: [
      ['Copy values into an array, rebuild', 'O(n)', 'O(n)'],
      ['Reverse links in place', 'O(n)', 'O(1)'],
    ],
    complexityNote:
      'Compared with an array: reaching the kth item takes k steps (no index), but inserting or removing after a node you already hold is O(1).',
    aside: {
      title: 'Fast and slow pointers',
      body: [
        'Move one pointer two steps at a time and another one step at a time.',
        'If the list loops back on itself, the fast pointer eventually laps the slow one and they meet. If there is no loop, the fast pointer reaches null.',
        'When the fast pointer reaches the end of a list without a loop, the slow one is in the middle.',
      ],
    },
    recognize: [
      '“Reverse”, “find the middle”, “detect a cycle”, “merge sorted lists”.',
      'Problems that want O(1) extra space and let you rewire pointers.',
    ],
    misconceptions: [
      'Insertion is O(1) only when you already hold the node before the spot. Finding that spot takes O(n).',
      'Forgetting to save next before rewiring loses the rest of the list.',
    ],
  },

  trees: {
    model:
      'Ask each branch a question and trust its answer. To find the tree’s depth, ask the left and right branches for their depths, take the bigger one, and add one for yourself.',
    mechanics: [
      'The root is the top item. Items below are its children; an item with no children is a leaf.',
      'Every item plus everything below it is a smaller tree, called a subtree.',
      'Recursion means a function calls itself on a smaller piece of the problem, here a subtree.',
      'The base case stops the recursion: an empty tree has depth 0.',
      'This lesson counts depth in items (nodes), the same way LeetCode does.',
    ],
    why: 'The longest path from the top must go down into the left subtree or the right subtree, so it is one item (the root) plus the longer of those two paths. Each subtree’s depth is found the same way, and the base case guarantees the recursion stops.',
    complexity: [['Recursive depth-first search', 'O(n)', 'O(h)']],
    complexityNote:
      'h is the tree’s height. Each call waiting for its children takes memory on the call stack: about log n for a balanced tree, up to n for a tree that leans to one side.',
    recognize: [
      'Folders, menus, org charts, nested comments: anything shaped like a hierarchy.',
      '“For each node, combine the answers from its children”: recursion.',
      '“Level by level”: breadth-first search with a queue.',
    ],
    misconceptions: [
      'Not every binary tree is a binary search tree; that needs smaller values on the left and larger on the right.',
      'Recursion is not free: it uses stack space proportional to the height.',
    ],
  },

  'dynamic-programming': {
    model:
      'Solve a big problem by solving its smaller versions first, writing each answer down, and building up. You never work out the same answer twice.',
    mechanics: [
      'A naive recursive solution repeats work: counting ways to step 5 asks about step 3 twice and step 2 three times.',
      'The state is what each saved answer means. Here, ways[i] is the number of ways to reach step i.',
      'The base cases are answers you know without calculating: ways[0] = 1 (standing at the start is one way) and ways[1] = 1.',
      'The recurrence is the rule for building a new answer from earlier ones.',
    ],
    why: 'Your last move onto step i was either one step from i − 1 or two steps from i − 2. Those two groups never overlap and together cover every way, so ways[i] = ways[i − 1] + ways[i − 2]. The code only keeps the last two answers, because nothing older is ever read again.',
    complexity: [
      ['Plain recursion', 'O(2ⁿ) roughly', 'O(n)'],
      ['Dynamic programming table', 'O(n)', 'O(n)'],
      ['Keep only the last two values', 'O(n)', 'O(1)'],
    ],
    complexityNote:
      'Two styles reach the same answers: top-down (recursion that saves results, called memoization) and bottom-up (filling a table from the base cases, as shown).',
    recognize: [
      '“How many ways…”, “minimum cost…”, “maximum value…”, “is it possible…”.',
      'Each answer depends on answers to smaller versions of the same question.',
      'A plain recursive solution would recompute the same inputs again and again.',
    ],
    misconceptions: [
      'Dynamic programming is not just recursion with a cache. The real work is choosing the state and the recurrence.',
      'It is not only for finding the best answer: counting problems like this one are DP too.',
    ],
  },

  'grid-dp': {
    model:
      'Fill the grid with answers. Each square stores how many routes reach it, worked out from squares already filled in. This is dynamic programming (see that lesson) laid out on a grid.',
    mechanics: [
      'The state: dp[r][c] is the number of routes from the start to row r, column c.',
      'Base cases: the start square has 1 route. Every square in the top row has exactly 1 route (only moves to the right), and so does every square in the left column (only moves down).',
      'Fill row by row, left to right, so the squares above and to the left are always ready.',
    ],
    why: 'The last move into any square came either from the square above or from the square to the left; no other move is allowed. Those two groups of routes never overlap and together include every route, so dp[r][c] = dp[r − 1][c] + dp[r][c − 1].',
    complexity: [
      ['List every route', 'Grows exponentially', 'O(rows + cols)'],
      ['Full table', 'O(rows · cols)', 'O(rows · cols)'],
      ['One row, reused (shown in code)', 'O(rows · cols)', 'O(cols)'],
    ],
    complexityNote:
      'The code keeps a single row. Before an update, ways[col] still holds the value from the row above; after the update, it holds this row’s value. Going left to right means ways[col − 1] is already this row’s value. So ways[col] += ways[col − 1] is exactly “above + left”.',
    recognize: [
      'A grid with restricted moves (only right and down, for example).',
      '“How many paths”, “minimum path cost”, or “maximum value collected”: the same pattern with + replaced by min or max.',
      'Each cell can be computed from neighbors already solved.',
    ],
    misconceptions: [
      'You do not need the whole table when each row only reads the row above it.',
      'Not every two-dimensional DP is a grid walk. Longest Common Subsequence uses a table, but its rows and columns are positions in two strings.',
    ],
  },

  backtracking: {
    model:
      'Picture a decision tree. At each number you branch two ways: keep it or skip it. Every path from the top to the bottom is one subset; 3 numbers give 2 × 2 × 2 = 8 subsets.',
    mechanics: [
      'Choose: add the item to the current group.',
      'Explore: decide about the next item.',
      'Undo: remove the item, then explore the branch without it.',
      'Record: at the bottom of a branch, save a copy of the current group.',
    ],
    why: 'Every item gets both a keep branch and a skip branch, so every possible combination is reached exactly once. Undo matters because the same current group is shared by all branches. Saving a copy matters too: otherwise every saved subset would point to the same group, which ends up empty.',
    complexity: [['Generate all subsets', 'O(n · 2ⁿ)', 'O(n) besides the output']],
    complexityNote:
      'There are 2ⁿ subsets and copying each takes up to n steps. When the answer itself is that large, no method can be faster.',
    recognize: [
      '“List all combinations, permutations, or arrangements.”',
      'Puzzles with rules, like placing queens or filling a Sudoku.',
      'Small inputs (around 20 or fewer), a sign an exponential search is expected.',
      'Pruning: stop a branch as soon as it breaks a rule, so you skip everything below it.',
    ],
    misconceptions: [
      'Backtracking is not blind brute force: pruning can skip most branches, though the worst case stays exponential.',
      'Forgetting to undo, or forgetting to copy when saving, are the two classic bugs.',
    ],
  },

  greedy: {
    model:
      'A greedy algorithm commits to the choice that looks best right now and never goes back. It is fast, but only correct when you can explain why the local choice can never hurt the final answer.',
    mechanics: [
      'Walk through the prices once.',
      'Remember the lowest price seen so far: the best day to have bought.',
      'For each day, check the profit from selling today, and keep the best.',
    ],
    why: 'For any selling day, the best buying day is the cheapest day before it. Tracking the lowest earlier price answers that for every day at once, so you never need to compare every pair of days.',
    complexity: [
      ['Check every buy and sell pair', 'O(n²)', 'O(1)'],
      ['One pass with the lowest price so far', 'O(n)', 'O(1)'],
    ],
    aside: {
      title: 'When greedy fails',
      body: [
        'Make 6 cents from coins worth 1, 3, and 4. Greedy grabs the biggest coin first: 4 + 1 + 1, three coins. But 3 + 3 uses only two.',
        'Taking the biggest coin looked best but blocked a better answer. That problem needs dynamic programming. The Traveling Salesperson lesson shows another greedy method falling short.',
      ],
    },
    recognize: [
      'One pass where you keep a running best (lowest price, farthest reach).',
      'Scheduling and interval problems, where sorting reveals a safe choice.',
      'Before using greedy, try to break it with a small counterexample.',
    ],
    misconceptions: [
      'Greedy is not a guess: a correct greedy algorithm comes with a reason it cannot go wrong.',
    ],
  },

  intervals: {
    model:
      'Lay each reservation on a timeline as a bar. Sorted by start time, overlapping bars sit next to each other, so one sweep from left to right can join them.',
    mechanics: [
      'An interval is a pair [start, end].',
      'The next interval overlaps the current block when its start is less than or equal to the block’s end. This lesson treats touching intervals, like 1–3 and 3–5, as overlapping.',
      'If it overlaps, stretch the block’s end to the later of the two ends. Otherwise, start a new block.',
    ],
    why: 'After sorting by start time, any interval that overlaps the current block must come right after it. A later one starts even later, so once one interval misses the block, every interval after it misses too. That is why one pass is enough.',
    complexity: [
      ['Compare every pair, repeat until stable', 'O(n²) or worse', 'O(n)'],
      ['Sort by start, then one pass', 'O(n log n)', 'O(n)'],
    ],
    complexityNote: 'The sort dominates: the merging pass itself is only O(n).',
    recognize: [
      'Meetings, reservations, time blocks, or ranges of numbers.',
      '“Merge”, “insert”, “count overlaps”, or “how many rooms are needed”.',
      'Merging sorts by start. Keeping the most non-overlapping intervals sorts by end.',
    ],
    misconceptions: [
      'You cannot merge in one pass without sorting first, unless the input is already sorted.',
    ],
  },

  'bit-manipulation': {
    model:
      'Computers store numbers in binary, using only the digits 0 and 1. XOR compares two numbers bit by bit, and a number XORed with itself disappears. So in a list of pairs, every pair cancels and only the loner is left.',
    mechanics: [
      'A bit is one binary digit. Each position is worth a power of two: 8, 4, 2, 1.',
      'XOR looks at one position at a time: different bits give 1, matching bits give 0.',
      'Three rules follow: a ⊕ a = 0, a ⊕ 0 = a, and the order does not matter.',
    ],
    tables: [
      {
        caption: 'Binary numbers',
        head: ['Binary', 'Decimal'],
        rows: [
          ['0001', '1'],
          ['0010', '2'],
          ['0011', '3'],
          ['0100', '4'],
          ['0101', '5'],
        ],
      },
      {
        caption: 'XOR on single bits',
        head: ['A', 'B', 'A ⊕ B'],
        rows: [
          ['0', '0', '0'],
          ['0', '1', '1'],
          ['1', '0', '1'],
          ['1', '1', '0'],
        ],
      },
    ],
    why: 'Because order does not matter, you can rearrange 4 ⊕ 1 ⊕ 2 ⊕ 1 ⊕ 2 as 4 ⊕ (1 ⊕ 1) ⊕ (2 ⊕ 2) = 4 ⊕ 0 ⊕ 0 = 4. Every pair becomes 0 and 0 changes nothing, so the number without a pair is all that remains. Watch the binary in each step below.',
    complexity: [
      ['Compare every pair of numbers', 'O(n²)', 'O(1)'],
      ['Count with a hash map', 'O(n)', 'O(n)'],
      ['XOR everything', 'O(n)', 'O(1)'],
    ],
    complexityNote:
      'XOR removes the pairs without ever storing them, which is why it needs no extra memory.',
    recognize: [
      '“Every element appears twice except one.”',
      'O(1) extra space is required and the problem has pairs or odd/even counts.',
      'Checking, setting, or flipping individual bits, or testing for powers of two.',
    ],
    misconceptions: [
      'XOR is not subtraction. It works on each bit separately, and its result does not depend on order.',
    ],
  },
};
