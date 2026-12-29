---
id: class-nand2tetris
title: Nand to Tetris: Building a Computer from First Principles
subject: My Classes
level: 2
track: My classes · Nand to Tetris · The Elements of Computing Systems (2nd ed.), chapters 1–12
description: Chapter by chapter through Nisan & Schocken's Nand to Tetris — gates and HDL, adders and the ALU, flip-flops and memory, Hack machine language, the Hack CPU, the assembler, the VM translator, the Jack language, the compiler, and the OS.
---

## Resources
- book | [Nisan & Schocken, The Elements of Computing Systems, 2nd ed. (MIT Press)](https://www.nand2tetris.org/book) | Nand to Tetris | book
- site | [nand2tetris.org: projects, tools and lecture slides](https://www.nand2tetris.org/) | Nand to Tetris | site
- part1 | [Nand to Tetris Part I (Coursera)](https://www.coursera.org/learn/build-a-computer) | Nand to Tetris | course
- part2 | [Nand to Tetris Part II (Coursera)](https://www.coursera.org/learn/nand2tetris2) | Nand to Tetris | course

# Boolean functions, truth tables and canonical form {#boolean-functions}
group: logic
tags: ch1, boolean-logic
source: book

A Boolean function maps n binary inputs to one binary output and is fully described by its truth table (2ⁿ rows). Any truth table can be written in **canonical (sum-of-products) form**: for each row whose output is 1, AND together the inputs (negating those that are 0), then OR all those terms. This proves AND, OR and NOT are enough to express every Boolean function.

?pretest How many different Boolean functions of two inputs exist?
= 16. A 2-input truth table has 4 rows, and each row's output can be 0 or 1, so 2⁴ = 16.

?apply Write Xor(a, b) in canonical form.
= Rows with output 1 are (a=0,b=1) and (a=1,b=0), so Xor = (¬a ∧ b) ∨ (a ∧ ¬b).

?explain Why does canonical form prove that {And, Or, Not} is complete?
= It gives a recipe that turns any truth table into an expression using only those three operators.

# Building gates from Nand {#nand-gates}
group: logic
tags: ch1, hdl
source: book
requires: boolean-functions

Project 1 builds Not, And, Or, Xor, Mux, DMux and their 16-bit and multi-way versions from Nand alone. Not(x) = Nand(x, x); And = Not(Nand); Or(a, b) = Nand(Not a, Not b). **Mux** picks a or b by sel: out = (a ∧ ¬sel) ∨ (b ∧ sel). **DMux** routes one input to a or b. Multi-bit versions (Not16, And16, Mux16) are the same gate repeated per bit; multi-way versions (Mux4Way16, Mux8Way16, DMux8Way) are trees of 2-way ones, using the selector bits level by level.

?recall Give Mux's behaviour in one line.
= If sel = 0, out = a; if sel = 1, out = b.

?apply How do you build Mux4Way16 from Mux16 chips?
= Two Mux16s choose with sel[0] between (a,b) and (c,d); a third Mux16 chooses between those results with sel[1].

?compare Mux vs DMux?
= Mux: many inputs → one output, chosen by sel. DMux: one input → one of many outputs, the others get 0.

# HDL: chips, interfaces and parts {#hdl}
tags: ch1, hdl
source: site

Chips are described in a simple **Hardware Description Language**. A chip has an interface (IN, OUT pins) and an implementation (PARTS) that wires lower-level chips together by name: `And(a=x, b=y, out=w);`. Buses are indexed `a[0..15]`, and sub-buses can be wired (`out[0..7]=low`). HDL is declarative: the order of parts doesn't matter, and an internal pin can fan out to many parts. You test chips in the hardware simulator against `.tst` scripts and `.cmp` files.

?recall What are the two parts of an HDL chip file?
= The interface (IN and OUT pins) and the implementation (PARTS: the lower-level chips and how they're wired).

?explain Why doesn't the order of PARTS statements matter?
= HDL describes a wiring diagram, not a sequence of steps; all the parts exist and compute at the same time.

# Binary addition: half adder, full adder, Add16 {#adders}
group: arithmetic
tags: ch2, arithmetic
source: book
requires: nand-gates

A **half adder** adds two bits: sum = Xor(a, b), carry = And(a, b). A **full adder** adds three bits (a, b, carry-in) and can be built from two half adders plus an Or for the carry. **Add16** chains 16 full adders (a ripple-carry adder), feeding each carry into the next bit; the final carry out is ignored, so overflow wraps around. **Inc16** adds 1.

?recall What are a half adder's sum and carry outputs?
= sum = a Xor b, carry = a And b.

?apply Build a full adder from two half adders.
= HA1 adds a and b → (s1, c1). HA2 adds s1 and c → (sum, c2). carry = c1 Or c2.

?explain What happens in Add16 when the result needs 17 bits?
= The 17th carry bit is dropped, so the result wraps modulo 2¹⁶. In two's complement that's overflow.

# Two's complement in the Hack platform {#twos-complement-hack}
group: arithmetic
tags: ch2, representation
source: book

Hack uses 16-bit **two's complement**: range −32768 … 32767; −x is 2¹⁶ − x; negating means flipping every bit and adding 1. The most significant bit is the sign. This lets one adder serve for both signed and unsigned values, and x − y is computed as x + (−y), which is why the ALU never needs a subtractor.

?pretest What is the largest positive 16-bit two's-complement number?
= 32767 (0111 1111 1111 1111).

?apply Represent −5 in 8-bit two's complement.
= 5 = 0000 0101 → flip → 1111 1010 → add 1 → 1111 1011.

# The Hack ALU {#hack-alu}
tags: ch2, alu
source: book
requires: adders, twos-complement-hack

The Hack ALU takes two 16-bit inputs x and y and six control bits applied in order: **zx** (zero x), **nx** (negate/flip x), **zy**, **ny**, **f** (1 → x+y, 0 → x&y), **no** (flip the output). It also outputs **zr** (out = 0) and **ng** (out < 0). The six bits select 18 useful functions, e.g. x−y is computed as !(!x + y): nx=1, f=1, no=1.

?recall What do the ALU control bits zx, nx, zy, ny, f, no do?
= zx/zy zero an input, nx/ny bitwise-negate it, f chooses add (1) or and (0), no negates the output.

?apply Which control bits make the ALU output the constant 0?
= zx=1, nx=0, zy=1, ny=0, f=1, no=0: zero both inputs and add them.

?explain How does the ALU compute x − y without a subtractor?
= Flip x (nx), add y (f=1), flip the result (no): !(!x + y) = x − y in two's complement.

# Combinational vs sequential logic and the DFF {#dff}
group: memory
tags: ch3, sequential
source: book

Combinational chips compute outputs from current inputs only. **Sequential** chips have state: their output depends on the past. Hack's one primitive sequential element is the **data flip-flop**: out(t) = in(t−1). A master clock divides time into discrete cycles, so feedback loops through a DFF become well-defined; everything else (registers, RAM, the counter) is built from DFFs plus combinational logic.

?recall What does a DFF do?
= It outputs at time t whatever its input was at time t−1: one cycle of delay, i.e. one bit of memory.

?explain Why do we need a clock?
= It discretizes time so signals have settled before state updates, letting us build feedback loops that are stable and predictable.

# Bit, Register and RAM {#registers-ram}
group: memory
tags: ch3, memory
source: book
requires: dff

A **Bit** is a DFF plus a Mux: if load=1 the DFF takes in, otherwise it keeps its own output. A **Register** is 16 Bits sharing load. **RAM8** has 8 registers; the address selects one using a DMux8Way (for load) and a Mux8Way16 (for output). Larger RAMs (RAM64, RAM512, RAM4K, RAM16K) stack smaller ones, splitting the address into high bits (which bank) and low bits (which register in it). Access time is the same for every address: "random access".

?recall How does a 1-bit register remember its value when load = 0?
= A Mux feeds the DFF's own output back into its input, so the value is re-stored every cycle.

?apply How is a 6-bit address used in RAM64?
= The top 3 bits pick one of eight RAM8s (via DMux8Way / Mux8Way16); the bottom 3 bits address a register inside it.

# The program counter {#program-counter}
group: memory
tags: ch3, memory
source: book
requires: registers-ram

The **PC** is a 16-bit register with three controls, in priority order: **reset** (out ← 0), **load** (out ← in, for jumps), **inc** (out ← out + 1), otherwise hold. It's built from a Register, Inc16 and a chain of Mux16s whose order encodes the priority.

?recall What are the PC's control bits and their priority?
= reset > load > inc; with none set, it keeps its value.

?explain Why does the CPU need load on the PC?
= To jump: load sets the next instruction address to a target instead of the next line.

# Hack machine language: A- and C-instructions {#hack-instructions}
group: machine-language
tags: ch4, machine-language
source: book

Hack has two instruction types. **A-instruction** `@value` loads a 15-bit constant or address into the A register (binary: 0 followed by 15 bits). **C-instruction** `dest=comp;jump` computes with the ALU, optionally stores the result in A, D and/or M, and optionally jumps (binary: `111a cccc ccdd djjj`). **M** always means RAM[A]. A typical pair: `@17` then `D=M` reads RAM[17] into D.

?recall What does M refer to in Hack assembly?
= The memory word whose address is currently in A: RAM[A].

?apply Write Hack assembly to set RAM[5] = RAM[3] + 1.
= `@3` · `D=M+1` · `@5` · `M=D`

?compare A-instruction vs C-instruction?
= A-instruction loads a constant/address into A. C-instruction computes dest = comp and may jump; it's the only one that uses the ALU.

# Jumps, branching and loops in Hack {#hack-jumps}
group: machine-language
tags: ch4, machine-language
source: book
requires: hack-instructions

A jump is a C-instruction whose jump field compares the ALU result with 0: JGT, JEQ, JGE, JLT, JNE, JLE, or unconditional JMP. The target address must first be put in A, usually via a label: `@LOOP` · `D;JGT`. Unconditional jumps are written `0;JMP`. Loops and if-statements are built from labels `(LOOP)` and conditional jumps; a program ends in an infinite loop `(END) @END 0;JMP`.

?apply Write Hack code that jumps to POSITIVE if RAM[0] > 0.
= `@0` · `D=M` · `@POSITIVE` · `D;JGT`

?explain Why do Hack programs end with an infinite loop?
= The CPU never stops fetching; an explicit loop keeps it from running into garbage memory.

# Memory-mapped I/O: screen and keyboard {#memory-mapped-io}
tags: ch4, io
source: book

Hack talks to devices through memory. The **screen** is 512 × 256 black-and-white pixels mapped to RAM starting at **16384** (SCREEN): 8192 words, 32 words per row, each bit one pixel (bit 0 is the leftmost of its 16). The **keyboard** is a single word at **24576** (KBD) holding the code of the key currently pressed, or 0.

?apply Which word and bit hold pixel (row r, column c)?
= Word SCREEN + 32·r + c/16 (integer division), bit c mod 16.

?recall Where is the keyboard mapped and what does it hold?
= RAM[24576] (KBD): the ASCII-like code of the key pressed now, 0 if none.

# The Hack CPU and computer {#hack-cpu}
tags: ch5, architecture
source: book
requires: hack-alu, program-counter, hack-instructions

The **CPU** contains the ALU, A and D registers and the PC. It decodes each instruction: if the top bit is 0 it loads A; otherwise the a-bit chooses A or M as the ALU's y input, the c-bits drive the ALU, the d-bits enable writes to A, D and writeM, and the j-bits plus zr/ng decide whether the PC loads A (jump) or increments. The **Computer** chip wires CPU, ROM32K (instruction memory) and Memory (RAM16K + Screen + Keyboard) together — a Harvard architecture with separate instruction and data memory.

?recall What decides whether the PC jumps?
= The instruction's j-bits combined with the ALU's zr and ng flags; if the condition holds, PC loads A.

?explain Why does the a-bit exist?
= It chooses whether the ALU's second operand is the A register itself or the memory word M = RAM[A].

# The assembler: symbols and two passes {#assembler}
tags: ch6, assembler
source: book
requires: hack-instructions

The assembler translates `.asm` to `.hack` binary. **Pass 1** walks the code and records each label `(XXX)` with the address of the next instruction. **Pass 2** translates: for `@symbol`, look it up; if it's new, it's a **variable**, allocated from RAM[16] upward. Predefined symbols: R0–R15 (0–15), SP=0, LCL=1, ARG=2, THIS=3, THAT=4, SCREEN=16384, KBD=24576. C-instructions translate field by field through lookup tables.

?recall What does pass 1 of the assembler do?
= Builds the symbol table entries for labels: each (LABEL) gets the ROM address of the instruction that follows it.

?apply Where does the first new variable symbol go?
= RAM[16]; each further new variable gets the next address.

?explain Why does the assembler need two passes?
= A label can be used (@LOOP) before it's defined, so all label addresses must be known before translation.

# The VM: stack arithmetic {#vm-stack}
group: vm
tags: ch7, vm
source: book

The Jack compiler targets a **stack-based virtual machine**. Arithmetic/logical commands pop operands and push the result: add, sub, neg, eq, gt, lt, and, or, not. True is −1 (all bits set), false is 0. SP (RAM[0]) points to the next free slot; the stack starts at RAM[256]. A two-tier design (compiler → VM code → assembly) means one compiler can target many machines and one VM translator serves many languages.

?apply Evaluate `push constant 7` · `push constant 8` · `sub` · `neg`.
= Stack: 7, 8 → sub gives 7 − 8 = −1 → neg gives 1.

?recall How are true and false represented in the Hack VM?
= true = −1 (0xFFFF), false = 0.

# VM memory segments {#vm-segments}
group: vm
tags: ch7, vm
source: book
requires: vm-stack

`push/pop segment i` moves data between the stack and eight segments: **argument**, **local**, **this**, **that** (base addresses in ARG, LCL, THIS, THAT; address = base + i); **constant** (push only, the value i); **static** (assembly variable `File.i`); **temp** (RAM[5–12]); **pointer** (pointer 0 = THIS, pointer 1 = THAT, used to set the this/that bases).

?apply What Hack address does `pop temp 3` write to?
= RAM[5 + 3] = RAM[8].

?recall What does `pop pointer 1` do?
= Pops the top of the stack into THAT (RAM[4]), so the `that` segment now starts at that address.

?explain Why does `static` translate to a symbol like Foo.3?
= The assembler then allocates a unique RAM variable for each file's statics, keeping files separate.

# VM program flow and function calls {#vm-functions}
group: vm
tags: ch8, vm
source: book
requires: vm-segments

Flow commands: `label`, `goto`, `if-goto` (pops; jumps if not false). Functions: `function f nVars` (push nVars zeros as locals), `call f nArgs`, `return`. **call** pushes the return address, LCL, ARG, THIS, THAT (a 5-word frame), sets ARG = SP − 5 − nArgs and LCL = SP, then jumps. **return** copies the return value to ARG[0], sets SP = ARG + 1, restores THAT, THIS, ARG, LCL from the frame and jumps to the return address. **Bootstrap**: SP = 256, then `call Sys.init`.

?recall What does `call f nArgs` push before jumping?
= Return address, LCL, ARG, THIS, THAT.

?apply After `call Math.multiply 2`, where does ARG point?
= To the first of the two arguments: ARG = SP − 5 − 2, computed after pushing the 5-word frame.

?explain Why does return save the return address into a temporary before restoring the segments?
= With 0 arguments, ARG[0] (where the return value goes) overlaps the saved return address, so writing the return value would overwrite it.

# The Jack language {#jack}
tags: ch9, jack
source: book

**Jack** is a simple object-based language. Programs are classes; each has `field` and `static` variables and subroutines: `constructor`, `function` (static) and `method` (operates on `this`). Statements: `let`, `do`, `if`, `while`, `return`. Types: int, char, boolean, class names (Array, String…). Jack has **no operator precedence** (use parentheses) and weak typing. The standard library (the OS) provides Math, String, Array, Output, Screen, Keyboard, Memory and Sys. Execution starts at `Main.main`.

?recall What three kinds of subroutine does Jack have?
= Constructors, functions (static) and methods (called on an object).

?pretest In Jack, what does `2 + 3 * 4` evaluate to?
= 20: Jack evaluates left to right with no precedence, so (2 + 3) × 4. Write 2 + (3 * 4) for 14.

# Tokenizing and the Jack grammar {#tokenizer}
group: compiler
tags: ch10, compiler
source: book
requires: jack

**Syntax analysis** has two stages. The **tokenizer** turns source text into tokens: keywords, symbols, integer constants, string constants and identifiers, skipping whitespace and comments. The **parser** checks the token stream against Jack's **grammar** (rules such as `whileStatement: 'while' '(' expression ')' '{' statements '}'`) and produces a parse tree (XML in project 10).

?recall Name the five Jack token types.
= keyword, symbol, integerConstant, stringConstant, identifier.

?compare Tokenizer vs parser?
= The tokenizer groups characters into tokens; the parser groups tokens into grammatical structures.

# Recursive-descent parsing {#recursive-descent}
group: compiler
tags: ch10, compiler
source: book
requires: tokenizer

The compilation engine has one routine per grammar rule — compileClass, compileWhile, compileExpression, compileTerm — and each calls the others as the rule demands. Jack's grammar is almost **LL(1)**: one token of lookahead decides what to parse next. The one exception is in `term`: after an identifier, the next token tells a variable `x`, an array entry `x[...]` and a subroutine call `x(...)`/`x.f(...)` apart.

?explain Why is it called recursive descent?
= Routines mirror grammar rules and call each other recursively, descending from class to statements to expressions to terms.

?apply How does compileTerm tell `foo`, `foo[i]` and `foo.bar()` apart?
= It looks one token past the identifier: `[` means an array, `(` or `.` means a call, anything else means a plain variable.

# Symbol tables and variable mapping {#symbol-tables}
group: compiler
tags: ch11, compiler
source: book
requires: recursive-descent, vm-segments

The code generator keeps two **symbol tables**: a class-level one (static, field) and a subroutine-level one (argument, local/var), reset for each subroutine. Each entry has a name, type, kind and running index. Kinds map to VM segments: static → static, field → this, argument → argument, var → local. In a **method**, argument 0 is `this`, so declared arguments start at index 1.

?recall Which VM segment does a Jack field variable map to?
= this (this i, once THIS points at the object).

?explain Why do method arguments start at index 1?
= The caller pushes the object first; it becomes argument 0 and is stored into pointer 0 to set THIS.

# Code generation: expressions, objects, arrays, control flow {#code-generation}
group: compiler
tags: ch11, compiler
source: book
requires: symbol-tables

Expressions compile to postfix: push the operands, then the operator (`*` and `/` become `call Math.multiply 2` / `Math.divide 2`). A **constructor** calls `Memory.alloc` with the number of fields and pops the result into pointer 0. A **method call** `obj.f(x)` pushes obj first. **Array access** `a[i]` pushes a + i, pops it into pointer 1 and reads `that 0`. **Strings** become `String.new` plus `appendChar` calls. `if` and `while` compile into labels with `not` + `if-goto` and `goto`.

?apply Compile `let x = y + 3;` where x and y are locals 0 and 1.
= `push local 1` · `push constant 3` · `add` · `pop local 0`

?apply Sketch the VM code for `while (cond) { s }`.
= `label L1` · (cond) · `not` · `if-goto L2` · (s) · `goto L1` · `label L2`

?explain How does a constructor return a new object?
= It calls Memory.alloc(nFields), stores the address in pointer 0 (THIS), initialises fields, then `push pointer 0` · `return`.

# The Jack OS: Math {#os-math}
group: os
tags: ch12, os
source: book

Hack has no hardware multiply or divide, so **Math** does them in software in O(n) for n-bit numbers. **multiply** is shift-and-add: for each set bit i of y, add x shifted left by i. **divide** recurses: q = divide(x, 2y); if x − 2qy < y return 2q, else 2q + 1. **sqrt** finds y bit by bit from the top: set bit j if (y + 2ʲ)² ≤ x (watching for overflow).

?explain Why is shift-and-add multiplication O(n) rather than O(value)?
= It does one add per bit of y (16 here), not one per unit of y.

?apply Compute 6 × 5 by shift-and-add.
= 5 = 101₂: add 6·1 (bit 0) + 6·4 (bit 2) = 6 + 24 = 30.

# The Jack OS: Memory and the heap {#os-memory}
group: os
tags: ch12, os
source: book

**Memory** manages the heap (RAM 2048–16383). A simple version bumps a pointer; the better version keeps a **free list** of blocks, each storing its size and the next free block. `alloc(size)` finds a block that fits (first-fit or best-fit), splits it, and returns the address after a size header. `deAlloc(o)` puts the block back on the list. Fragmentation can be reduced by merging (defragmenting) adjacent free blocks.

?recall Where is the Hack heap?
= RAM[2048] up to RAM[16383], just below the screen map.

?explain Why keep a size field just before each allocated block?
= So deAlloc knows how big the block is when returning it to the free list.

# The Jack OS: Screen, Output, Keyboard, String, Sys {#os-io}
group: os
tags: ch12, os
source: book
requires: memory-mapped-io

**Screen** sets pixels by read-modify-write of the right word and bit, draws lines with an integer stepping algorithm (only additions in the inner loop), and fills circles with horizontal lines. **Output** draws characters from 11×8 bitmaps. **Keyboard** polls KBD and builds `readLine`/`readInt`. **String** stores chars in an array with intValue/setInt conversions. **Sys.init** calls each OS class's init, then Main.main, then halts; Sys.wait is a calibrated busy loop.

?apply How does Screen.drawPixel(x, y) change one bit?
= address = 16384 + 32y + x/16; read the word, set or clear bit x mod 16 using a mask, write it back.

?recall What does Sys.init do?
= Initialises the OS classes (Memory, Math, Screen, Output, Keyboard…), calls Main.main, then halts.
