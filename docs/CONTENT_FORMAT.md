# Deck format

Each topic is a Markdown file in `content/decks/`. The parser lives in
`src/core/content.ts`, and `npm run validate` checks every deck.

````markdown
---
id: dsa                       # kebab-case, unique
title: Data Structures & Algorithms
track: OSSU · Core theory     # where it sits in the curriculum
description: One-line summary.
---

## Resources
- algo1 | [Algorithms Part 1](https://…) | OSSU · Core theory | course

# Dijkstra's algorithm {#dijkstra}
group: shortest-paths         # concepts sharing a group are confusable → interleaved, good for ?compare
tags: graphs, greedy
source: algo1                 # resource id from this deck
requires: heaps, bfs-dfs      # learn these first (same deck), or other-deck/slug

Explanation shown in the lesson. **Markdown subset**: paragraphs, lists,
`inline code`, fenced code blocks, **bold**, *italic*, [links](https://…).

?pretest A question asked BEFORE the lesson (a guess is expected).
= Its answer.

?recall Plain recall question.
= Answer; it can run
over several lines and include code fences.

?apply A problem that uses the idea.
= Worked answer.

?compare How does it differ from Bellman–Ford?
= …
````

## Rules

- Every concept needs an explanation and at least one non-`pretest` prompt.
- Prompt kinds: `pretest`, `recall`, `explain`, `apply`, `compare`. Reviews rotate
  through the non-pretest prompts so you meet each idea from several angles.
- Concept ids are `deck/slug`. Changing a slug resets that concept's progress, so
  rename titles freely but keep slugs stable.
- Order concepts in curriculum order. New concepts are introduced top to bottom,
  round-robin across decks, respecting `requires`.
- Write cards in your own words and link to the source. Don't paste course text.

## Writing good cards

- One idea per concept. Answers should be checkable in a few seconds.
- Prefer **why/how** prompts and applications over pure definitions, since they transfer better.
- Use `?compare` for pairs that are easy to mix up (BFS/DFS, L1/L2, TLB miss vs page fault).
- Use a `?pretest` question that a curious novice could reason about.
