# Vizme — Pass 1: Content audit and educational completeness

**Status:** Audit complete / P0 and most of P1–P2 implemented (see checklist)
**Scope:** All 20 lessons. Lesson copy, step-by-step trace text, "Methods worth knowing", code samples, and practice links.
**Out of scope:** Animation, interaction, and layout quality. Those belong to Pass 2, which should start only after these content changes land.

Every lesson below was checked against the code in `vizme/src`. Technical claims were verified by reading the implementations, the trace generators, and the test suite (61 tests passing).

---

## How to read this audit

Each lesson is scored against the Vizme lesson framework:

| # | Section | Question it answers |
| --- | --- | --- |
| 1 | The problem | What are we trying to solve? |
| 2 | The mental model | What is the underlying idea or analogy? |
| 3 | The mechanics | What terms and moving parts do I need? |
| 4 | Interactive visualization | What happens, step by step? |
| 5 | Why it works | Why is the answer correct? |
| 6 | Complexity | What does it cost, compared with the alternatives? |
| 7 | Interview recognition | When should I reach for this? |
| 8 | Implementation | Can I read the code and connect it to the visual? |
| 9 | Practice | Can I do it myself? |
| — | Misconceptions (optional) | What do people commonly get wrong? |

Labels used below:

- **Strengths:** keep as-is.
- **Technical findings:** accuracy issues. 🔴 means wrong or misleading and must fix. 🟡 means incomplete or imprecise.
- **Educational gaps:** missing explanation, in priority order.
- **Completion criteria:** what a beginner should be able to explain after the lesson. A lesson is done when its content supports every item.

**Overteaching guardrail:** teach only the prerequisites needed for the target concept. Suggested budget per lesson: mental model ≤ 120 words, why it works ≤ 120 words, at most one comparison table, 3–5 recognition cues, and 1–3 misconceptions.

---

## Cross-cutting findings (apply to every lesson)

These issues repeat across lessons. Fixing them once in shared components does most of the work.

### C1. Sections 2, 5, 6 and 7 are missing almost everywhere 🔴
Today every lesson page has the same parts: problem + example, then a one-line rule, then the trace, then methods, code, and practice. None has a dedicated mental model, a "why it works", or an interview-recognition section.
- **Change:** add a shared `LessonGuide` block that renders the same sections on all five page types (`ConceptStudy`, `PatternStudy`, `StructureStudy`, and the hand-built Sorting/Search/Graph/Stack/Trie pages).
- **Data model:** extend each topic in `topicCatalog.js`, `patternLessons.js` and `structureLessons.js` with these fields:
  - `concept`: mental model and mechanics, short paragraphs plus optional small table
  - `whyItWorks`: string
  - `complexity`: `[{ approach, time, space, note }]`
  - `recognize`: string[]
  - `misconceptions`: string[]
  - `practice`: `[{ name, slug, difficulty, why }]`, moved out of `CodeWorkbook.jsx`

### C2. Complexity is missing or unexplained 🔴
- It's missing entirely on **Sorting** and all **six pattern lessons** (`PatternStudy.jsx` has no complexity line).
- Where it does appear, it states the answer without the reason, e.g. "O(V + E)".
- **Change:** use one comparison table per lesson (brute force vs. better vs. best) and give one sentence on *why*.

### C3. Big-O notation itself is never explained 🔴
Every complexity line assumes the reader knows what `O(n)` means.
- **Change:**
  - Add glossary entries for `O(n)`, `O(log n)`, `O(1)`, and the general idea of "time complexity".
  - `ExplainTerms` currently can't match `O(n)` because of the `\b` word boundaries. Either add a dedicated pattern for `O(...)`, or render complexity via a component that wraps it in a `Term`.

### C4. "From scratch" code is written but never shown 🟡
Eleven topics have a `bonus` implementation in `codeExamplesA/B/C.js` (lower bound, array stack, array trie, chained hash set, two pointers, heapify, DFS topo sort, path reconstruction, DFS components, Held-Karp TSP). `CodeWorkbook.jsx` only renders `main`, and shows `bonus` only for quick sort.
- **Decide:** either render them as a second tab ("Build it yourself"), or delete them. Several of them fill gaps flagged below (two pointers, path reconstruction, exact TSP).

### C5. Practice links have no difficulty and no reason, and several don't match the lesson 🔴
- Mismatches:
  - Arrays → Best Time to Buy and Sell Stock (that's the Greedy lesson's problem)
  - Grid DP → Longest Common Subsequence (2D DP, but not a grid walk)
  - Shortest paths → Cheapest Flights Within K Stops (not plain Dijkstra)
  - TSP → Shortest Path Visiting All Nodes (unweighted, revisits allowed)
- **Change:** give every problem a difficulty and a one-line "why this one", ordered easy → stretch.

### C6. Lesson titles promise more than the lesson teaches 🔴
- **Arrays & two pointers:** only the sliding window is taught. Two pointers is never shown, though its code exists but is hidden.
- **Stacks & queues:** only the monotonic stack is shown. A queue never appears.
- **Graph traversal:** the methods list "Grid traversal", and practice links Number of Islands (a grid problem), but the lesson never connects grids to graphs.
- **Fix:** either teach the missing part briefly or rename the lesson. Options are listed per lesson below.

### C7. Inaccurate or inconsistent UI copy 🔴
- `PatternStudy.jsx`: "Change the code below to test another input." The code is a read-only `<pre>`. **Remove or reword.**
- **Arrays:** the intro says "index starting at 0 for the first day" while the cards say DAY 1–7 and the trace says "Days 1–3". **Reconcile:** "Day 1 is stored at index 0."
- **Union-Find:** the intro talks about towns and roads, but the trace says "Each station begins…" and "All six stations…". **Pick one.**
- **Greedy:** the intro I wrote says a greedy method makes choices "without looking back". The algorithm *does* use the lowest earlier price. Reword to "commits to the best choice at each step and never revisits it."

### C8. Lesson categories are inconsistent 🟡
- `type` values today: "Algorithm", "Data structure", "Graph algorithm", "Algorithm pattern", "Advanced graph problem". Use three categories:
  - **Data structure** (a way to organize information): arrays, hash tables, linked lists, stacks & queues, heaps, tries, binary trees, union-find.
  - **Algorithm** (a method to process information): sorting, searching, graph traversal, shortest paths, topological sorting, traveling salesperson.
  - **Pattern** (a reusable approach to a family of problems): dynamic programming, grid DP, backtracking, greedy, intervals, bit manipulation.
- Add one sentence on the Explore page explaining the difference between the three.
- Union-Find is a data structure, even though it's taught alongside graph algorithms.

### C9. "Methods worth knowing" rows are dense jargon 🟡
Examples: "narrow a monotonic range", "mark the terminal node", "relax its outgoing edges", "stable inner sort". Each row should be readable on its own, with terms either defined inline or covered by a tooltip.

### C10. Glossary terms to add (used across lessons) 🟡
`binary`, `recursion`, `base case`, `recurrence`, `subproblem`, `invariant`, `directed graph`, `DAG`, `in-degree`, `weight`/`weighted`, `relax`/`relaxation`, `complete binary tree`, `amortized`, `stable sort`, `pointer`, `null`, `leaf`, `height`, `contiguous`, `load factor`.

### C11. Hand-built pages have hardcoded rule text 🟡
The rule (h2) and complexity copy on Sorting/Search/Graph/Stack/Trie are hardcoded in JSX and don't read from the catalog, so the `idea` field is invisible on those five lessons. Move them into data so every lesson is edited in one place.

---

## 01 — Sorting
**Audit status:** Reviewed / Pending implementation
**Overall:** Strong interactive core (manual sorting plus 8 animated algorithms). There's no complexity anywhere, and the page never explains *why* the methods differ.

**Strengths**
- The "sort it yourself first" interaction is an excellent hook. Keep it.
- 8 visualized algorithms with step text, and code for every visualized one.
- The trace narration is accurate and well paced.

**Technical findings**
- ✅ Merge sort (stable, `<=`), Lomuto quick sort, heap sort, counting sort and radix sort implementations are correct.
- 🔴 No complexity is shown for any algorithm. Add per-algorithm time/space/stable:
  - Bubble, selection and insertion: O(n²)
  - Merge: O(n log n), O(n) space, stable
  - Quick: O(n log n) average, O(n²) worst. The last-element pivot hits the worst case on already-sorted input.
  - Heap: O(n log n), O(1) space, not stable
  - Counting: O(n + k)
  - Radix: O(d·(n + k))
- 🟡 The methods list includes Bucket sort and TimSort, which aren't visualized or coded. Either label them "not shown" or trim them.
- 🟡 Counting and radix need non-negative bounded integers (the trace enforces ≤ 999). Say so on the page.

**Educational gaps**
1. **Mental model:** sorting = repeatedly fixing what's out of order. Group the methods into families:
   - compare-and-swap (bubble, selection, insertion)
   - divide-and-conquer (merge, quick)
   - structure-based (heap)
   - non-comparison (counting, radix)
2. **Why it works (per family):** each pass fixes at least one more value in its final place (simple sorts). Merging two sorted halves always yields a sorted whole.
3. **Complexity table**, plus one sentence on why O(n log n) is the floor for comparison sorts. Keep it to one sentence, not a proof.
4. **Stability:** define it with a two-key example (sort by price, keep name order) and say why it matters.
5. **Recognition:** sort first when order unlocks a simpler method (two pointers, merging intervals, binary search, greedy). In interviews you usually call the built-in sort. Know its cost: O(n log n).
6. **Misconceptions:**
   - "Quick sort is always fastest." Its worst case is O(n²).
   - "O(n²) sorts are useless." Insertion sort is fast on small or nearly sorted data, which is why TimSort uses it.

**Practice:** Sort an Array (Medium; O(n²) sorts time out, which is a good lesson), Merge Intervals (sorting as a first step), Sort Colors (Medium; partition / counting).

**Completion criteria:** a beginner can explain why bubble sort is O(n²), why merge sort is O(n log n), what "stable" means, and when to sort before solving something else.

---

## 02 — Searching
**Audit status:** Reviewed / Pending implementation
**Overall:** Correct and clear. It needs the halving intuition, the sorted precondition, and the binary search invariant.

**Strengths**
- Linear vs. binary toggle on the same data is the right comparison.
- The complexity note already contrasts O(log n) with O(n) and mentions the ordering requirement.
- The binary search code is correct and overflow-safe (`lo + (hi - lo) // 2`).

**Technical findings**
- ✅ Search code, lower bound (hidden bonus) and the trace are correct.
- 🟡 "Binary search on answer" is in the methods list but never explained. Either teach it in two sentences or drop it from the list.

**Educational gaps**
1. **Mental model:** guess the middle; the answer tells you which half can't contain the target.
2. **Why it's O(log n):** show halving: 1,000,000 → 500,000 → … → 1 in about 20 steps. A learner should be able to *derive* log n, not memorize it.
3. **Invariant:** "if the target exists, it's between `lo` and `hi`." This explains `mid + 1` / `mid - 1` and the `lo <= hi` loop condition, where most bugs live.
4. **Precondition:** sorted data, or more generally a yes/no condition that flips once (monotonic). Show one example of binary search on a condition (smallest speed that finishes in time).
5. **Recognition:**
   - sorted input
   - "find the first/last position where…"
   - "minimize the maximum" / "smallest value that works"
   - O(log n) required
6. **Misconceptions:**
   - Binary search does not work on unsorted arrays.
   - Off-by-one loops are the most common bug, not the halving itself.

**Practice:** Binary Search (Easy), Search Insert Position (Easy; lower bound), Koko Eating Bananas (Medium; binary search on answer), and Search in Rotated Sorted Array as a stretch.

**Completion criteria:** a beginner can explain why each step halves the work, why the data must be sorted, and what `lo`/`hi` mean at every step.

---

## 03 — Graph traversal
**Audit status:** Reviewed / Pending implementation
**Overall:** Good BFS/DFS comparison. It assumes the learner already knows what a graph is and why "visited" matters.

**Strengths**
- The BFS/DFS toggle on the same graph, with the frontier shown as a queue or stack, is exactly the right visual.
- O(V + E) is stated.

**Technical findings**
- ✅ The BFS shortest-path code (parent map + reconstruction) is correct.
- 🟡 The hidden iterative DFS marks nodes on pop and pushes neighbors in order. Its visit order differs from recursive DFS and from the trace order. If it's ever shown, add a note about this.
- 🟡 "BFS finds the shortest path" is true only for unweighted graphs. Say so here, and link to Shortest paths.

**Educational gaps**
1. **Prerequisite:** what a graph is (nodes + edges; directed vs. undirected), with one sentence on adjacency lists ("each station keeps a list of its neighbors").
2. **Mental model:** BFS = ripples spreading out one layer at a time; DFS = exploring a maze by following one corridor to the end before backing up.
3. **Why `visited`:** without it, a cycle (A→B→A) loops forever. This is the core idea and it's currently unexplained.
4. **Why O(V + E):** each node enters the frontier once and each edge is examined once (twice if undirected).
5. **Grids are graphs:** each cell is a node and its up/down/left/right neighbors are edges. This bridges to Number of Islands.
6. **Recognition:**
   - "reachable / connected / number of regions" → either
   - "fewest steps / moves" → BFS
   - "all paths / explore fully" → DFS
7. **Misconceptions:**
   - BFS does not find cheapest paths when edges have costs.
   - DFS does not find the shortest path.

**Practice:** Flood Fill (Easy; grid as graph), Number of Islands (Medium), Clone Graph (Medium).

**Completion criteria:** a beginner can explain what the queue/stack holds, why `visited` prevents infinite loops, and when to choose BFS over DFS.

---

## 04 — Stacks & queues
**Audit status:** Reviewed / Pending implementation
**Overall:** The monotonic stack demo is strong, but the lesson jumps straight to it without teaching stacks and queues first, and queues are never shown.

**Strengths**
- Daily Temperatures is a well-chosen problem with a clean trace.
- "Every day is pushed and popped at most once: O(n)" is the right amortized argument.

**Technical findings**
- ✅ Monotonic stack code is correct (strict `>`; days with no warmer day stay 0).
- 🔴 Title/scope mismatch: there's no queue content beyond one sentence (see C6). Options:
  - **(a)** Add a 2-step mini demo of push/pop vs. enqueue/dequeue before the main trace.
  - **(b)** Rename the lesson to "Stacks & monotonic stacks" and move queues to Graph traversal (BFS already uses one).

**Educational gaps**
1. **Mechanics first:**
   - LIFO vs. FIFO, with the plates vs. checkout-line analogy
   - push, pop, peek
   - all O(1)
2. **Mental model for monotonic stack:** "the stack holds days still waiting for an answer, coldest at the top." A warmer day answers everyone colder than it.
3. **Why it works:** a day is popped exactly when its first warmer day arrives. Anything still waiting is warmer than everything above it, so it can't be answered yet.
4. **Why it's O(n) and not O(n²):** nested loops can still be linear when each item is removed only once. This is a key interview insight. Call it out.
5. **Complexity table:** brute force (check every later day) O(n²) vs. monotonic stack O(n) time, O(n) space.
6. **Recognition:**
   - "next/previous greater or smaller element"
   - matching brackets
   - undo / backtracking state
   - evaluating expressions
7. **Misconception:** a while loop inside a for loop is not automatically O(n²).

**Practice:** Valid Parentheses (Easy; basic stack; currently linked with no explanation), Daily Temperatures (Medium), Largest Rectangle in Histogram (stretch).

**Completion criteria:** a beginner can explain LIFO vs. FIFO, what the stack holds in Daily Temperatures, and why the algorithm is O(n).

---

## 05 — Tries
**Audit status:** Reviewed / Pending implementation
**Overall:** A clear visual of shared prefixes. It's missing the "end of word" concept and the comparison with a hash set.

**Strengths**
- Typing a prefix and watching the path is intuitive.
- O(m) prefix lookup is stated, independent of word count.

**Technical findings**
- 🔴 The page and methods describe "exact search", but the shown code (`Trie.starts_with`) has no exact `search` method. Add `search(word)` that checks `terminal`.
- ✅ Insert / prefix code is correct. The array-backed bonus assumes lowercase a–z (commented).

**Educational gaps**
1. **Why not a hash set?** A set answers "is *tea* a word?" in O(1) on average, but "which words start with *te*?" means scanning every word. The trie exists for prefix questions.
2. **Mechanics:** each node = a letter position; children = possible next letters; **end-of-word marker** (why "te" isn't a word but "tea" is).
3. **Why it works:** words that share a prefix share a path, so following the prefix reaches exactly those words and no others.
4. **Complexity:** insert/search O(m) for word length m; listing matches O(m + size of output). Space can be large; that's the tradeoff.
5. **Recognition:**
   - autocomplete
   - "starts with" queries
   - word games on grids
   - many lookups against one dictionary
6. **Misconception:** trie lookup is not O(1); it depends on word length, not dictionary size.

**Practice:** Implement Trie (Medium), Design Add and Search Words Data Structure (Medium; wildcard), Word Search II (Hard; stretch).

**Completion criteria:** a beginner can explain why a trie beats a list or set for prefix queries, what the end-of-word marker is for, and why lookup is O(m).

---

## 06 — Hash tables
**Audit status:** Reviewed / Pending implementation
**Overall:** A good collision visual. It needs the "turn a key into a position" mental model, the reason for O(1), and the gap between the visual and the code.

**Strengths**
- The trace deliberately shows a collision (Ada and Maya share a slot) and how the key resolves it. Excellent.
- "Average lookup is O(1); collisions can make a bucket longer" is honest.

**Technical findings**
- ✅ Two Sum code is correct (it checks before inserting, so it never pairs an element with itself).
- 🟡 The demo hash (sum of character codes mod 5) is a toy. Say so: real hash functions spread keys much more evenly.
- 🟡 The worst case isn't stated: O(n) when everything collides.

**Educational gaps**
1. **Mental model:** a coat check. You hand over a name, it's turned into a hook number, and you go straight to that hook.
2. **Mechanics:**
   - key vs. value
   - hash function
   - bucket
   - collision handling (chaining shown; open addressing mentioned in one line)
   - resizing when the table gets full (load factor)
3. **Why O(1) on average:** the hash jumps straight to a bucket, and good hashing plus resizing keeps buckets short.
4. **Bridge the visual and the code:** the visual is a contact lookup; the code is Two Sum. Add one sentence: "Two Sum uses the same lookup: store each number you've seen so you can ask 'have I seen `target - x`?' in O(1)."
5. **Complexity table** for Two Sum:
   - nested loops: O(n²) time, O(1) space
   - sort + two pointers: O(n log n)
   - hash map: O(n) time, O(n) space
6. **Recognition:**
   - "have I seen this before?"
   - counting frequencies
   - grouping by a key
   - trading memory for speed
7. **Misconceptions:**
   - O(1) is an average, not a guarantee.
   - Hash maps don't keep keys sorted.

**Practice:** Contains Duplicate (Easy), Two Sum (Easy), Valid Anagram (Easy; frequency map), Group Anagrams (Medium; stretch).

**Completion criteria:** a beginner can explain what a hash function does, what happens on a collision, and why lookup is O(1) on average but not always.

---

## 07 — Arrays & two pointers
**Audit status:** Reviewed / Pending implementation
**Overall:** The sliding window demo is correct, but the lesson's title promises two pointers, which it never teaches. The practice links don't match the technique taught.

**Strengths**
- The window-size selector (2/3/4 days) is a great control.
- "Add the entering value, drop the leaving value" is exactly the right idea, and the O(n) note is correct.
- The fixed-window code is correct and validates width.

**Technical findings**
- 🔴 Index vs. day numbering: the intro says index 0 = first day, while the cards say DAY 1. State it explicitly: "Day 1 is stored at index 0."
- 🔴 Two pointers appears only in the title, the methods list and hidden bonus code (`pair_sum`, which is correct).
- 🔴 Practice mismatch:
  - Best Time to Buy and Sell Stock is the Greedy lesson's problem.
  - Longest Substring Without Repeating Characters needs a *variable* window plus a hash set, which isn't taught.

**Educational gaps**
1. **Prerequisite (array basics):**
   - values stored side by side
   - O(1) access by index
   - O(n) to insert in the middle (everything shifts)
   - index starts at 0
2. **Mental model (sliding window):** a frame sliding along a strip of film. Each move, one value enters and one leaves.
3. **Why it works:** neighboring windows share all but two values, so recomputing the whole sum wastes work.
4. **Complexity table:**
   - recompute each window: O(n·k)
   - sliding window: O(n) time, O(1) space
5. **Two pointers (short section, or a split lesson):** on a sorted array, if the pair sum is too small, move left up; if too big, move right down. Each move safely rules out one value. Show the existing `pair_sum` code.
6. **Fixed vs. variable windows:** one sentence. A variable window grows until invalid, then shrinks.
7. **Recognition:**
   - "contiguous subarray/substring"
   - "best/longest/shortest stretch"
   - "pair in a sorted array"
   - O(1) extra space required
8. **Misconceptions:**
   - Sliding window only applies to contiguous ranges.
   - Opposite-end two pointers needs sorted (or monotonic) data.

**Practice:** Maximum Average Subarray I (Easy; exact fixed window), Two Sum II (Medium; two pointers), Longest Substring Without Repeating Characters (Medium; variable window, stretch).

**Curriculum note:** consider splitting into **Arrays & sliding window** and **Two pointers**, and freeing a slot from TSP (see Curriculum).

**Completion criteria:** a beginner can explain index-based access, why the window update is O(1), and when two pointers can safely move.

---

## 08 — Heaps & priority queues
**Audit status:** Reviewed / Pending implementation
**Overall:** A correct top-K demo. It never explains what a heap is, or why a *min* heap is used to keep the *largest* scores, which is the most confusing part.

**Strengths**
- The "KEEP TOP 2/3/4" control and "smallest kept" metric are good.
- The trace narration ("beats the smallest kept score… replace the root") is clear.

**Technical findings**
- ✅ Top-K and heapify (bonus) code are correct.
- 🟡 The complexity note gives O(log K) per score but not the total. Add O(n log k) time, O(k) space, vs. sorting at O(n log n).

**Educational gaps**
1. **Priority queue vs. heap:** the priority queue is *what* you want (always get the most important item); the heap is *how* it's built.
2. **Mechanics:**
   - complete binary tree stored in an array (children of `i` are at `2i+1` and `2i+2`)
   - heap property: each parent ≤ its children in a min heap
   - only the top is guaranteed to be the minimum
3. **Why O(log n) insert/remove:** the new item bubbles up (or down) one level per step, and a complete tree has about log n levels.
4. **Why a min heap for the largest K:** the root is the weakest of the current top K, the "bouncer". Any new score must beat it to get in. This is the key insight and it's currently implicit.
5. **Recognition:**
   - "top K" / "Kth largest"
   - "merge K sorted lists"
   - "repeatedly take the smallest/largest"
   - scheduling by priority
   - Dijkstra
6. **Misconceptions:**
   - A heap is not a sorted array.
   - Finding an arbitrary item in a heap is O(n).

**Practice:** Kth Largest Element in a Stream (Easy; exactly this demo), Kth Largest Element in an Array (Medium), Top K Frequent Elements (Medium; hash map + heap; say so).

**Completion criteria:** a beginner can explain the heap property, why insert is O(log n), and why a size-K min heap keeps the K largest.

---

## 09 — Topological sorting
**Audit status:** Reviewed / Pending implementation
**Overall:** Now framed with courses, which is much clearer. It needs definitions for DAG and in-degree, the cycle explanation, and the fact that many orders can be valid.

**Strengths**
- The course-prerequisite example matches the graph (Intro CS + Calculus → Algorithms → AI/Systems → Capstone).
- The trace counts "unmet prerequisites", which is in-degree in plain words. Good.
- O(V + E) is stated. Kahn's and DFS code are both correct and both return `[]` on a cycle.

**Technical findings**
- ✅ Correct.
- 🟡 The trace always shows one order. Note that other valid orders exist (Calculus before Intro CS is equally valid).

**Educational gaps**
1. **Prerequisite:** directed graph = arrows have a direction ("must come before"); DAG = no loops.
2. **Mechanics:** in-degree = number of unmet prerequisites; the "ready" list = courses with in-degree 0.
3. **Why it works:** a course is only marked ready after all its prerequisites are taken, so every arrow points forward in the final order.
4. **Cycles:** if A needs B and B needs A, neither ever becomes ready. When the order is shorter than the course list, there's a cycle. This is exactly the test in Course Schedule.
5. **Recognition:**
   - prerequisites
   - build order
   - task dependencies
   - "is this schedule possible?"
   - ordering with before/after rules
6. **Misconceptions:**
   - A topological order is not unique.
   - It only exists when there are no cycles.

**Practice:** Course Schedule (Medium; cycle detection), Course Schedule II (Medium; produce the order).

**Completion criteria:** a beginner can explain in-degree, why the ready list is safe, and how a cycle is detected.

---

## 10 — Shortest paths
**Audit status:** Reviewed / Pending implementation
**Overall:** A correct Dijkstra trace. It needs the "why BFS isn't enough" motivation, and the graph on screen already contains the perfect counterexample.

**Strengths**
- Costs on the edges and best-known totals on the nodes make the state visible.
- The complexity note honestly says the demo scans nodes linearly and that edge costs must be non-negative.
- The final path A → C → B → D → E → F, cost 13, is verified by test.

**Technical findings**
- ✅ Dijkstra (O(V²) array version) is correct.
- 🟡 The methods list says "using a min priority queue", but the code doesn't use one. Either add the heap version (O((V + E) log V)) as the main code or label the shown version as the simple O(V²) form.
- 🔴 Practice mismatch: Cheapest Flights Within K Stops limits the number of stops, so plain Dijkstra is not the standard answer (Bellman-Ford/BFS variant). Annotate it or swap it out.

**Educational gaps**
1. **Prerequisite:** weighted graph = each edge has a cost.
2. **Why BFS isn't enough:** in this graph, A → B costs 4 directly, but A → C → B costs 2 + 1 = 3. Fewest edges ≠ cheapest. Highlight this in the trace.
3. **Mechanics:** best-known cost per node; *relax* = "is going through this node cheaper than what I knew?"; settled = final.
4. **Why it works:** the cheapest unsettled node can't be improved later, because every other route to it is already at least as expensive and costs are never negative.
5. **Path reconstruction:** store the predecessor on every improvement and walk it backward (hidden bonus code exists).
6. **Recognition:**
   - "minimum cost/time/distance" with weighted edges
   - non-negative weights → Dijkstra
   - unweighted → BFS
7. **Misconceptions:**
   - Dijkstra fails with negative edges (mention Bellman-Ford by name only).
   - BFS isn't for weighted graphs.

**Practice:** Network Delay Time (Medium; textbook Dijkstra), Path With Minimum Effort (Medium; variant), Cheapest Flights Within K Stops (stretch; note the stop limit).

**Completion criteria:** a beginner can explain why BFS fails on weighted graphs, what relaxing an edge means, and why non-negative costs are required.

---

## 11 — Union-Find
**Audit status:** Reviewed / Pending implementation
**Overall:** A good grouping visual, but the story is inconsistent and the two optimizations are named without being explained.

**Strengths**
- Colors per group and a group-count metric show merging well.
- The DSU code (path compression + union by rank) is correct, and so is the trace's `find`.

**Technical findings**
- 🔴 The intro says towns/roads; the trace says stations (C7). Pick one.
- 🟡 Complexity is phrased as "two shortcuts keep lookups fast". State "nearly O(1) per operation, amortized" in plain words.

**Educational gaps**
1. **Mental model:** each group has a leader. To check whether two items are connected, ask each for its leader and compare.
2. **Mechanics:**
   - parent pointers (everyone points toward the leader)
   - find = follow pointers to the top
   - union = make one leader point to the other
3. **Why the optimizations matter:**
   - Without them, chains can get long (O(n) find).
   - Path compression flattens the chain after each find.
   - Union by rank attaches the shorter tree under the taller one.
4. **Comparison:** rerunning BFS/DFS after every new edge costs O(V + E) each time vs. nearly O(1) with Union-Find.
5. **Cycle detection:** an edge between two items that already share a leader closes a loop. This is exactly Redundant Connection.
6. **Recognition:**
   - connections arrive one at a time
   - "are these connected?"
   - counting groups
   - detecting a cycle in an undirected graph
   - Kruskal's minimum spanning tree (named only)
7. **Misconceptions:**
   - Union-Find can't split groups back apart.
   - It tells you *whether* two items are connected, not *how* (no path).

**Practice:** Number of Connected Components (Medium), Redundant Connection (Medium), Accounts Merge (stretch).

**Completion criteria:** a beginner can explain find and union, why path compression helps, and how Union-Find detects a cycle.

---

## 12 — Traveling salesperson
**Audit status:** Reviewed / Pending implementation
**Overall:** A nice quick-vs-optimal comparison, but it's the least interview-relevant lesson, and its practice link isn't actually TSP.

**Strengths**
- Showing that nearest-neighbor (24) loses to the optimal tour (19) is a memorable "greedy can fail" moment.

**Technical findings**
- 🟡 The trace distances are rounded grid distances, so the numbers are approximate. Fine for teaching; mention it in one line.
- 🟡 "Checks 4! = 24 tours": each tour is counted in both directions (12 distinct loops). Fine as-is; optionally note it.
- 🟡 The exact Held-Karp code (bonus, correct, O(n²·2ⁿ)) is hidden; only nearest-neighbor is shown.
- 🔴 Practice mismatch: Shortest Path Visiting All Nodes is unweighted and allows revisits (BFS + bitmask). Label it "related", not TSP.

**Educational gaps**
1. **Why it's hard:** the number of orders is (n−1)!, so 10 stops already means 362,880 orders. No known method is fast for every input. Use "NP-hard" as a term only, not a theory section.
2. **Heuristic vs. exact:** a fast "good enough" answer vs. a slow guaranteed-best one is a real engineering tradeoff.
3. **Link to Greedy:** nearest-neighbor *is* a greedy algorithm, and this is a case where greedy fails.
4. **Recognition:** in interviews TSP appears as "visit all nodes" with n ≤ ~15 → bitmask DP. Otherwise it's mostly a discussion topic.

**Curriculum decision needed:** keep TSP, or replace its slot with **Two pointers** (split from Arrays), **Prefix sums**, or **Binary search on answer**. Each of those appears far more often in mainstream interviews. If kept, reposition it as "When greedy fails: the traveling salesperson".

**Completion criteria:** a beginner can explain why the number of routes explodes and why the quick route isn't always the best.

---

## 13 — Linked lists
**Audit status:** Reviewed / Pending implementation
**Overall:** A clean reversal demo. It needs the array contrast and the "three pointers" pattern made explicit. Fast/slow pointers are linked as practice but never taught.

**Strengths**
- "Save the next link before you turn it around" is the right key idea.
- O(n) time, O(1) space is stated and correct; the code is correct in all three languages.

**Technical findings**
- ✅ Correct.
- 🟡 The practice link Linked List Cycle needs fast/slow pointers, which only appear as a methods row.

**Educational gaps**
1. **Mechanics:** node = value + `next` pointer; the last node points to `null`; you only hold the head.
2. **Array contrast:**
   - no index access, so reaching item k takes k steps
   - inserting or removing after a node you already have is O(1)
3. **Mental model for reversal:** three pointers (previous, current, next) walking forward. Name them on the visual.
4. **Edge cases:** empty list, one node. The code handles both; say so.
5. **Fast/slow pointers (short):** one pointer moves 2 steps, the other 1. If there's a loop, they meet. Two sentences plus a mini diagram, or drop the practice link.
6. **Recognition:**
   - "reverse"
   - "middle"
   - "cycle"
   - "merge sorted lists"
   - O(1) extra space with pointers
7. **Misconception:** linked list insertion is O(1) only when you already have the node; finding it is O(n).

**Practice:** Reverse Linked List (Easy), Merge Two Sorted Lists (Easy), Linked List Cycle (Easy, after the fast/slow section).

**Completion criteria:** a beginner can explain why `next` must be saved first, what each of the three pointers holds, and how linked lists trade off against arrays.

---

## 14 — Binary trees
**Audit status:** Reviewed / Pending implementation
**Overall:** The depth trace is correct, but recursion, the core skill, is never explained.

**Strengths**
- "One for itself plus the deeper side" is a perfect recurrence statement.
- The trace shows depth values filling in bottom-up, which makes the recursion visible.

**Technical findings**
- ✅ Code is correct.
- 🟡 The complexity says "the call stack holds the path". Make it explicit: O(h) extra space, which is O(log n) when balanced and O(n) when lopsided.
- 🟡 Depth here counts *nodes* (as LeetCode does). Some textbooks count *edges*. Say which.

**Educational gaps**
1. **Vocabulary:** root, child, leaf, subtree, binary (at most two children).
2. **Recursion mental model:**
   - Trust that the call on a subtree returns the right answer.
   - Base case: an empty tree has depth 0.
   - Show the call stack growing and shrinking in the trace.
3. **Why it works:** the longest path from the top goes into one of the two subtrees, so take the deeper one and add 1.
4. **BFS alternative:** count levels with a queue. This links to Graph traversal and Level Order Traversal.
5. **Recognition:**
   - hierarchical data
   - "for each node, combine answers from its children" → recursion
   - "level by level" → BFS
6. **Misconceptions:**
   - Not every binary tree is a binary search tree.
   - Recursion isn't free: it uses stack space.

**Practice:** Maximum Depth (Easy), Invert Binary Tree (Easy), Binary Tree Level Order Traversal (Medium).

**Completion criteria:** a beginner can explain the base case, why the recursion returns 1 + max, and the O(h) space cost.

---

## 15 — Dynamic programming
**Audit status:** Reviewed / Pending implementation
**Overall:** A correct climbing-stairs trace. It shows the recurrence but never shows *why* DP is needed (the repeated work).

**Strengths**
- The problem is ideal for a first DP lesson.
- The trace builds the table left to right with the addition shown ("5 + 8 = 13"). The final value of 13 is verified by test.
- The code (two rolling variables) is correct.

**Technical findings**
- ✅ Correct.
- 🟡 Coin Change in practice is a *minimum* problem (optimization), not counting. That's good as a next step, but label the difference.
- 🟡 The two-variable code is space-optimized without explanation.

**Educational gaps**
1. **Show the waste first:** a naive recursive call tree for step 5 computes step 3 twice, step 2 three times, and so on. This is the "aha" that justifies DP.
2. **Define DP:**
   - solve smaller versions of the problem
   - save each answer
   - build up
   - works when the same smaller problems repeat (overlapping subproblems)
3. **State:** `ways[i]` = number of ways to reach step i.
4. **Base cases:** `ways[0] = 1` (one way to be at the start: do nothing), `ways[1] = 1`.
5. **Derive the recurrence:** your last move was 1 step (from i−1) or 2 steps (from i−2). These never overlap, so add them.
6. **Top-down vs. bottom-up:** memoization (recursion + cache) vs. filling a table, with one sentence each.
7. **Space optimization:** only the last two values are ever read, which is why the code keeps `a, b`.
8. **Complexity:**
   - naive recursion: about O(2ⁿ)
   - DP: O(n) time, O(1) space
9. **Recognition:**
   - "how many ways"
   - "minimum/maximum cost"
   - "can you reach"
   - choices at each step, where the answer depends on smaller versions
10. **Misconceptions:**
    - DP is not just "recursion with caching".
    - DP is not only for optimization; counting counts.

**Practice:** Climbing Stairs (Easy), Min Cost Climbing Stairs (Easy; first optimization), Coin Change (Medium).

**Completion criteria:** a beginner can explain the repeated work in naive recursion, define the state, justify the base cases, and derive the recurrence themselves.

---

## 16 — Grid dynamic programming
**Audit status:** Reviewed / Pending implementation
**Overall:** Core algorithm correct; educational context needs improvement.

**Strengths**
- Good introductory problem: Unique Paths, with clear movement constraints (right and down).
- Correct recurrence (above + left) and correct space-optimized code. The 3×3 grid = 6 paths is verified by test.
- Correct O(rows × cols) time and O(cols) auxiliary space.

**Technical findings**
- ✅ Recurrence, initialization, 1D implementation, and the invalid-dimensions → 0 guard are all correct.
- 🔴 `PatternStudy.jsx` claims "Change the code below to test another input"; the code is read-only (C7).
- 🟡 The methods list mentions "Three-dimensional DP" with no example. Cut it (overteaching).

**Educational gaps**
1. **Introduce DP:** link back to lesson 15 instead of re-teaching it. One sentence: reuse answers to smaller subproblems.
2. **State:** `dp[r][c]` = number of paths from the start to that cell. Show a small filled 3×3 table.
3. **Base cases:** the start cell has 1 path; every first-row and first-column cell has exactly 1 path (all right, or all down).
4. **Derive the recurrence:**
   - The final move comes from above or from the left.
   - Those two groups never overlap, so add them.
   - No other neighbor can reach the cell in one allowed move.
5. **Order:** process row by row, left to right, so above and left are always ready.
6. **Space optimization:**
   - Show the 2D table first.
   - Explain that `ways[col]` holds "above" before the update and "here" after it, and that left-to-right order keeps `ways[col-1]` current.
   - Compare O(rows × cols) with O(cols).
7. **Recognition:**
   - "how many paths / minimum path cost / maximum value" on a grid with restricted moves
   - each cell computed from already-solved neighbors
   - the same pattern covers counting, minimum-cost and maximum-value problems
8. **Practice:** keep Unique Paths; add Unique Paths II (obstacles) and Minimum Path Sum (optimization). Replace or relabel Longest Common Subsequence ("2D DP, but not a grid walk").

**Completion criteria:** a beginner can explain what DP is, what each cell stores, why the first row and column are 1, why the recurrence adds above and left, why cells are processed in this order, how the 1D version saves memory, and when grid DP applies in an interview. The learner should be able to derive the recurrence without memorizing it.

---

## 17 — Backtracking
**Audit status:** Reviewed / Pending implementation
**Overall:** A correct subsets trace with good choose/undo narration. The decision tree, the shape of the whole search, is never shown.

**Strengths**
- "Choose 1 … Undo 1, then try without it" narration makes the undo visible.
- 8 subsets are recorded, verified by test. The code is correct and copies `current` when recording.

**Technical findings**
- ✅ Correct.
- 🟡 There's no complexity anywhere (C2).

**Educational gaps**
1. **Mental model:** a decision tree. At each number, branch "keep it" or "skip it", so 3 numbers give 2³ = 8 leaves = 8 subsets. Show it as a tree, not only as a list.
2. **Why undo:** the same `current` list is shared across branches, so a choice must be removed before trying the other branch.
3. **Why copy on record:** otherwise every saved subset would point to the same list and end up empty. This is a classic bug.
4. **Complexity:** O(n·2ⁿ) (2ⁿ subsets × up to n to copy each), with one sentence on why that's unavoidable when the output itself is that large.
5. **Pruning:** stop a branch early when it already breaks a rule (Combination Sum). That's what separates backtracking from blind brute force.
6. **Recognition:**
   - "list all combinations / permutations / arrangements / valid boards"
   - small n (≤ ~20)
   - constraints to satisfy
7. **Misconception:** backtracking isn't always exponential brute force; pruning can cut most branches, though the worst case stays exponential.

**Practice:** Subsets (Medium), Permutations (Medium), Combination Sum (Medium; pruning).

**Completion criteria:** a beginner can draw the decision tree, explain why undo and copy are needed, and estimate the 2ⁿ size.

---

## 18 — Greedy algorithms
**Audit status:** Reviewed / Pending implementation
**Overall:** A correct one-pass stock trace. It never explains when greedy is *safe*, which is the entire skill.

**Strengths**
- "Lowest so far / best profit" metrics make the two pieces of state clear; best profit 5 is verified by test.
- The code is correct.

**Technical findings**
- 🔴 The intro says greedy works "without looking back", but the algorithm relies on the lowest earlier price (C7). Reword.
- 🟡 Best Time to Buy and Sell Stock is often classified as a one-pass / running-minimum problem rather than classic greedy. That's acceptable, but Jump Game or a scheduling problem shows the greedy choice more clearly.
- 🟡 There's no complexity anywhere (C2): O(n) time, O(1) space vs. O(n²) for checking every pair.

**Educational gaps**
1. **Definition:** at each step, take the choice that looks best right now and never revisit it.
2. **Why it's correct here:** for any sell day, the best buy day is the cheapest day before it, so tracking that one number is enough.
3. **When greedy fails:** coins {1, 3, 4}, make 6. Greedy takes 4+1+1 (3 coins), but 3+3 uses 2. Link to the DP lesson, and to TSP's nearest-neighbor.
4. **How to trust a greedy choice:** a short argument that taking the best option now never blocks a better final answer (an "exchange argument", in plain words).
5. **Recognition:**
   - one pass with a running best
   - intervals and scheduling
   - "minimum number of …" where a local choice is provably safe
6. **Misconception:** "greedy is just a fast guess." A correct greedy algorithm needs a reason it can't go wrong.

**Practice:** Best Time to Buy and Sell Stock (Easy), Jump Game (Medium), Non-overlapping Intervals (Medium; links to Intervals).

**Completion criteria:** a beginner can explain why tracking the minimum is enough here, give a case where greedy fails, and say what must be true for greedy to work.

---

## 19 — Intervals
**Audit status:** Reviewed / Pending implementation
**Overall:** A correct merge trace. It needs the overlap condition, the reason for sorting, and complexity.

**Strengths**
- The reservation example is concrete. 1–3 + 2–6 → 1–6 is shown in the intro.
- The trace result `['1–6', '8–12']` is verified by test, and the code is correct in all three languages.

**Technical findings**
- ✅ Correct. The code uses `start <= last_end`, so touching intervals (1–3, 3–5) merge. State this choice.
- 🟡 There's no complexity anywhere (C2): O(n log n) for the sort plus O(n) for the merge pass.
- 🟡 The demo input is already sorted, so the sort step is invisible. Shuffle the input and show the sort as step 1.

**Educational gaps**
1. **Mechanics:** an interval = [start, end]; two intervals overlap when the next start ≤ the current end.
2. **Why sort by start:** once sorted, any interval that overlaps the current block must come right after it, so one pass suffices.
3. **Visual timeline:** draw the intervals as bars on a number line. That's far clearer than cards (Pass 2, but it decides content).
4. **Start vs. end sorting:** merging sorts by start; "keep the most non-overlapping" sorts by end. Mention once to prevent confusion.
5. **Recognition:**
   - meetings, reservations, ranges, time blocks
   - "merge / insert / count overlaps / rooms needed"
6. **Misconception:** you can't merge in one pass without sorting first (unless the input is already sorted, as in Insert Interval).

**Practice:** Merge Intervals (Medium), Insert Interval (Medium), Meeting Rooms II / Non-overlapping Intervals (stretch).

**Completion criteria:** a beginner can state the overlap test, explain why sorting enables one pass, and give the O(n log n) cost.

---

## 20 — Bit manipulation
**Audit status:** Reviewed / Pending implementation
**Overall:** Technically correct, but it assumes binary and XOR knowledge. It needs the most scaffolding of any lesson.

**Strengths**
- Single Number is the right first problem; `[4, 1, 2, 1, 2]` is a good input.
- The code is correct. The TypeScript note about signed 32-bit integers is a nice touch. The final value of 4 is verified by test.

**Technical findings**
- ✅ Correct.
- 🟡 The trace shows only decimal running values (4, 5, 7, 6, 4), so the cancellation is invisible.
- 🟡 There's no complexity anywhere (C2).

**Educational gaps**
1. **Binary foundation (minimal):** a 5-row table (1–5 in 4-bit binary); each position is a power of two. Nothing about two's complement or CPUs.
2. **XOR on single bits:** the truth table; "different → 1, same → 0".
3. **The three properties:** a ⊕ a = 0, a ⊕ 0 = a, order doesn't matter. Together they *prove* the pairs cancel.
4. **Trace in binary:** 0000 ⊕ 0100 = 0100 (4) … 0110 ⊕ 0010 = 0100 (4). Show each step's bits so the cancellation is visible.
5. **Complexity table:**
   - nested loops: O(n²) time, O(1) space
   - hash set: O(n) time, O(n) space
   - XOR: O(n) time, O(1) space
   - XOR removes pairs *without storing them*
6. **Recognition:**
   - "every element appears twice except one"
   - O(1) extra space with pairing/parity
   - checking/setting/toggling individual bits
   - powers of two
7. **Misconception:** XOR isn't "subtraction". It works bit by bit, and order doesn't matter.

**Practice:** Single Number (Easy), Number of 1 Bits (Easy), Missing Number (Easy), Counting Bits (Easy), Power of Two (Easy).

**Completion criteria:** a beginner can read a 4-bit number, compute XOR of two numbers by hand, and explain why the pairs cancel using the three properties.

---

## Curriculum notes

1. **TSP's slot.** It's the least interview-relevant lesson. Recommended replacement: **Two pointers** (split from Arrays, whose title already promises it). Alternatives: Prefix sums, Binary search on answer. The monotonic stack is already covered in lesson 04.
2. **Queues.** If lesson 04 is renamed, BFS (lesson 03) becomes the place where queues are taught.
3. **Ordering.** Suggested learning order, so every prerequisite comes first:
   - Arrays → Hash tables → Stacks & queues → Linked lists → Binary trees → Heaps → Tries
   - Sorting → Searching
   - Graph traversal → Topological sort → Shortest paths → Union-Find
   - DP → Grid DP → Backtracking → Greedy → Intervals → Bit manipulation

   Today Sorting is 01 and Arrays is 07, yet sorting assumes arrays.

---

## Implementation checklist (priority order)

### P0 — Wrong or misleading (fix first)
- [x] Arrays: reconcile index 0 vs. "Day 1" wording (C7)
- [x] Union-Find: make the intro and trace use the same story (now towns throughout) (C7)
- [x] Greedy: fix the "without looking back" wording (C7)
- [x] PatternStudy: remove "Change the code below to test another input" (C7)
- [x] Tries: add an exact `search` to the shown code (all three languages)
- [x] Fix practice mismatches: Arrays, Grid DP (LCS), Shortest paths (K stops, now marked as a stretch), TSP (marked as related) (C5)
- [x] Scope vs. title: Arrays now has a two-pointers section plus code; Stacks & queues now teaches queues in "The moving parts". Titles kept. (C6)

### P1 — Framework sections (all 20 lessons)
- [x] Add the guide data, in `src/lessonGuides.js`: `model`, `mechanics`, `tables`, `why`, `complexity`, `complexityNote`, `aside`, `recognize`, `misconceptions`, `practice` with difficulty/why (C1)
- [x] Build the shared `LessonIntro` / `LessonDeepDive` components (`src/LessonGuide.jsx`) and render them on all page types (C1)
- [ ] Move the hardcoded rule/complexity copy from the five hand-built pages into data (C11)
- [x] Write content for each lesson from the "Educational gaps" lists above
- [x] Add complexity tables to Sorting and the six pattern lessons (C2)
- [x] Explain Big-O once: there's a tooltip on "Big-O notation" in every cost table (C3)

### P2 — Supporting content
- [x] Add the glossary terms in C10
- [ ] Rewrite the "Methods worth knowing" rows in plain words (C9)
- [x] Show the hidden "from scratch" code, as a "Build it yourself" block (C4)
- [x] Unify the `type` categories into Data structure / Algorithm / Pattern (C8)
- [ ] Decide on TSP's slot and the lesson order (Curriculum notes)
- [x] Bit manipulation: each trace step now shows binary (from the Pass 2 list, since it was text-only)

### Handed to Pass 2 (visual changes this audit depends on)
- Bit manipulation: show binary on each trace step.
- Backtracking: decision-tree view.
- Intervals: timeline bars, plus an unsorted input with a visible sort step.
- Shortest paths: highlight the A→B vs. A→C→B counterexample.
- Linked lists: label the previous/current/next pointers.
- Binary trees: show the call stack.
- DP: show the naive call tree before the table.
- Heaps: show the array view next to the tree.
