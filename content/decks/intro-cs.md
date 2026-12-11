---
id: intro-cs
title: Intro CS & Programming
subject: Computer Science
level: 1
track: OSSU · Intro CS + CS Tools
description: Core ideas from MIT 6.100L (Python) and The Missing Semester — computation, data, abstraction, testing, and everyday tools.
---

## Resources
- mit6100 | [MIT 6.100L: Intro to CS and Programming Using Python](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/) | OSSU · Intro CS | course
- guttag | [Guttag: Introduction to Computation and Programming Using Python](https://mitpress.mit.edu/9780262542364/introduction-to-computation-and-programming-using-python/) | OSSU · Intro CS | book
- missing | [The Missing Semester of Your CS Education](https://missing.csail.mit.edu/) | OSSU · CS Tools | course

# Declarative vs imperative knowledge {#declarative-imperative}
tags: computation
source: mit6100

**Declarative** knowledge states facts ("the square root of x is a y such that y·y = x"). **Imperative** knowledge is a recipe for *how* to compute something ("start with a guess g; if g·g is close enough to x stop, else replace g with the average of g and x/g").

A program is imperative knowledge written precisely enough for a machine. An **algorithm** is a finite sequence of steps with a flow of control that terminates and produces an answer.

?pretest Is "a square root of x is a number y with y·y = x" enough for a computer to find √x? Why or why not?
= No. It's declarative: it says what a square root *is*, not *how* to compute one. A computer needs an imperative procedure (e.g., Newton's/Heron's method).

?recall What is the difference between declarative and imperative knowledge?
= Declarative: statements of fact (what is true). Imperative: step-by-step procedures (how to compute it). Programs encode imperative knowledge.

?apply Turn "x is even if it is divisible by 2" into imperative knowledge.
= e.g. "Compute x mod 2. If the result is 0, return True; otherwise return False."

# Guess-and-check and bisection search {#bisection}
group: search
tags: algorithms, numerics
source: mit6100

**Guess-and-check (exhaustive enumeration)** tries candidates in order until one works — simple, but can take time proportional to the size of the search space.

**Bisection search** works when the answers are ordered: keep an interval [lo, hi] known to contain the answer, test the midpoint, and discard the half that can't contain it. Each step halves the interval, so it needs about log₂(range/ε) steps.

```python
lo, hi = 0.0, max(1.0, x)
g = (lo + hi) / 2
while abs(g*g - x) >= eps:
    if g*g < x: lo = g
    else: hi = g
    g = (lo + hi) / 2
```

?pretest To find a number between 1 and 1,000,000 by asking "higher or lower?", roughly how many questions do you need?
= About 20, because 2²⁰ ≈ 1,000,000 — each question halves the remaining range.

?recall What precondition does bisection search need, and why is it fast?
= The candidates must be ordered so a test tells you which half to discard. Halving each step gives O(log n) steps instead of O(n).

?apply The bisection code above uses `hi = max(1.0, x)`. Why not just `hi = x`?
= For 0 < x < 1, √x > x, so the answer would lie outside [0, x]. Using max(1, x) guarantees the interval contains √x.

# Floating-point numbers {#floating-point}
tags: numerics, representation
source: mit6100

Computers store reals in binary floating point (mantissa × 2^exponent). Many decimal fractions, such as 0.1, have no finite binary expansion, so they're stored as the nearest representable value. Arithmetic then accumulates tiny errors.

Consequence: never test floats with `==`; compare with a tolerance, e.g. `abs(a - b) < 1e-9` or `math.isclose(a, b)`.

?pretest In Python, does `0.1 + 0.2 == 0.3` evaluate to True?
= False. 0.1 and 0.2 can't be represented exactly in binary; the sum is 0.30000000000000004.

?recall Why can't 0.1 be stored exactly in a binary float?
= 1/10 has a factor of 5 in the denominator, so its binary expansion repeats forever (like 1/3 in decimal). It's rounded to the nearest representable value.

?apply How should a loop like `while x != 1.0: x += 0.1` be rewritten?
= Use a tolerance or an integer counter, e.g. `for i in range(10): x = i / 10`, or `while abs(x - 1.0) > 1e-9`. The `!=` version may never terminate.

# Mutability and aliasing {#aliasing}
tags: python, data
source: mit6100

In Python, variables are names bound to objects. **Mutable** objects (lists, dicts, sets) can change in place; **immutable** ones (ints, strings, tuples) can't. When two names refer to the same mutable object (an **alias**), a change through one name is visible through the other.

```python
a = [1, 2]
b = a          # alias, not a copy
b.append(3)    # a is now [1, 2, 3]
c = a[:]       # shallow copy
```

?pretest After `a = [1, 2]; b = a; b.append(3)`, what is `a`?
= [1, 2, 3] — `b` is another name for the same list object.

?recall What is aliasing, and when does it cause surprises?
= Two names bound to the same object. With mutable objects, mutating through one name changes what the other sees.

?apply Why is `def f(x, acc=[]): acc.append(x); return acc` a bug?
= The default list is created once, when the function is defined, and shared across calls, so it keeps growing. Use `acc=None` and create a new list inside.

# Recursion {#recursion}
tags: algorithms, functions
source: mit6100

A recursive function solves a problem by calling itself on a **smaller** instance of the same problem. It needs (1) one or more **base cases** that return directly, and (2) recursive cases that make progress toward a base case.

```python
def fact(n):
    if n <= 1:          # base case
        return 1
    return n * fact(n - 1)
```

Each call gets its own frame on the call stack, so very deep recursion can overflow the stack.

?pretest What happens if a recursive function has no base case?
= It keeps calling itself until the call stack overflows (RecursionError in Python).

?recall What two parts does every correct recursive definition need?
= A base case that is answered directly, and a recursive step that reduces the problem toward the base case.

?apply Write a recursive function that sums the digits of a non-negative integer.
= `def s(n): return n if n < 10 else n % 10 + s(n // 10)`

# Dictionaries and hashing {#dictionaries}
tags: data, python
source: mit6100
requires: aliasing

A Python `dict` maps keys to values. It's implemented as a **hash table**: hash(key) picks a bucket, so lookup, insertion and deletion take O(1) time on average, regardless of size. Keys must be **hashable**, which in practice means immutable (strings, numbers, tuples of immutables). Lists can't be keys.

?pretest Why can't a list be used as a dictionary key in Python?
= Lists are mutable; if a key changed after insertion its hash would change and the entry couldn't be found. Dict keys must be hashable/immutable.

?recall What's the average time to look up a key in a dict, and why?
= O(1): hashing the key jumps directly to its bucket instead of scanning entries.

?apply You need to count how often each word appears in a long text. Which structure, and roughly what cost?
= A dict (or `collections.Counter`) from word to count; one O(1) average update per word, so O(n) overall.

# Decomposition and abstraction {#abstraction}
tags: design
source: mit6100

**Decomposition** breaks a program into self-contained parts (functions, classes, modules). **Abstraction** hides how a part works behind a specification: inputs, outputs and assumptions. A good spec lets you use a function without reading its body, and lets the body change without breaking callers.

A function's **docstring** is its contract: what it assumes about inputs (preconditions) and what it guarantees about outputs (postconditions).

?recall How do decomposition and abstraction differ?
= Decomposition splits a problem into modules. Abstraction hides each module's implementation behind an interface/specification.

?explain Why does a clear specification make code easier to change?
= Callers depend only on the contract, so the implementation can be rewritten (faster, fixed) without touching them, as long as the contract still holds.

# Black-box vs glass-box testing {#testing}
group: testing-debugging
tags: testing
source: mit6100
requires: abstraction

**Black-box tests** are written from the specification alone, without looking at the code. They explore the input space: typical cases, boundaries (empty, 0, 1, very large), and special values.

**Glass-box tests** are written by reading the code. They try to exercise every branch and path, including loops run zero, one and many times. **Unit tests** check one function in isolation; **regression tests** re-run old tests after each change.

?recall What's the difference between black-box and glass-box testing?
= Black-box tests come from the spec (code unseen). Glass-box tests come from the code's structure (cover branches, loop edge cases).

?apply List black-box test inputs for `is_sorted(lst)`.
= Empty list, one element, already sorted, reverse sorted, duplicates, unsorted at only the last pair, negative numbers.

?compare Testing vs debugging — what's the goal of each?
= Testing tries to reveal that bugs exist by comparing behavior to the spec. Debugging locates and fixes the cause once a failure has been found.

# Exceptions and assertions {#exceptions}
group: testing-debugging
tags: python, errors
source: mit6100

An **exception** signals an error at run time; `try/except` lets the caller handle it instead of crashing. Raise exceptions for conditions a caller might reasonably recover from (bad input, missing file).

An **assertion** (`assert cond`) checks an internal assumption that should never be false if the program is correct. A failed assertion means a bug, so assertions are for defensive programming, not for validating user input.

?recall When do you raise an exception and when do you use an assertion?
= Exceptions: anticipated error conditions a caller may handle (bad input, I/O). Assertions: internal invariants that indicate a bug if violated.

?apply A function receives a user-typed age that might be negative. Assert or raise?
= Raise (e.g., ValueError). User input is expected to be wrong sometimes, and assertions can be disabled with `python -O`.

# Classes, objects and inheritance {#oop}
tags: oop, python
source: mit6100
requires: abstraction

A **class** defines a new type: data attributes plus methods that operate on them. Each **object** (instance) has its own attribute values. **Inheritance** lets a subclass reuse and extend a parent class; a subclass can **override** methods. Calling a method on an object runs the most specific definition (dynamic dispatch).

```python
class Animal:
    def speak(self): return "..."
class Dog(Animal):
    def speak(self): return "woof"   # overrides Animal.speak
```

?recall What does inheritance give you, and what is overriding?
= A subclass reuses the parent's attributes and methods and can add new ones. Overriding means redefining a parent method so the subclass behaves differently.

?explain Why does `self` appear as the first parameter of methods?
= Calling `obj.m(x)` is shorthand for `Class.m(obj, x)`. `self` is the instance the method operates on.

# Orders of growth {#orders-of-growth}
tags: complexity
source: mit6100

We measure efficiency by how the number of basic steps grows with input size n, ignoring constants and lower-order terms. Common classes, from fastest to slowest: O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ).

Rules of thumb: a loop over n items is O(n); nested loops over the same items are O(n²); halving the problem each step gives O(log n).

?pretest An algorithm takes 1 second for n = 1,000. If it is O(n²), roughly how long for n = 10,000?
= About 100 seconds: 10× the input means 10² = 100× the work.

?recall Order these from fastest to slowest growth: O(n²), O(log n), O(2ⁿ), O(n log n), O(1), O(n).
= O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ).

?apply What's the complexity of checking whether a list has duplicates using two nested loops? With a set?
= Nested loops: O(n²). With a set: O(n) on average (one O(1) membership check per element).

# Shell pipes and redirection {#shell-pipes}
tags: tools, shell
source: missing

Unix programs read from **stdin** and write to **stdout** (and errors to **stderr**). The shell can wire these together:

- `cmd > file` writes stdout to a file (`>>` appends)
- `cmd < file` reads stdin from a file
- `a | b` sends a's stdout into b's stdin
- `2>&1` sends stderr to wherever stdout goes

```sh
grep -i error app.log | sort | uniq -c | sort -rn | head
```

?recall What does the pipe operator `|` do?
= It connects the stdout of the left command to the stdin of the right command, so small tools can be composed.

?apply Count the number of distinct IP addresses in the first column of access.log.
= `cut -d' ' -f1 access.log | sort -u | wc -l` (or `awk '{print $1}' access.log | sort | uniq | wc -l`).

# Git's data model {#git-model}
tags: tools, version-control
source: missing

Git stores **snapshots**, not diffs. A **commit** records a snapshot of the tree, metadata, and pointer(s) to its parent commit(s), so history is a directed acyclic graph. **Branches** and `HEAD` are just movable references (names) pointing at commits. Objects are content-addressed by hash, so identical content is stored once.

Workflow: edit → `git add` (stage into the index) → `git commit` (record a snapshot).

?pretest Is a Git branch a copy of your files?
= No. A branch is just a lightweight pointer to a commit; making one is nearly free.

?recall What is a commit in Git's data model?
= A snapshot of the project tree plus metadata (author, message) and references to parent commit(s), identified by its hash.

?explain Why does Git have a staging area (index) between editing and committing?
= It lets you build up exactly what goes into the next snapshot — e.g., commit only some changed files or hunks — and keep commits focused.
