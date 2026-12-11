---
id: ai-1
title: AI 1: Foundations of Intelligent Systems
subject: AI & Neural Networks
level: 1
start: paused
track: AI & Neural Networks · 1 · Classical AI
description: The ideas AI was built on before deep learning, following Grosan & Abraham's Intelligent Systems — the history from von Neumann and Dartmouth to modern AI; problem solving as search (uninformed, heuristic/A*, local and adversarial search); knowledge representation and logical inference; rule-based and fuzzy expert systems and reasoning under uncertainty; decision trees; evolutionary algorithms and swarm intelligence; and hybrid systems.
---

## Resources
- grosan | [Grosan & Abraham, Intelligent Systems: A Modern Approach (Springer, 2011)](https://link.springer.com/book/10.1007/978-3-642-21004-4) | Springer · in your library | book
- aima | [Russell & Norvig, Artificial Intelligence: A Modern Approach (book site)](https://aima.cs.berkeley.edu/) | UC Berkeley | book
- cs188 | [UC Berkeley CS188: Introduction to Artificial Intelligence](https://inst.eecs.berkeley.edu/~cs188/) | UC Berkeley | course
- vonneumann | [Brief history of computing: von Neumann's draft, electronic brains and cognition (MIT Press)](https://doi.org/10.7551/mitpress/12517.001.0001) | MIT Press · in your library | book

# A short history of AI {#ai-history}
group: history
tags: history
source: grosan

- **Roots**: Turing's *Computing Machinery and Intelligence* (1950, the imitation game); **von Neumann's 1945 EDVAC draft**, which described the stored-program computer in neural metaphors ("organs", McCulloch–Pitts neurons) and fused computing with ideas about cognition; McCulloch & Pitts (1943) logical neurons.
- **1956 Dartmouth workshop** (McCarthy, Minsky, Rochester, Shannon) named "artificial intelligence". Early **symbolic AI**: Logic Theorist, General Problem Solver, LISP.
- **Perceptron** (Rosenblatt 1958) → Minsky & Papert's *Perceptrons* (1969) showed single-layer limits (XOR) → first **AI winter** (Lighthill report 1973).
- **1980s expert systems** (MYCIN, XCON) boom, then collapse (brittle, costly knowledge engineering) → second winter. Backpropagation popularized (Rumelhart, Hinton & Williams 1986).
- **1990s–2000s statistical ML**: SVMs, Bayesian networks, Deep Blue beats Kasparov (1997, search + evaluation).
- **2012 onward deep learning**: AlexNet on ImageNet; AlphaGo (2016); transformers (2017); large language models.

Grosan & Abraham frame a shift from **classical AI** (symbolic, logic and search) to **computational intelligence** (neural, fuzzy, evolutionary — "soft computing") to **hybrid** systems.

?recall What did Minsky and Papert's *Perceptrons* (1969) show, and what followed?
= That single-layer perceptrons can't represent non-linearly-separable functions such as XOR; it helped trigger reduced funding for neural networks (the first AI winter).

?compare Symbolic AI versus computational intelligence?
= Symbolic AI manipulates explicit symbols with logic and search (expert systems, planners); computational intelligence learns or adapts numerically (neural nets, fuzzy systems, evolutionary algorithms) and tolerates imprecision.

# Problem solving as search {#search-formulation}
group: search
tags: search
source: grosan
requires: ai-history

A search problem is defined by: **initial state**, **actions** (successor function), **transition model**, **goal test** and **path cost**. The **state space** forms a graph; search builds a **tree** of paths through it.

- **Tree search** may revisit states; **graph search** keeps an *explored (closed) set* to avoid repeats.
- Evaluate strategies by **completeness** (always finds a solution if one exists), **optimality** (finds the cheapest), **time** and **space** complexity, in terms of branching factor *b*, depth of the shallowest goal *d*, and maximum depth *m*.
- Classic toy problems: 8-puzzle, missionaries and cannibals, route finding, n-queens.

?recall What five elements define a search problem?
= Initial state, actions, transition model, goal test and path cost.

?explain Why does graph search keep an explored set?
= To avoid expanding the same state repeatedly (and infinite loops in cyclic state spaces), which tree search does not prevent.

# Uninformed search {#uninformed-search}
group: search
tags: search, algorithms
source: grosan
requires: search-formulation, dsa/bfs-dfs

| strategy | frontier | complete? | optimal? | time | space |
|---|---|---|---|---|---|
| breadth-first | FIFO queue | yes (finite b) | yes if unit costs | O(b^d) | O(b^d) |
| uniform-cost | priority by g(n) | yes (costs ≥ ε) | yes | O(b^(1+C*/ε)) | same |
| depth-first | LIFO stack | no (infinite depth) | no | O(b^m) | O(bm) |
| depth-limited | stack with limit ℓ | no | no | O(b^ℓ) | O(bℓ) |
| iterative deepening | DFS with ℓ = 0,1,2… | yes | yes if unit costs | O(b^d) | O(bd) |
| bidirectional | two BFS meeting | yes | yes | O(b^(d/2)) | O(b^(d/2)) |

**Iterative deepening** is usually the preferred uninformed method: BFS's completeness/optimality with DFS's linear memory; re-expanding shallow levels costs little because most nodes are at the deepest level.

?apply Which uninformed strategy would you pick for a huge state space with unknown solution depth and unit step costs?
= Iterative deepening search: complete and optimal for unit costs, with only O(bd) memory.

?recall Why can depth-first search fail to find a solution?
= It can descend forever down an infinite (or very deep) branch, so it is incomplete in infinite spaces.

# Heuristic search and A* {#astar}
group: search
tags: search, heuristics
source: grosan
requires: uninformed-search

**Informed** search uses a heuristic h(n) estimating cost from n to the goal.
- **Greedy best-first**: expand lowest h(n). Fast but neither complete (in general) nor optimal.
- **A\***: expand lowest **f(n) = g(n) + h(n)** (cost so far + estimated cost to go).
  - **Admissible** h (never overestimates) → A\* tree search is optimal.
  - **Consistent (monotone)** h: h(n) ≤ c(n, n′) + h(n′) → f never decreases along a path; A\* graph search is optimal.
- Heuristics for the 8-puzzle: misplaced tiles (h₁), **Manhattan distance** (h₂). h₂ **dominates** h₁ (h₂ ≥ h₁ everywhere), so it expands fewer nodes.
- Design heuristics by **relaxing** the problem (e.g. tiles can move through each other → Manhattan distance).
- Variants: **IDA\*** (iterative deepening on f, low memory), **SMA\*** (memory-bounded), weighted A\* (faster, suboptimal).

?explain Why is A* with an admissible heuristic optimal?
= Because h never overestimates, f(n) is a lower bound on the cost of any solution through n; A* expands nodes in order of f, so it cannot select a suboptimal goal before exploring every cheaper possibility.

?apply For grid route-finding with 4-way moves, give an admissible heuristic.
= Manhattan distance |Δx| + |Δy| (times the minimum step cost): it is the exact cost if there were no obstacles, so it never overestimates.

# Local and iterative search {#local-search}
group: search
tags: optimization, search
source: grosan
requires: astar

When only the final state matters (scheduling, n-queens, design), keep a single current state and move to neighbours.
- **Hill climbing**: move to the best neighbour. Gets stuck on **local maxima**, **plateaus** and **ridges**. Fixes: random restarts, sideways moves, stochastic hill climbing.
- **Simulated annealing**: accept a worse move with probability **e^(−ΔE/T)**; the temperature T decreases over time (cooling schedule). Slow enough cooling finds the global optimum with probability → 1.
- **Tabu search**: keep a short-term memory (tabu list) of recent moves/states that may not be revisited, plus aspiration criteria; escapes local optima deterministically.
- **Means–ends analysis** (GPS): reduce the difference between current and goal state by choosing operators that address the biggest difference, setting subgoals.
- **Local beam search** and genetic algorithms keep several states.

?explain Why does simulated annealing sometimes accept worse moves?
= To escape local optima: early on (high temperature) bad moves are accepted often, exploring widely; as the temperature falls it behaves more like hill climbing and settles.

?compare Tabu search versus simulated annealing?
= Tabu search escapes local optima deterministically by forbidding recently visited moves; simulated annealing does so stochastically by accepting worse moves with temperature-controlled probability.

# Adversarial search {#adversarial-search}
group: search
tags: games
source: grosan
requires: search-formulation

Two-player, zero-sum, perfect-information games (chess, checkers, Go):
- **Minimax**: MAX picks the move maximizing the value assuming MIN minimizes; values back up from terminal/evaluated leaves. Time O(b^m).
- **Alpha–beta pruning**: track α (best for MAX so far) and β (best for MIN so far); prune a branch once it can't affect the decision. Same result as minimax; with perfect move ordering explores O(b^(m/2)) — effectively doubling searchable depth.
- Real games use **depth limits** with an **evaluation function** (e.g. weighted material), **quiescence search**, transposition tables and iterative deepening.
- Chance games: **expectiminimax** (chance nodes average). Modern systems (AlphaZero) combine **Monte Carlo tree search** with neural policy/value networks.

?recall What does alpha–beta pruning change about minimax's answer?
= Nothing: it returns the same move and value but avoids exploring branches that cannot influence the decision.

?apply Why does move ordering matter for alpha–beta?
= Examining the best moves first produces cutoffs earlier; with perfect ordering complexity drops from O(b^m) to about O(b^(m/2)).

# Knowledge representation and logic {#logic-kr}
group: knowledge
tags: logic
source: grosan
requires: math-5/logic

- **Propositional logic**: atoms combined with ¬, ∧, ∨, →, ↔. A **model** assigns truth values; KB **entails** α (KB ⊨ α) if α is true in every model where KB is true. Checking by truth table is exponential.
- **First-order (predicate) logic**: objects, predicates, functions, quantifiers ∀ ∃. "Every student likes some course": ∀x Student(x) → ∃y Course(y) ∧ Likes(x, y).
- **Inference**: sound (only entailed conclusions) and complete (all of them). **Modus ponens**, **resolution** (on clauses in **conjunctive normal form**; refutation: add ¬α and derive the empty clause).
- FOL resolution needs **unification** (find substitutions making terms identical) and **Skolemization** (replace ∃ with Skolem functions).
- Other representations: **semantic networks**, **frames** (slots with defaults), **ontologies**, production rules.

?apply Convert "If it rains, the ground is wet" and "It rains" to clauses and derive "wet" by resolution.
= Clauses: (¬Rain ∨ Wet), (Rain). Resolve on Rain → (Wet).

?recall What is unification?
= Finding a substitution of variables that makes two logical expressions identical, e.g. Knows(John, x) and Knows(y, Mary) unify with {y/John, x/Mary}.

# Rule-based expert systems {#expert-systems}
group: knowledge
tags: expert systems
source: grosan
requires: logic-kr

An expert system = **knowledge base** (IF–THEN production rules from domain experts) + **working memory** (facts) + **inference engine** + explanation facility + user interface.
- **Forward chaining** (data-driven): start with facts, fire rules whose conditions match, add conclusions until the goal appears. Good for monitoring, configuration (XCON).
- **Backward chaining** (goal-driven): start with a hypothesis, find rules concluding it, try to prove their conditions recursively. Good for diagnosis (MYCIN).
- **Conflict resolution** when several rules match: priority, specificity, recency (RETE algorithm makes matching efficient).
- Strengths: transparent reasoning, explanations ("why/how"). Weaknesses: **knowledge acquisition bottleneck**, brittleness outside the rules, hard to maintain.

?compare Forward versus backward chaining?
= Forward chaining reasons from known facts toward any conclusions (data-driven); backward chaining starts from a goal and works back to the facts needed to prove it (goal-driven).

?explain What is the knowledge acquisition bottleneck?
= Eliciting, encoding and maintaining expert knowledge as explicit rules is slow and costly, and experts often can't articulate tacit knowledge, which limited expert systems.

# Reasoning under uncertainty {#uncertainty}
group: knowledge
tags: probability, uncertainty
source: grosan
requires: expert-systems, statistics-1/p-values

Real rules are uncertain ("IF fever AND stiff neck THEN meningitis, probably").
- **Bayesian reasoning**: P(H | E) = P(E | H) P(H) / P(E). PROSPECTOR used likelihood ratios to update hypotheses.
- **Certainty factors** (MYCIN): CF ∈ [−1, 1] = MB − MD (belief − disbelief); combine supporting evidence by CF₁ + CF₂(1 − CF₁). Pragmatic but not probabilistically coherent.
- **Bayesian networks**: a DAG of variables with conditional probability tables; compactly encodes the joint distribution through conditional independence; inference by variable elimination or sampling.
- **Dempster–Shafer** theory assigns belief to sets of hypotheses (allowing "don't know").

?apply A test is 90% sensitive and 95% specific for a disease with 1% prevalence. What is P(disease | positive)?
= P = 0.9×0.01 / (0.9×0.01 + 0.05×0.99) = 0.009 / 0.0585 ≈ 15%.

?compare Certainty factors versus Bayesian probability?
= Certainty factors are heuristic belief scores that are easy to combine but can violate probability laws; Bayesian probability is coherent but needs priors and conditional probabilities.

# Fuzzy logic and fuzzy expert systems {#fuzzy}
group: knowledge
tags: fuzzy logic
source: grosan
requires: uncertainty

Fuzzy sets (Zadeh 1965) let membership range over [0, 1]: a 28 °C day might be 0.7 "hot".
- **Membership functions**: triangular, trapezoidal, Gaussian. **Linguistic variables** (temperature ∈ {cold, warm, hot}) and hedges ("very" = squaring).
- Operations: AND = min, OR = max, NOT = 1 − μ.
- **Mamdani inference**: (1) **fuzzify** inputs; (2) evaluate rules ("IF temp is hot AND humidity is high THEN fan is fast") with min/max; (3) **aggregate** output fuzzy sets; (4) **defuzzify** (centroid) to a crisp output.
- **Sugeno** inference uses functions (often linear) as rule outputs; efficient, used in adaptive neuro-fuzzy systems (ANFIS).
- Uses: control (washing machines, cameras, trains), where smooth expert rules beat precise models.

?recall What are the four steps of Mamdani fuzzy inference?
= Fuzzification, rule evaluation, aggregation of rule outputs, and defuzzification.

?compare Fuzziness versus probability?
= Fuzziness is degree of membership in a vaguely defined set (how hot is it?); probability is uncertainty about whether a crisp event occurs.

# Machine learning and decision trees {#decision-trees}
group: learning
tags: machine learning
source: grosan
requires: ai-history

Learning = improving performance at a task with experience. **Supervised** (labelled), **unsupervised** (structure), **reinforcement** (reward).

**Decision trees** split on attributes to purify class labels.
- **Entropy** H(S) = −Σ pᵢ log₂ pᵢ; **information gain** = H(parent) − weighted H(children). **ID3** chooses the highest-gain attribute; **C4.5** uses gain ratio, handles continuous attributes and missing values; **CART** uses Gini impurity 1 − Σ pᵢ² and binary splits.
- Overfitting control: **pre-pruning** (depth, minimum samples) and **post-pruning** (reduced-error, cost-complexity).
- Ensembles: **random forests** (bagging + random feature subsets), **gradient boosting**.
- Trees are interpretable and handle mixed data, but single trees are unstable (high variance).

?apply A node holds 8 positives and 8 negatives. A split gives children (8+, 0−) and (0+, 8−). What is the information gain?
= Parent entropy = 1 bit; both children are pure (entropy 0), so the gain is 1 bit, the maximum.

?compare Information gain versus Gini impurity?
= Both measure node impurity; entropy-based gain (ID3/C4.5) is slightly more sensitive to rare classes, Gini (CART) is cheaper to compute; they usually choose similar splits.

# Evolutionary algorithms {#evolutionary}
group: computational-intelligence
tags: optimization, evolution
source: grosan
requires: local-search

Population-based search inspired by natural selection.
- **Genetic algorithm**: encode solutions as **chromosomes** (bit strings, permutations, real vectors); evaluate **fitness**; **select** parents (roulette wheel, tournament, rank); **crossover** (one-point, uniform, order crossover for permutations); **mutation** (bit flip, Gaussian); replace (generational or steady-state, **elitism** keeps the best).
- **Schema theorem** (Holland): short, low-order, above-average schemata grow exponentially (building-block hypothesis).
- Variants: **evolution strategies** (self-adapted mutation, CMA-ES), **evolutionary programming**, **genetic programming** (evolving program trees), **differential evolution**, multi-objective (NSGA-II, Pareto fronts).
- Balance **exploration** (mutation, diversity) against **exploitation** (selection pressure); premature convergence is the main failure.

?recall What are the main steps in a genetic algorithm generation?
= Evaluate fitness, select parents, apply crossover and mutation to create offspring, and form the next population (often keeping elites).

?explain What causes premature convergence, and how can you counter it?
= Too much selection pressure or too little diversity makes the population collapse onto a local optimum; counter with higher mutation, niching/crowding, larger populations or lower selection pressure.

# Swarm intelligence {#swarm}
group: computational-intelligence
tags: optimization, swarm
source: grosan
requires: evolutionary

Collective behaviour of simple agents following local rules produces global problem solving.
- **Particle swarm optimization (PSO)**: each particle has position x and velocity v; v ← w·v + c₁r₁(pbest − x) + c₂r₂(gbest − x); x ← x + v. Inertia w balances exploration and exploitation. Good for continuous optimization.
- **Ant colony optimization (ACO)**: ants build paths probabilistically biased by **pheromone** τ and heuristic desirability η; pheromone **evaporates** and is reinforced on short paths. Strong on routing and the travelling salesman problem.
- Others: bee colony algorithms, bacterial foraging, firefly.
- Principles: **stigmergy** (indirect communication through the environment), positive feedback, randomness, multiple interactions.

?apply Which swarm method would you try for the travelling salesman problem, and why?
= Ant colony optimization: it builds tours edge by edge and pheromone reinforcement naturally concentrates search on short edges.

?recall What is stigmergy?
= Indirect coordination through modifications of the environment, such as ants' pheromone trails guiding other ants.

# Hybrid intelligent systems {#hybrid-systems}
group: computational-intelligence
tags: hybrid
source: grosan
requires: fuzzy, swarm, nn-1/perceptron

Each paradigm has strengths and weaknesses, so combine them:
- **Neuro-fuzzy** (ANFIS): fuzzy rules whose membership parameters are learned by gradient descent — interpretable and adaptive.
- **Evolutionary neural networks** (neuroevolution, NEAT): evolve weights or architectures.
- **Fuzzy-genetic**: evolve fuzzy rule bases and membership functions.
- **Neuro-symbolic** AI: combine learned perception with symbolic reasoning (knowledge graphs, program synthesis, LLMs calling tools).

Grosan & Abraham's message: no single technique is best for every problem ("no free lunch"); match the method to the knowledge available (expert rules → fuzzy/expert systems; data → learning; a fitness measure only → evolutionary/swarm).

?apply You have expert rules for a controller but they need tuning to data. Which hybrid fits?
= A neuro-fuzzy system such as ANFIS: keep the interpretable fuzzy rules and learn their parameters from data.

?explain What does the "no free lunch" theorem imply for choosing an AI method?
= Averaged over all possible problems, no algorithm outperforms another, so performance comes from matching the method's assumptions to the problem's structure.
