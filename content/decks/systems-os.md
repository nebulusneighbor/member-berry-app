---
id: systems-os
title: Computer Systems & Operating Systems
subject: Computer Science
level: 2
track: OSSU · Core systems
description: From NAND gates to processes, virtual memory, concurrency, file systems and networks — Nand2Tetris, OSTEP and Kurose & Ross.
---

## Resources
- n2t1 | [Nand to Tetris Part I](https://www.coursera.org/learn/build-a-computer) | OSSU · Core systems | course
- n2t2 | [Nand to Tetris Part II](https://www.coursera.org/learn/nand2tetris2) | OSSU · Core systems | course
- n2t | [nand2tetris.org (book + projects)](https://www.nand2tetris.org/) | OSSU · Core systems | site
- ostep | [Operating Systems: Three Easy Pieces (free book)](https://pages.cs.wisc.edu/~remzi/OSTEP/) | OSSU · Core systems | book
- ostep-guide | [OSSU OSTEP course page (homework, xv6 projects)](https://github.com/ossu/computer-science/blob/master/coursepages/ostep/README.md) | OSSU · Core systems | guide
- kurose | [Kurose & Ross: Computer Networking, a Top-Down Approach (lectures)](https://gaia.cs.umass.edu/kurose_ross/online_lectures.htm) | OSSU · Core systems | course

# NAND is universal {#nand-universal}
group: logic
tags: hardware, boolean-logic
source: n2t1

Every Boolean function can be built from NAND gates alone. NOT x = NAND(x, x). AND = NOT(NAND). OR(x, y) = NAND(NOT x, NOT y) by De Morgan's law. Since AND, OR and NOT can express any truth table, so can NAND. Nand2Tetris builds an entire computer from this one primitive.

?pretest Can you build an OR gate using only NAND gates?
= Yes: OR(x, y) = NAND(NAND(x, x), NAND(y, y)), which is NAND(NOT x, NOT y), by De Morgan.

?recall Why is NAND called a universal gate?
= NOT, AND and OR can all be built from NAND, and those three can express any Boolean function.

?apply Build NOT from NAND.
= NOT x = NAND(x, x).

# Two's complement {#twos-complement}
tags: hardware, representation
source: n2t1

Signed integers are stored in **two's complement**. In n bits, a negative number −x is represented as 2ⁿ − x. To negate, flip all bits and add 1. The top bit acts as the sign. The range is −2ⁿ⁻¹ … 2ⁿ⁻¹ − 1, and the same adder hardware works for signed and unsigned addition. Subtraction is just a − b = a + (−b).

?pretest In 4-bit two's complement, what is 1111?
= −1. (Flip → 0000, add 1 → 0001, so 1111 is −1.)

?recall How do you negate a number in two's complement?
= Invert all bits, then add 1.

?explain Why do hardware designers like two's complement?
= Addition and subtraction use the same ordinary binary adder for signed and unsigned values, and there's only one representation of zero.

# Fetch-decode-execute and the stored-program computer {#fetch-execute}
tags: hardware, architecture
source: n2t1

In a **stored-program (von Neumann) computer**, instructions and data both live in memory. The CPU loops: **fetch** the instruction at the program counter (PC), **decode** it, **execute** it (ALU operation, memory read/write), then update the PC — to PC+1, or to a jump target. Registers hold values the CPU is working on right now.

?recall Describe the CPU's basic cycle.
= Fetch the instruction at PC → decode it → execute (ALU/memory) → update PC (next instruction, or jump target) → repeat.

?explain What makes a computer "stored-program"?
= Programs are data in memory, so the same hardware runs any program simply by loading different instructions.

# Stack-based virtual machines {#stack-vm}
tags: compilers, vm
source: n2t2
requires: fetch-execute

Nand2Tetris Part II compiles high-level code to an intermediate **stack VM** (like the JVM or CPython bytecode). Operations pop their operands from a stack and push results: `push 2; push 3; add` leaves 5 on the stack. Function calls push a frame with the return address and saved state. A separate VM translator then maps each VM command to machine instructions.

?pretest Why might a compiler target an intermediate virtual machine instead of machine code directly?
= It splits the work: one front end per language and one back end per hardware platform, connected through a common VM language.

?recall Evaluate the VM program: push 7, push 2, sub, push 3, add.
= 7 − 2 = 5, then 5 + 3 = 8.

# The compiler pipeline {#compiler-pipeline}
tags: compilers
source: n2t2
requires: stack-vm

A compiler turns source text into executable code in stages:
1. **Lexing (tokenizing)**: characters → tokens (keywords, identifiers, symbols).
2. **Parsing**: tokens → a parse tree / abstract syntax tree (AST), according to a grammar.
3. **Semantic analysis**: symbol tables, scopes, types.
4. **Code generation**: AST → target code (e.g., VM code), often with optimization.

?recall What are the main stages of a compiler, in order?
= Lexing → parsing to an AST → semantic analysis (symbols, types) → code generation (and optimization).

?apply A missing semicolon is reported. Which stage most likely caught it?
= The parser: the token stream doesn't match the grammar.

# The process abstraction {#process}
group: execution-units
tags: os, virtualization
source: ostep

A **process** is a running program: its address space (code, heap, stack), its registers (including PC and stack pointer), and OS state such as open files. The OS **virtualizes the CPU** by time-sharing it among processes, giving each the illusion of its own CPU. Process states: running, ready, blocked. On Unix, `fork()` creates a copy of the calling process, `exec()` replaces its program, and `wait()` waits for a child to finish.

?pretest After `fork()` succeeds, how many processes are running that code, and how do they tell themselves apart?
= Two. `fork()` returns 0 in the child and the child's PID in the parent.

?recall What does a process consist of?
= An address space (code, data, heap, stack), CPU register state (PC, SP, …), and OS bookkeeping (PID, open files, state).

?explain Why does Unix split process creation into fork() and exec()?
= Between fork and exec, the child can set up its environment (redirect file descriptors, change directory) before running the new program. That's how shells implement `>` and `|`.

# Processes vs threads {#process-vs-thread}
group: execution-units
tags: os, concurrency
source: ostep
requires: process

A **thread** is an independent flow of execution inside a process. Threads in a process **share** the address space (heap, globals, code) and open files, but each has its **own** registers, PC and stack. Switching between threads is cheaper than between processes, and sharing memory makes communication easy — and makes data races possible.

?recall What do threads in the same process share, and what does each have privately?
= Shared: address space (code, heap, globals) and open files. Private: registers, program counter and stack.

?compare When would you use multiple processes instead of multiple threads?
= When you want isolation (a crash or bug in one can't corrupt the other's memory), separate privileges, or to run separate programs. Threads suit tightly coupled work on shared data.

# Limited direct execution {#limited-direct-execution}
tags: os, virtualization
source: ostep
requires: process

For speed, the OS lets user programs run **directly** on the CPU, but with limits. The CPU has **user mode** and **kernel mode**. Privileged operations (I/O, changing page tables) require a **system call**: a `trap` instruction jumps into the kernel at addresses set up at boot in a trap table. To take the CPU back, the OS relies on a **timer interrupt** that periodically hands control to the kernel, which can then **context switch** (save one process's registers, restore another's).

?pretest How does the OS regain control from a program stuck in an infinite loop?
= A hardware timer interrupt periodically switches the CPU to kernel mode and runs the OS, which can then schedule another process.

?recall What is a system call, mechanically?
= A trap instruction that switches to kernel mode and jumps to a pre-registered kernel handler. The kernel does the privileged work, then returns to user mode.

?recall What happens during a context switch?
= The kernel saves the current process's registers (PC, SP, general registers) and restores another process's saved registers, so it resumes where it left off.

# CPU scheduling metrics and policies {#scheduling}
group: scheduling
tags: os, scheduling
source: ostep
requires: limited-direct-execution

Two key metrics: **turnaround time** (completion − arrival) and **response time** (first run − arrival).

- **FIFO**: simple, but short jobs get stuck behind long ones (convoy effect).
- **SJF / STCF** (shortest job / shortest time-to-completion first): optimal for average turnaround, but needs job lengths ahead of time, and long jobs can starve.
- **Round robin**: run each job for a time slice in turn. Great response time, poor turnaround. Slice length trades responsiveness against context-switch overhead.

?pretest Jobs A (100s), B (10s) and C (10s) all arrive at time 0. Which order minimizes average turnaround time?
= Shortest first: B, C, A. Turnarounds 10, 20, 120 → average 50s (vs 110s for A, B, C).

?recall Which metric does round robin optimize, and which does it hurt?
= It's good for response time and bad for turnaround time, because it stretches every job out.

?compare STCF vs round robin.
= STCF minimizes average turnaround but needs job lengths and can starve long jobs. RR gives fast response and fairness but poor turnaround.

# Multi-level feedback queue (MLFQ) {#mlfq}
group: scheduling
tags: os, scheduling
source: ostep
requires: scheduling

MLFQ approximates SJF without knowing job lengths by **learning from behavior**. Several queues have different priorities. Higher-priority jobs run first, and equal-priority jobs share via round robin. New jobs start at the top. A job that uses up its time allotment moves **down**, so CPU-bound jobs sink and interactive jobs stay high. A periodic **priority boost** moves everyone back to the top, which prevents starvation and adapts to jobs that change behavior.

?recall How does MLFQ approximate shortest-job-first without knowing job lengths?
= It observes behavior: jobs that use their whole allotment get demoted, so short and interactive jobs stay at high priority and finish first.

?explain Why does MLFQ need a periodic priority boost?
= Without it, long-running jobs at the bottom could starve forever, and a job that becomes interactive would never move back up.

# Virtual memory and address translation {#virtual-memory}
group: memory
tags: os, memory
source: ostep
requires: process

Each process sees a private **virtual address space**. On every memory access, hardware (the MMU) translates virtual addresses to physical addresses, using OS-managed structures. Goals: **transparency** (programs don't notice), **efficiency**, and **protection/isolation** (one process can't touch another's memory). Early schemes used base and bounds or segmentation; modern systems use **paging**.

?pretest Two processes both print the address of a local variable and get the same number. Are they using the same physical memory?
= No (in general). These are virtual addresses; each process's page table maps them to different physical frames.

?recall What three goals does virtual memory serve?
= Transparency (programs see a simple private address space), efficiency, and protection/isolation between processes.

# Paging and the TLB {#tlb}
group: memory
tags: os, memory, hardware
source: ostep
requires: virtual-memory

**Paging** splits virtual memory into fixed-size pages (e.g., 4 KB) and physical memory into frames. A virtual address = (virtual page number, offset). The **page table** maps page number → frame number. A naive page table lookup would add a memory access to every access, so the CPU caches recent translations in the **TLB** (translation lookaside buffer). TLBs work because of locality. Multi-level page tables save space for sparse address spaces. A **page fault** occurs when the page isn't in memory; the OS loads it from disk (swap).

?pretest With 4 KB pages, how many bits of a virtual address are the page offset?
= 12 bits, since 2¹² = 4096.

?recall What does the TLB cache, and why does it work well?
= Recent virtual-page → physical-frame translations. Programs show temporal and spatial locality, so most accesses hit translations used recently.

?compare TLB miss vs page fault.
= TLB miss: the translation isn't cached, so the page table is walked (the page is still in RAM, cheap-ish). Page fault: the page isn't in physical memory at all, so the OS must bring it in from disk (very slow).

# Race conditions and locks {#locks}
group: concurrency
tags: os, concurrency
source: ostep
requires: process-vs-thread

A **race condition** happens when the result depends on how threads interleave. `counter++` is really load → add → store, so two threads can both load the old value and lose an update. Code that touches shared data is a **critical section**, and it needs **mutual exclusion**. A **lock** (mutex) ensures only one thread runs the critical section at a time. Locks are built with atomic hardware instructions such as test-and-set or compare-and-swap.

?pretest Two threads each run `counter++` one million times on a shared counter starting at 0. Is the final value always 2,000,000?
= No. The increments are load-add-store sequences that can interleave and lose updates, so the result is often lower.

?recall What is a critical section, and what property must it have?
= Code that accesses shared state. It needs mutual exclusion: at most one thread inside at a time.

?explain Why can't a lock be built correctly from ordinary loads and stores (without special hardware support, in general)?
= Checking "is it free?" and setting "now it's mine" are separate steps that another thread can interleave between. Atomic instructions like test-and-set do both indivisibly.

# Condition variables {#condition-variables}
group: concurrency
tags: os, concurrency
source: ostep
requires: locks

A **condition variable** lets a thread sleep until some condition on shared state becomes true, instead of busy-waiting. `wait(cv, mutex)` atomically releases the mutex and sleeps, then reacquires the mutex before returning. `signal(cv)` wakes a waiting thread. Always re-check the condition in a **while loop**: wakeups can be spurious, and by the time the woken thread runs, the state may have changed again. Classic use: the producer/consumer bounded buffer.

?recall Why must you call wait() inside a while loop rather than an if?
= When the thread wakes up, the condition might no longer hold (another thread got there first, or the wakeup was spurious), so it must re-check before proceeding.

?compare Lock vs condition variable.
= A lock provides mutual exclusion. A condition variable provides ordering/waiting: sleep until a condition on the protected state becomes true. They're used together.

# Deadlock {#deadlock}
group: concurrency
tags: os, concurrency
source: ostep
requires: locks

**Deadlock** is a set of threads, each waiting for a resource another one holds, so none can proceed. Four conditions must **all** hold: **mutual exclusion**, **hold-and-wait**, **no preemption**, and **circular wait**. Prevent deadlock by breaking one of them. The most practical fix is a global **lock ordering**, which breaks circular wait.

?pretest Thread 1 locks A then B; thread 2 locks B then A. What can go wrong?
= Deadlock: T1 holds A waiting for B while T2 holds B waiting for A.

?recall What are the four necessary conditions for deadlock?
= Mutual exclusion, hold-and-wait, no preemption, circular wait.

?apply How would you fix the A/B lock example?
= Make every thread acquire locks in the same global order (always A before B), which removes circular wait.

# Inodes and file system structure {#inodes}
group: storage
tags: os, file-systems
source: ostep

A Unix file system stores each file's metadata in an **inode**: size, owner, permissions, timestamps, and pointers to data blocks (direct, plus indirect blocks for large files). The file's **name** is not in the inode. A **directory** is a file mapping names to inode numbers. A **hard link** is another name for the same inode. A file's data is freed only when its link count (and open count) drops to zero.

?pretest Where is a file's name stored in a Unix file system?
= In its parent directory's entries (name → inode number), not in the inode itself.

?recall What does an inode contain?
= File metadata (type, size, permissions, owner, timestamps, link count) and pointers to the file's data blocks.

?compare Hard link vs symbolic link.
= A hard link is another directory entry pointing to the same inode. A symlink is a separate file whose contents are a path, and it can dangle if the target is removed.

# Crash consistency and journaling {#journaling}
group: storage
tags: os, file-systems, reliability
source: ostep
requires: inodes

One file operation, such as appending a block, updates several on-disk structures: the data block, the inode and the allocation bitmap. A crash between writes leaves them inconsistent. **fsck** scans the whole disk after a crash to repair it (slow). **Journaling** (write-ahead logging) first writes the intended updates to a log and commits them; only then does it write them to their final locations (checkpoint). After a crash, committed transactions are replayed. **Metadata journaling** logs only metadata, and writes data blocks first.

?recall How does journaling make a file system crash-consistent?
= Updates are first written to a log and marked committed, then applied in place. After a crash, committed log entries are replayed and uncommitted ones are discarded.

?explain Why is fsck alone a poor solution on large disks?
= It must scan all metadata on the disk after every crash, which takes time proportional to disk size, and it can't always know what the correct state was.

# Protocol layering {#layering}
group: networking
tags: networks
source: kurose

The Internet stack splits networking into layers, each using the service of the layer below: **application** (HTTP, DNS) → **transport** (TCP, UDP; process-to-process) → **network** (IP; host-to-host routing) → **link** (Ethernet, Wi-Fi; one hop) → **physical**. Each layer adds its own header (**encapsulation**). Routers work up to the network layer; end hosts implement all layers.

?recall Name the five Internet layers, top to bottom, with one example each.
= Application (HTTP), transport (TCP), network (IP), link (Ethernet/Wi-Fi), physical (signals on wire/radio).

?explain What is encapsulation?
= Each layer wraps the data from the layer above with its own header, e.g. an HTTP message inside a TCP segment inside an IP datagram inside an Ethernet frame.

# TCP vs UDP {#tcp-vs-udp}
group: networking
tags: networks, transport
source: kurose
requires: layering

**UDP** is connectionless with best-effort delivery: no handshake, no ordering, no retransmission, just ports and a checksum. It's low overhead and low latency. **TCP** is connection-oriented (3-way handshake) and provides **reliable, in-order byte streams** using sequence numbers, ACKs and retransmission. It adds **flow control** (don't overrun the receiver) and **congestion control** (don't overrun the network).

?pretest A video call drops a packet. Should the protocol stop and resend it before showing more video?
= Usually not. A late frame is useless, which is why real-time media often runs over UDP-based protocols and tolerates loss.

?recall What does TCP provide that UDP doesn't?
= Connection setup, reliable in-order delivery (sequence numbers, ACKs, retransmission), flow control and congestion control.

?compare Flow control vs congestion control.
= Flow control protects the receiver's buffer (receiver window). Congestion control protects the network, adjusting the sending rate based on signs of congestion such as loss or delay.
