---
id: dsa
title: Data Structures & Algorithms
subject: Computer Science
level: 2
track: OSSU · Core theory
description: Asymptotics, divide and conquer, sorting, hashing, heaps, graphs, greedy algorithms, dynamic programming and NP-completeness (Roughgarden's Algorithms 1 & 2).
---

## Resources
- algo1 | [Algorithms: Design and Analysis, Part 1 (Stanford/edX)](https://www.edx.org/learn/algorithms/stanford-university-algorithms-design-and-analysis-part-1) | OSSU · Core theory | course
- algo2 | [Algorithms: Design and Analysis, Part 2 (Stanford/edX)](https://www.edx.org/learn/algorithms/stanford-university-algorithms-design-and-analysis-part-2) | OSSU · Core theory | course
- illuminated | [Algorithms Illuminated (Roughgarden; books + videos)](https://www.algorithmsilluminated.org/) | OSSU · Core theory | book

# Asymptotic notation {#asymptotic}
tags: complexity
source: algo1

- f(n) = **O(g(n))** if f eventually stays below c·g(n) for some constant c (an upper bound).
- f = **Ω(g)** is a lower bound.
- f = **Θ(g)** means both: a tight bound.

Constants and lower-order terms are dropped because they depend on hardware and implementation, while the growth rate determines behavior at scale. Worst-case analysis bounds the running time on *every* input of size n.

?pretest Is 5n² + 100n + 3 in O(n³)?
= Yes. O is only an upper bound. It's also Θ(n²), which is the tight statement.

?recall Define f(n) = O(g(n)) precisely.
= There exist constants c > 0 and n₀ such that f(n) ≤ c·g(n) for all n ≥ n₀.

?compare O vs Θ.
= O(g) is an upper bound only. Θ(g) means the function is bounded above and below by constant multiples of g (a tight bound).

# Merge sort {#merge-sort}
group: sorting
tags: divide-and-conquer, sorting
source: algo1
requires: asymptotic

Merge sort is the canonical **divide and conquer** algorithm: split the array in half, recursively sort each half, then **merge** the two sorted halves in linear time. Its recurrence is T(n) = 2T(n/2) + O(n), which gives **O(n log n)** in all cases: log₂ n levels of recursion, with O(n) work per level. It's stable, but the straightforward version needs O(n) extra memory.

?pretest Why is merging two sorted lists of total length n doable in O(n) time?
= Keep a pointer into each list and repeatedly take the smaller front element. Each step outputs one element, so n steps.

?recall What is merge sort's recurrence and running time, and why?
= T(n) = 2T(n/2) + O(n) → O(n log n): log n levels, each doing O(n) total merge work.

?compare Merge sort vs quicksort.
= Merge sort: guaranteed O(n log n), stable, needs O(n) extra space. Quicksort: O(n log n) expected with random pivots, in place, usually faster in practice, but O(n²) in the worst case.

# The master method {#master-method}
tags: complexity, recurrences
source: algo1
requires: merge-sort

For recurrences T(n) = a·T(n/b) + O(n^d), compare a with b^d:
- a = b^d → **O(n^d log n)** (the same work at every level)
- a < b^d → **O(n^d)** (work at the root dominates)
- a > b^d → **O(n^(log_b a))** (work at the leaves dominates)

Intuition: a is the rate at which subproblems multiply, and b^d is the rate at which work per subproblem shrinks.

?recall State the three cases of the master method for T(n) = aT(n/b) + O(n^d).
= a = b^d: O(n^d log n). a < b^d: O(n^d). a > b^d: O(n^(log_b a)).

?apply Solve T(n) = 3T(n/2) + O(n) (Karatsuba multiplication).
= a = 3, b = 2, d = 1, and 3 > 2¹, so O(n^(log₂3)) ≈ O(n^1.585).

?apply Solve T(n) = T(n/2) + O(1) (binary search).
= a = 1, b = 2, d = 0, and 1 = 2⁰, so O(log n).

# Randomized quicksort {#quicksort}
group: sorting
tags: divide-and-conquer, sorting, randomized
source: algo1
requires: merge-sort

Quicksort picks a **pivot**, **partitions** the array into elements smaller than the pivot and larger than it (in place, in linear time), then recurses on each side. Bad pivots, such as always choosing the first element of an already-sorted array, give O(n²). Choosing the pivot **uniformly at random** gives **O(n log n) expected** time on every input. The proof counts comparisons: elements i and j are compared only if one of them is the first pivot chosen from the range between them.

?pretest What happens to quicksort's running time on an already-sorted array if it always picks the first element as pivot?
= It degrades to O(n²): every partition is maximally unbalanced (0 and n−1 elements).

?recall Why does a random pivot give O(n log n) expected time on every input?
= The randomness comes from the algorithm, not the input. In expectation pivots split reasonably evenly, and the expected number of comparisons, summed over pairs, is O(n log n).

# Lower bound for comparison sorting {#sort-lower-bound}
group: sorting
tags: complexity, sorting
source: algo1
requires: merge-sort

Any algorithm that sorts using only **comparisons** needs **Ω(n log n)** comparisons in the worst case. Its behavior is a binary decision tree whose leaves must cover all n! orderings, so the tree's height is at least log₂(n!) = Θ(n log n). Non-comparison sorts (counting sort, radix sort) can beat this by exploiting structure in the keys, such as small integer ranges.

?recall Why must comparison sorts make Ω(n log n) comparisons?
= A comparison sort is a binary decision tree with at least n! leaves (one per permutation), so its height is ≥ log₂ n! = Θ(n log n).

?explain How does counting sort run in O(n + k) without contradicting the lower bound?
= It doesn't compare elements. It uses the keys as array indices, which is only possible when keys are small integers (range k).

# Hash tables {#hash-tables}
group: dictionaries
tags: data-structures, hashing
source: algo1

A hash table supports insert, delete and lookup in **O(1) expected time**. A hash function maps keys to buckets. **Collisions** are handled by **chaining** (a list per bucket) or **open addressing** (probing for another slot). Performance depends on the **load factor** α = n/buckets and on a hash function that spreads keys well. Tables resize, typically doubling, when α gets large. A fixed hash function always has some pathological input, which motivates randomized/universal hashing. Hash tables don't keep keys in order.

?pretest Why do hash tables slow down as they fill up?
= More keys per bucket means more collisions, so longer chains or probe sequences.

?recall What is the load factor, and why does it matter?
= α = (number of keys) / (number of buckets). Expected operation cost grows with α, so tables resize to keep it bounded.

?compare Hash table vs balanced search tree as a dictionary.
= Hash table: O(1) expected lookup, but unordered. Balanced BST: O(log n) worst case, and it supports ordered operations (min, max, predecessor, range queries).

# Heaps {#heaps}
group: priority
tags: data-structures
source: algo1

A (binary min-)**heap** is a nearly complete binary tree, stored in an array, where each parent ≤ its children. Supported operations: **insert** and **extract-min** in O(log n) (bubble up / bubble down), and **peek-min** in O(1). You can build a heap from n items in O(n). Uses include priority queues, heapsort, Dijkstra's algorithm, and finding the median of a stream (with two heaps).

?pretest In an array-based heap, where are the children of the node at index i (0-indexed)?
= At 2i + 1 and 2i + 2. The parent is at ⌊(i − 1)/2⌋.

?recall What operations does a heap make fast, and how fast?
= Insert and extract-min in O(log n), find-min in O(1).

?apply How do you maintain the running median of a stream efficiently?
= Keep a max-heap for the lower half and a min-heap for the upper half, balanced in size. The median sits at the heap tops. Each insert is O(log n).

# Balanced binary search trees {#balanced-bst}
group: dictionaries
tags: data-structures
source: algo1
requires: heaps

A **binary search tree** keeps left subtree < node < right subtree, so search walks one root-to-leaf path. Unbalanced trees can degenerate into a linked list, making operations O(n). **Balanced** BSTs (red-black, AVL) keep height O(log n) by rotating nodes after updates. They give O(log n) search, insert and delete, plus ordered operations: min/max, predecessor/successor, rank, and range queries.

?pretest What does a BST look like if you insert 1, 2, 3, 4, 5 in that order without balancing?
= A chain (every node has only a right child), so searches take O(n).

?recall What does a balanced BST offer that a heap doesn't?
= Fast search for arbitrary keys plus ordered operations (predecessor/successor, range queries, rank). A heap only gives fast access to the min (or max).

# BFS and DFS {#bfs-dfs}
group: graph-search
tags: graphs
source: algo1

Both explore everything reachable from a start vertex in **O(n + m)** time (n vertices, m edges).
- **Breadth-first search** uses a **queue** and explores in layers. It computes **shortest paths by number of edges** in unweighted graphs.
- **Depth-first search** uses a **stack** (or recursion) and goes deep before backtracking. It underlies topological sort, cycle detection, and strongly connected components.

?pretest You want the fewest-hops route between two people in a social network. BFS or DFS?
= BFS: it explores in order of distance, so the first time it reaches the target is via a shortest path.

?recall What data structure drives BFS, and which drives DFS?
= BFS: a FIFO queue. DFS: a LIFO stack (explicit or the call stack).

?compare When do you need BFS rather than DFS?
= When you need unweighted shortest paths or layer-by-layer distances. DFS is the tool for topological ordering, SCCs and cycle detection.

# Topological sort {#topological-sort}
group: graph-search
tags: graphs
source: algo1
requires: bfs-dfs

A **topological ordering** of a directed graph lists the vertices so that every edge goes from earlier to later. It exists **iff the graph is acyclic** (a DAG). Algorithm: run DFS, and number vertices in **reverse order of finishing time**. Alternative (Kahn's algorithm): repeatedly remove vertices that have no incoming edges. Both are O(n + m). Uses: build systems, course prerequisites, task scheduling.

?recall When does a topological ordering exist, and how does DFS produce one?
= Exactly when the graph is a DAG. Output vertices in decreasing DFS finishing time (or prepend each vertex when it finishes).

?apply Your course prerequisites contain a cycle. What does a topological sort tell you?
= That no valid order exists. Kahn's algorithm gets stuck with vertices left over, and DFS finds a back edge.

# Strongly connected components {#scc}
group: graph-search
tags: graphs
source: algo1
requires: topological-sort

In a directed graph, a **strongly connected component** (SCC) is a maximal set of vertices that can all reach each other. Contracting each SCC to a single node gives a DAG. **Kosaraju's algorithm** finds all SCCs in O(n + m) with two DFS passes. The first pass runs on the reversed graph to compute finishing times. The second runs on the original graph in decreasing finishing time, and each DFS tree is one SCC.

?recall What does Kosaraju's two-pass algorithm do?
= DFS on the reversed graph to get finishing order, then DFS on the original graph processing vertices in decreasing finish time. Each tree found in the second pass is one SCC.

?explain Why is the graph of SCCs always a DAG?
= If there were a cycle between two SCCs, all their vertices could reach each other, so they'd form a single larger SCC, a contradiction.

# Dijkstra's shortest-path algorithm {#dijkstra}
group: shortest-paths
tags: graphs, greedy
source: algo1
requires: heaps, bfs-dfs

Dijkstra computes single-source shortest paths when **all edge lengths are non-negative**. It greedily **settles** the unsettled vertex with the smallest tentative distance, then relaxes its outgoing edges. With a heap it runs in **O((n + m) log n)**. It can give **wrong answers with negative edges**: once a vertex is settled, the algorithm assumes no later path can be shorter, and a negative edge breaks that assumption.

?pretest Does Dijkstra's algorithm work if some edges have negative weights?
= Not reliably. It may settle a vertex too early, before a cheaper path through a negative edge is discovered.

?recall What does Dijkstra greedily do at each step, and what's its running time with a heap?
= Settle the unvisited vertex with the smallest tentative distance and relax its edges. O((n + m) log n).

?compare Dijkstra vs BFS.
= BFS gives shortest paths when every edge counts as 1. Dijkstra generalizes it to non-negative weights by using a priority queue instead of a FIFO queue.

# Bellman–Ford {#bellman-ford}
group: shortest-paths
tags: graphs, dynamic-programming
source: algo2
requires: dijkstra

Bellman–Ford computes single-source shortest paths **even with negative edge lengths**. It relaxes every edge n − 1 times, in O(nm) total. It is dynamic programming over the number of edges: dist_i(v) = the shortest path to v using at most i edges. If an n-th pass still improves some distance, there's a **negative cycle** (shortest paths are then undefined). Distance-vector routing protocols use the same idea.

?recall Why does Bellman–Ford run n − 1 rounds, and how does it detect negative cycles?
= Shortest paths without cycles have at most n − 1 edges. If another round still reduces a distance, a negative cycle must exist.

?compare Dijkstra vs Bellman–Ford: when do you use each?
= Dijkstra: non-negative weights, faster at O((n + m) log n). Bellman–Ford: handles negative weights and detects negative cycles, but is slower at O(nm).

# Minimum spanning trees {#mst}
group: greedy
tags: graphs, greedy
source: algo2
requires: heaps

A **minimum spanning tree** connects all vertices of an undirected weighted graph with minimum total edge cost. The **cut property**: the cheapest edge crossing any cut (any split of the vertices into two groups) belongs to some MST. Both classic greedy algorithms rely on it:
- **Prim**: grow one tree from a start vertex, always adding the cheapest edge leaving it (heap-based, O(m log n)).
- **Kruskal**: sort all edges and add each one that doesn't create a cycle (union-find, O(m log n)).

?pretest Will greedily taking the globally cheapest edges, skipping any that form a cycle, always give a minimum spanning tree?
= Yes. That's Kruskal's algorithm, justified by the cut property.

?recall State the cut property.
= For any cut (S, V−S), the minimum-cost edge crossing it is in some MST (in the MST, if edge costs are distinct).

?compare Prim vs Kruskal.
= Prim grows a single tree outward from a vertex using a heap. Kruskal adds edges in sorted order across the whole graph, using union-find to skip edges that form cycles.

# Union–find {#union-find}
tags: data-structures
source: algo2
requires: mst

The **union–find** (disjoint-set) structure maintains a partition of elements with two operations: **find(x)** returns x's group representative, and **union(x, y)** merges two groups. With **union by rank/size** plus **path compression**, operations cost nearly O(1) amortized: O(α(n)), where α is the inverse Ackermann function. Kruskal's algorithm uses it to check whether an edge would create a cycle (are both endpoints already in the same group?).

?recall How does Kruskal's algorithm use union–find?
= For each edge (u, v) in sorted order: if find(u) ≠ find(v), add the edge and union(u, v). Otherwise skip it, because it would create a cycle.

?explain What does path compression do?
= During find, every node on the path is pointed directly at the root, flattening the tree so later finds are faster.

# Dynamic programming {#dynamic-programming}
group: paradigms
tags: dynamic-programming
source: algo2

**Dynamic programming** applies when a problem has **optimal substructure** (an optimal solution is built from optimal solutions to subproblems) and **overlapping subproblems** (the same subproblems recur). Define a small set of subproblems, write a **recurrence** relating them, and solve each subproblem once, either **bottom-up** in a table or **top-down with memoization**. Then reconstruct the solution by tracing back through the table.

?pretest Why is naive recursive Fibonacci exponential, and what's the fix?
= It recomputes the same subproblems over and over (fib(n−2) is computed many times). Memoize, or fill a table bottom-up, for O(n).

?recall What two properties signal that dynamic programming applies?
= Optimal substructure and overlapping subproblems.

?compare Greedy vs dynamic programming vs divide and conquer.
= Greedy commits to one locally best choice per step (needs proof it's safe). Divide and conquer splits into independent subproblems. DP handles overlapping subproblems by solving each once and combining via a recurrence.

# Knapsack {#knapsack}
group: paradigms
tags: dynamic-programming
source: algo2
requires: dynamic-programming

**0/1 knapsack**: given items with values vᵢ and integer weights wᵢ, and a capacity W, maximize total value without exceeding W. Subproblem: A[i][c] = the best value using the first i items with capacity c. Recurrence: A[i][c] = max(A[i−1][c], A[i−1][c − wᵢ] + vᵢ), where the second option applies only if wᵢ ≤ c. Running time **O(nW)**. That's *pseudo-polynomial*, since W can be exponential in the number of bits used to write it down.

?recall Give the knapsack recurrence.
= A[i][c] = max(A[i−1][c] (skip item i), A[i−1][c−wᵢ] + vᵢ (take item i, if wᵢ ≤ c)).

?explain Why doesn't greedily taking items by value/weight ratio solve 0/1 knapsack?
= Items can't be split, so a high-ratio item can waste capacity. E.g., W = 10, items (w = 6, v = 7) and two items (w = 5, v = 5): greedy takes the first (value 7), but the two w = 5 items give 10.

# NP-completeness {#np-completeness}
tags: complexity, theory
source: algo2
requires: knapsack

**P** is the set of problems solvable in polynomial time. **NP** is the set whose "yes" answers can be **verified** in polynomial time given a certificate. A problem is **NP-hard** if every NP problem **reduces** to it in polynomial time, and **NP-complete** if it is NP-hard and in NP (examples: SAT, TSP decision version, graph coloring, knapsack decision version). To show a new problem B is NP-hard, reduce a known NP-hard problem A **to** B. If any NP-complete problem had a polynomial-time algorithm, then P = NP.

?pretest To prove your new problem B is hard, do you reduce B to a known hard problem, or a known hard problem to B?
= A known NP-hard problem to B. That shows B is at least as hard as it.

?recall Define NP and NP-complete.
= NP: problems whose yes-instances have polynomial-time verifiable certificates. NP-complete: in NP and NP-hard (every NP problem reduces to it in polynomial time).

?apply You've shown your scheduling problem is NP-hard. What are realistic next steps?
= Look for special cases that are tractable, exact algorithms that are fast enough in practice (DP, branch and bound, SAT/ILP solvers), approximation algorithms, or heuristics/local search.
