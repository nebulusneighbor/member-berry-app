---
id: class-os
title: Operating Systems: Three Easy Pieces
subject: My Classes
level: 3
track: My classes · Operating systems · OSTEP (Arpaci-Dusseau), virtualization, concurrency, persistence
description: Chapter by chapter through OSTEP — processes and the process API, limited direct execution, scheduling (MLFQ, proportional share, multiprocessor), address spaces, segmentation, free-space management, paging, TLBs, multi-level page tables, swapping and replacement; threads, locks, condition variables, semaphores and concurrency bugs; devices, disks, RAID, file systems, FFS, journaling, LFS, flash and distributed file systems.
---

## Resources
- ostep | [Arpaci-Dusseau, Operating Systems: Three Easy Pieces (free online)](https://pages.cs.wisc.edu/~remzi/OSTEP/) | OSTEP | book
- hw | [OSTEP homework simulators and code](https://github.com/remzi-arpacidusseau/ostep-homework) | OSTEP | site
- projects | [OSTEP projects (xv6 and Linux)](https://github.com/remzi-arpacidusseau/ostep-projects) | OSTEP | site

# The process and its machine state {#process}
group: processes
tags: virtualization, ch4
source: ostep

A **process** is a running program. Its machine state is its address space (code, heap, stack), registers (including the program counter and stack pointer) and I/O state such as open files. The OS virtualizes the CPU by **time sharing**: running one process, stopping it, running another. **Mechanisms** (how: context switch) are kept apart from **policies** (which one: the scheduler). Processes move between **running**, **ready** and **blocked**.

?recall What are the three basic process states and what moves a process between them?
= Running ↔ ready (scheduled / descheduled by the OS); running → blocked when it starts I/O; blocked → ready when the I/O completes.

?compare Mechanism vs policy?
= Mechanism is how something is done (the context switch); policy is the decision of what to do (which process runs next).

# The process API: fork, exec, wait {#process-api}
group: processes
tags: virtualization, ch5
source: ostep
requires: process

`fork()` creates a near-identical child; it returns 0 in the child and the child's PID in the parent. `exec()` replaces the current program with a new one (same process, new code and data). `wait()` blocks the parent until a child exits. Separating fork from exec lets the shell set things up in between — redirecting output (`close(1); open("out.txt")`) or building pipes — before the new program starts.

?pretest After fork(), which runs first, parent or child?
= It's not determined: the scheduler decides, so output order can vary unless the parent calls wait().

?explain Why are fork and exec separate calls?
= The shell can change the child's environment (redirect file descriptors, set up pipes) after fork and before exec, without the new program knowing.

?apply How does `ls > out.txt` work?
= The shell forks; the child closes stdout, opens out.txt (which takes descriptor 1), then execs ls, whose output goes to the file.

# Limited direct execution, traps and the context switch {#limited-direct-execution}
tags: virtualization, ch6
source: ostep
requires: process

Programs run directly on the CPU for speed, but with limits. **User mode** can't do privileged operations; a **system call** executes a **trap** instruction that jumps into the kernel through a **trap table** set up at boot, and **return-from-trap** goes back. To regain control from a program that never makes a call, the OS uses a **timer interrupt**. On a switch, the OS saves the current process's registers to its kernel stack / process structure and restores another's: a **context switch**.

?recall How does the OS get the CPU back from a process stuck in an infinite loop?
= A hardware timer interrupt fires periodically and runs the OS's interrupt handler, which can switch processes.

?explain Why can't a user program simply jump to any kernel address?
= Traps can only enter the kernel at handlers the OS registered in the trap table at boot, so user code can't pick arbitrary kernel entry points.

# Scheduling metrics: FIFO, SJF, STCF, Round Robin {#scheduling-basics}
group: scheduling
tags: virtualization, ch7
source: ostep
requires: limited-direct-execution

**Turnaround time** = completion − arrival; **response time** = first run − arrival. **FIFO** suffers the convoy effect behind long jobs. **SJF** minimizes average turnaround if all jobs arrive together; **STCF** (preemptive SJF) handles late arrivals. **Round Robin** runs each job for a time slice: great response time, poor turnaround. Overlapping I/O: treat each CPU burst as a job so another process runs while one waits on the disk.

?apply Jobs A (100s), B (10s), C (10s) arrive at t=0. Average turnaround under FIFO in order A, B, C vs SJF?
= FIFO: (100 + 110 + 120)/3 = 110s. SJF: (10 + 20 + 120)/3 = 50s.

?compare Round Robin vs STCF?
= RR optimizes response time (everyone gets a turn soon) at the cost of turnaround; STCF optimizes turnaround but long jobs wait.

# The multi-level feedback queue {#mlfq}
group: scheduling
tags: virtualization, ch8
source: ostep
requires: scheduling-basics

**MLFQ** learns job behaviour without knowing run times. Rules: (1) higher priority runs first; (2) equal priority uses RR; (3) new jobs start at the top; (4) once a job uses up its **allotment** at a level (whether or not it gave up the CPU in between), it moves down; (5) after a period S, **boost** all jobs to the top. Interactive jobs stay high; CPU-bound jobs sink. Accounting for total time used stops gaming by yielding just before the slice ends, and the boost prevents starvation.

?explain Why does MLFQ need the periodic priority boost?
= Without it, many interactive jobs could starve CPU-bound jobs forever, and a job that turns interactive would stay stuck at the bottom.

?explain How could a process game the original rule 4, and what fixes it?
= By issuing I/O just before its slice ends to keep its priority; charging the total allotment used at a level, regardless of yields, fixes it.

# Proportional share: lottery, stride and CFS {#proportional-share}
group: scheduling
tags: virtualization, ch9
source: ostep
requires: scheduling-basics

**Lottery scheduling** gives each job tickets; each slice the scheduler draws a random ticket, so a job's CPU share tends towards its ticket share. **Stride scheduling** is the deterministic version: each job's pass value grows by its stride (large number / tickets), and the lowest pass runs. Linux's **CFS** tracks each process's **vruntime**, runs the lowest (kept in a red-black tree), weights it by nice value, and picks slice length from sched_latency divided among runnable jobs, with a minimum granularity.

?compare Lottery vs stride scheduling?
= Lottery is random (fair only on average, but has no global state, so new jobs are easy to add); stride is exactly fair over each cycle but needs pass values.

?recall What does CFS run next?
= The runnable process with the smallest vruntime (kept in a red-black tree).

# Multiprocessor scheduling {#multiprocessor-scheduling}
group: scheduling
tags: virtualization, ch10
source: ostep
requires: mlfq

Multiple CPUs bring **cache coherence** (hardware bus snooping keeps caches consistent), the need for **synchronization** on shared scheduler state, and **cache affinity**: a process runs faster on the CPU whose cache already holds its data. **Single-queue** scheduling (SQMS) is simple but scales badly and loses affinity; **multi-queue** scheduling (MQMS) gives each CPU its own queue and scales well, but needs **migration** / work stealing to fix load imbalance.

?compare SQMS vs MQMS?
= SQMS: one shared queue, simple and balanced, but lock contention and poor affinity. MQMS: per-CPU queues, scalable and cache-friendly, but load can become imbalanced.

?recall What is cache affinity?
= A process tends to run faster on the CPU it last ran on, because that CPU's caches still hold its data.

# The address space and the memory API {#address-space}
group: memory-virtualization
tags: virtualization, ch13, ch14
source: ostep

Each process sees an **address space**: code at the bottom, the heap growing up, the stack growing down. Every address a program uses is **virtual**; the OS and hardware translate it. Goals: transparency, efficiency, protection. In C, stack memory is automatic; heap memory comes from `malloc` and must be `free`d. Common bugs: forgetting to allocate, buffer overflows, uninitialized reads, memory leaks, dangling pointers, double free. Under the hood, malloc asks the OS for memory via `brk`/`sbrk` or `mmap`.

?recall What virtualization goals does the OS have for memory?
= Transparency (programs can't tell), efficiency (time and space), protection/isolation between processes.

?apply What's wrong with `char *s = "hello"; char *t; strcpy(t, s);`?
= t was never allocated: strcpy writes through an uninitialized pointer (undefined behaviour, often a segfault).

# Base and bounds, and segmentation {#segmentation}
group: memory-virtualization
tags: virtualization, ch15, ch16
source: ostep
requires: address-space

**Dynamic relocation** with base and bounds registers: physical = virtual + base, and any address ≥ bounds raises a fault. This wastes the free space between heap and stack (**internal fragmentation**). **Segmentation** gives separate base/bounds pairs to code, heap and stack (the top address bits pick the segment), with a direction bit for the downward-growing stack and protection bits that allow sharing code. But variable-sized segments cause **external fragmentation** of physical memory.

?apply Base = 32 KB, bounds = 16 KB. What happens for virtual addresses 1 KB and 20 KB?
= 1 KB → physical 33 KB. 20 KB ≥ bounds → the hardware raises an exception (segmentation fault).

?compare Internal vs external fragmentation?
= Internal: wasted space inside an allocated unit (unused middle of an address space). External: free memory split into gaps too small to use, between allocations.

# Free-space management {#free-space}
group: memory-virtualization
tags: virtualization, ch17
source: ostep

An allocator keeps a **free list**, with a header before each allocated chunk storing its size (plus a magic number for checking). It **splits** free chunks to satisfy requests and **coalesces** neighbours on free. Policies: **best fit** (smallest that fits), **worst fit**, **first fit**, **next fit**. **Segregated lists** keep pools for common sizes (slab allocators); **buddy allocation** splits memory in powers of two so freed buddies merge easily, at the cost of internal fragmentation.

?explain Why does free(ptr) not need a size argument?
= The allocator stored the size in a header just before ptr, so free reads it there.

?compare Best fit vs first fit?
= Best fit searches the whole list for the tightest fit (less waste, slower, leaves tiny slivers); first fit takes the first that works (fast, may fragment the front of the list).

# Paging and page tables {#paging}
group: paging
tags: virtualization, ch18
source: ostep
requires: segmentation

**Paging** divides virtual memory into fixed-size **pages** and physical memory into **frames**, which removes external fragmentation. A virtual address splits into a **virtual page number (VPN)** and an **offset**; the per-process **page table** maps VPN → PFN. Each **PTE** holds the PFN plus valid, protection, present, dirty and reference bits. Linear page tables are huge (32-bit space, 4 KB pages, 4-byte PTEs → 4 MB per process) and every access needs an extra memory read.

?apply With 4 KB pages and a 32-bit address, how many bits are VPN and offset?
= Offset = 12 bits (2¹² = 4096); VPN = 20 bits.

?recall What does the dirty bit record?
= Whether the page has been written since it was brought into memory (so it must be written back before eviction).

# The TLB {#tlb}
group: paging
tags: virtualization, ch19
source: ostep
requires: paging

A **translation lookaside buffer** caches recent VPN → PFN translations in the MMU. On a hit, translation is fast; on a miss, the hardware (x86) or the OS (MIPS/RISC, software-managed) walks the page table and fills the TLB. TLBs work because of **spatial** and **temporal locality**. On a context switch the OS either flushes the TLB or tags entries with an **ASID**. Programs that touch more pages than the TLB covers suffer **TLB thrashing**.

?apply An array of 10 ints (4 bytes each) spans 3 pages with 16-byte pages. Scanning it once from the start of a page, how many TLB misses?
= 3: one per page touched; the rest of each page's accesses hit (hit rate 70%).

?explain What problem do ASIDs solve?
= Without them, translations from different processes collide, so the TLB must be flushed on every switch; ASIDs let entries from several processes coexist.

# Smaller page tables: multi-level and inverted {#multi-level-page-tables}
group: paging
tags: virtualization, ch20
source: ostep
requires: tlb

A **multi-level page table** splits the page table into page-sized pieces and uses a **page directory** to point only to the pieces in use; unused regions cost nothing. The cost is an extra memory access per level on a TLB miss (a time–space trade-off). x86-64 uses four or five levels. Alternatives: bigger pages (more internal fragmentation), hybrid paging + segmentation, and **inverted page tables** (one entry per physical frame, searched with a hash).

?explain Why do multi-level page tables save memory?
= Sparse address spaces leave most of the table empty; the directory simply marks those pages of the table invalid instead of storing them.

?compare What does a TLB miss cost with a two-level table vs a linear one?
= Two memory reads (directory, then PTE) instead of one, before the actual data access.

# Swapping and page faults {#swapping}
group: replacement
tags: virtualization, ch21
source: ostep
requires: multi-level-page-tables

To support address spaces larger than RAM, pages can live in **swap space** on disk. If a PTE's **present bit** is 0, the access raises a **page fault**; the OS handler finds the page on disk, picks a frame (evicting one if needed), issues the I/O, blocks the process, then updates the PTE and retries the instruction. A background **swap daemon** keeps free memory between low and high watermarks.

?compare TLB miss vs page fault?
= TLB miss: the translation isn't cached, but the page is in memory; a page table walk fixes it. Page fault: the page isn't in memory at all; the OS must load it from disk (thousands of times slower).

?recall What happens after the page-fault handler's disk read completes?
= The OS updates the PTE (present = 1, PFN), and the faulting instruction is retried.

# Page replacement policies {#page-replacement}
group: replacement
tags: virtualization, ch22
source: ostep
requires: swapping

**OPT** (Belady) evicts the page used furthest in the future: optimal but impossible, so it's a benchmark. **FIFO** and **Random** ignore usage; FIFO can show **Belady's anomaly** (more frames, more misses). **LRU** uses recency and does well with locality, but exact LRU is expensive, so the **clock algorithm** approximates it with use bits (and prefers clean pages). When working sets exceed memory, the system **thrashes**; admission control or an out-of-memory killer responds.

?apply References 0,1,2,0,1,3,0,3,1,2,1 with 3 frames under LRU: which page is evicted when 3 arrives?
= Page 2: the frames hold 0, 1, 2, and 2 was used least recently.

?explain How does the clock algorithm approximate LRU?
= A hand sweeps the frames; a page with use bit 1 gets a second chance (the bit is cleared), and the first page with use bit 0 is evicted.

# Threads and the Pthreads API {#threads}
group: concurrency
tags: concurrency, ch26, ch27
source: ostep
requires: process

A **thread** is an independent flow of execution sharing its process's address space, with its own registers and stack. Threads allow **parallelism** on multiple cores and avoid blocking the whole program on I/O. `pthread_create` starts a thread, `pthread_join` waits for one, and `pthread_mutex_lock/unlock` and `pthread_cond_wait/signal` synchronize them. Shared data updated without synchronization leads to a **race condition**: `counter = counter + 1` is a load, an add and a store, and the scheduler can interleave threads between them.

?explain Why can two threads each adding 1 to a shared counter a million times end with less than two million?
= The increment is three instructions; if a switch happens between load and store, one thread's update overwrites the other's.

?recall Define critical section.
= Code that accesses a shared resource and must not be executed by more than one thread at a time.

# Locks: hardware support and spinning vs sleeping {#locks}
group: concurrency
tags: concurrency, ch28
source: ostep
requires: threads

A lock gives **mutual exclusion**; also judge **fairness** and **performance**. Disabling interrupts only works on one CPU and trusts programs. Hardware atomics make real locks: **test-and-set**, **compare-and-swap**, **load-linked/store-conditional**, **fetch-and-add** (ticket locks give fairness). **Spin locks** waste CPU while waiting, especially on one core; better locks **yield** or put waiters to **sleep** in a queue (Solaris park/unpark, Linux **futex**), often spinning briefly first (**two-phase locks**).

?apply Write a spin lock using test-and-set.
= `while (TestAndSet(&lock->flag, 1) == 1) ; // spin` to acquire; `lock->flag = 0;` to release.

?explain Why does a ticket lock guarantee fairness while a test-and-set lock doesn't?
= Ticket locks serve threads in the order they took tickets (fetch-and-add); with test-and-set, whoever happens to win the race gets the lock, so a thread can starve.

# Condition variables {#condition-variables}
group: concurrency
tags: concurrency, ch30
source: ostep
requires: locks

A **condition variable** is a queue that threads wait on until some state changes. `wait(cv, mutex)` atomically releases the lock and sleeps, re-acquiring the lock before it returns; `signal` wakes one waiter. Always hold the lock when signalling, and always re-check the condition in a **while loop**, because with **Mesa semantics** the state may have changed by the time the woken thread runs. The bounded buffer needs two condition variables (empty and fill) so producers wake only consumers, and vice versa.

?explain Why use `while (count == 0) wait(...)` instead of `if`?
= Mesa semantics: another thread may consume the item between the signal and the wakeup, so the condition must be checked again.

?explain Why does the producer–consumer solution need two condition variables?
= With one, a consumer might wake another consumer instead of a producer, and everyone can end up asleep.

# Semaphores {#semaphores}
group: concurrency
tags: concurrency, ch31
source: ostep
requires: condition-variables

A **semaphore** is an integer with `sem_wait` (decrement, then sleep if negative) and `sem_post` (increment, wake one waiter). Initial value 1 makes a **binary semaphore** (lock); 0 makes it an ordering tool (a thread waits until another posts). The bounded buffer uses `empty` (= buffer size), `full` (= 0) and a mutex, with the mutex acquired *inside* the empty/full waits to avoid deadlock. Other patterns: reader–writer locks, the dining philosophers (break the cycle by having one philosopher grab forks in the opposite order).

?apply What initial value makes a semaphore that lets a parent wait for its child?
= 0: the parent calls sem_wait and sleeps until the child calls sem_post.

?explain In the semaphore bounded buffer, why must the mutex be taken after sem_wait(&empty)?
= If a producer holds the mutex while sleeping on empty, the consumer can't get the mutex to free a slot: deadlock.

# Concurrency bugs and deadlock {#concurrency-bugs}
group: concurrency
tags: concurrency, ch32
source: ostep
requires: semaphores

Most non-deadlock bugs are **atomicity violations** (a check and a use that should be atomic aren't) or **order violations** (A must happen before B but isn't enforced); fix them with locks and condition variables. **Deadlock** needs all four conditions: **mutual exclusion**, **hold-and-wait**, **no preemption** and **circular wait**. Prevention removes one, most commonly circular wait, by a **total lock order**; alternatives are trylock with back-off, lock-free data structures, scheduling to avoid it, or detect-and-recover.

?recall Name the four conditions for deadlock.
= Mutual exclusion, hold-and-wait, no preemption, circular wait.

?apply Two threads lock L1 then L2 and L2 then L1. Fix it.
= Impose a global order: both acquire L1 before L2 (e.g. order by lock address), so circular wait can't happen.

# Event-based concurrency {#event-based}
group: concurrency
tags: concurrency, ch33
source: ostep
requires: threads

An **event loop** waits for events (`select()` / `poll()` / epoll), then runs the matching handler, one at a time, so there are no locks within one CPU. A handler must never **block**, or the whole server stops; so I/O uses **asynchronous** interfaces (AIO) and state is carried across callbacks explicitly (**continuations**, "manual stack management"). Downsides: using several cores needs threads again, page faults still block, and the code gets harder to follow.

?compare Threads vs event-based concurrency?
= Threads: blocking code that's easy to read, but needs locks. Events: one handler at a time with no locks, but nothing may block and state is managed by hand.

?explain Why is blocking fatal in an event-based server?
= There's one thread running the loop; if a handler blocks on I/O, no other events are handled until it returns.

# I/O devices: polling, interrupts and DMA {#io-devices}
group: persistence-io
tags: persistence, ch36
source: ostep

A device exposes registers (status, command, data). The OS can **poll** (spin on status; wastes CPU on slow devices), use **interrupts** (sleep and let the device signal; good for slow devices, bad under very high rates, where **livelock** or interrupt **coalescing** come up), and **DMA** (a controller copies data between memory and device without the CPU). Devices are accessed by special I/O instructions or **memory-mapped I/O**. **Device drivers** hide device details behind generic interfaces, and are the largest part of kernel code.

?compare Polling vs interrupts?
= Polling is better for very fast devices (an interrupt costs more than a short wait); interrupts are better for slow ones, so the CPU can run other work.

?recall What does DMA do?
= A DMA engine moves data between memory and the device on its own, interrupting the CPU only when the transfer is done.

# Hard disks and disk scheduling {#hard-disks}
group: persistence-io
tags: persistence, ch37
source: ostep
requires: io-devices

Disk access time = **seek** + **rotation** + **transfer**. Random I/O is dominated by seek and rotation, so it is orders of magnitude slower than sequential I/O. Disks write whole 512-byte sectors atomically. Schedulers reorder requests: **SSTF** (nearest track; starvation risk), **elevator / SCAN / C-SCAN** (sweep across the disk), and **SPTF** (shortest positioning time, which accounts for rotation; done inside the drive).

?apply A disk spins at 10,000 RPM. What's the average rotational delay?
= One rotation takes 60 s / 10,000 = 6 ms; on average you wait half a rotation: 3 ms.

?explain Why is sequential I/O so much faster than random I/O on a hard disk?
= Random I/O pays a seek and rotational delay for each small request; sequential I/O pays them once, then transfers at full bandwidth.

# RAID {#raid}
group: persistence-io
tags: persistence, ch38
source: ostep
requires: hard-disks

**RAID** makes many disks look like one, faster and more reliable. **RAID-0** stripes blocks: full capacity and throughput, no redundancy. **RAID-1** mirrors: half the capacity, survives a disk failure, reads can go to either copy. **RAID-4** adds a parity disk (XOR), but the parity disk bottlenecks small random writes. **RAID-5** rotates parity across disks, which fixes that. A small write in RAID-4/5 costs four I/Os: read old data and old parity, write new data and new parity.

?compare RAID-4 vs RAID-5?
= Both use one disk's worth of XOR parity; RAID-4 puts it on a single disk (a bottleneck for random writes), RAID-5 rotates it across all disks.

?apply How is a lost block recovered in parity RAID?
= XOR the corresponding blocks on all surviving disks, parity included; the result is the missing block.

# Files, directories and links {#files-directories}
group: file-systems
tags: persistence, ch39
source: ostep

A **file** is an array of bytes named at the low level by an **inode number**; a **directory** maps human names to inode numbers. `open` returns a **file descriptor**; `read`/`write` move bytes; `lseek` sets the offset; `fsync` forces dirty data to disk. A **hard link** is another directory entry for the same inode (the inode keeps a reference count; `unlink` decrements it, and the file is freed at 0). A **symbolic link** is a separate file containing a path, and can dangle. `rename` is atomic, which is how editors save safely.

?compare Hard link vs symbolic link?
= Hard link: another name for the same inode; it can't cross file systems or point to directories, and the file survives while any link remains. Symbolic link: a small file holding a path; it can cross file systems and dangle.

?explain Why does an editor write a temp file, fsync it, then rename it over the original?
= rename is atomic, so after a crash you see either the whole old file or the whole new one, never a half-written mix.

# Implementing a file system: inodes and the on-disk layout {#vsfs}
group: file-systems
tags: persistence, ch40
source: ostep
requires: files-directories

A simple file system splits the disk into blocks: a **superblock** (file-system parameters), **inode and data bitmaps** (allocation), the **inode table** and the **data region**. An inode holds metadata (size, owner, permissions, times) and pointers: direct pointers, then **indirect** (and double/triple indirect) blocks for large files, since most files are small. Opening `/foo/bar` walks the path from the root inode, reading each directory's inode and data. Caching (the page cache) and write buffering make this fast.

?apply With 12 direct pointers, 4 KB blocks and 4-byte pointers, how large can a file be with one single-indirect block?
= (12 + 1024) × 4 KB = 4,144 KB ≈ 4 MB.

?recall What does reading /foo/bar require, starting from scratch?
= Read the root inode and its data to find foo, foo's inode and data to find bar, then bar's inode and its data blocks.

# FFS: locality-aware placement {#ffs}
group: file-systems
tags: persistence, ch41
source: ostep
requires: vsfs

The original Unix file system scattered blocks and inodes across the disk and slowed down as it aged. The **Fast File System** divides the disk into **cylinder groups** (block groups), each with its own superblock copy, bitmaps, inodes and data. It places a directory's files, and a file's inode with its data, in the same group, while spreading new directories across groups. Large files are chunked across groups so one file can't fill a group. FFS also introduced bigger blocks with **sub-blocks**, long file names and symbolic links.

?explain What is FFS's main placement idea?
= Keep related things together: files of the same directory, and each inode with its data, in the same cylinder group, to cut seeks.

?explain Why does FFS split large files across groups?
= Otherwise a big file fills its group, and the next related small files can't stay close to their directory.

# Crash consistency: fsck and journaling {#crash-consistency}
group: file-systems
tags: persistence, ch42
source: ostep
requires: vsfs

One append updates three structures (data bitmap, inode, data block); a crash part-way leaves them inconsistent. **fsck** scans the whole disk after a crash and fixes metadata, which is slow and can't recover lost data. **Journaling** (write-ahead logging) writes a transaction (TxB, the blocks, TxE) to the journal, then **checkpoints** them to their real places; on recovery, committed transactions are replayed. **Metadata (ordered) journaling** writes data blocks first, then journals only metadata, which saves bandwidth. ext3/ext4 and NTFS work this way.

?explain Why is TxE written only after the rest of the transaction is on disk?
= If the disk reordered writes, a valid-looking transaction could have garbage blocks; writing TxE last (with a barrier, or a checksum) means a complete commit block proves the transaction is whole.

?compare Data journaling vs ordered (metadata) journaling?
= Data journaling writes every block twice (journal, then home location). Ordered mode writes data in place first and journals only metadata, so pointers never point to garbage.

# Log-structured file systems {#lfs}
group: file-systems
tags: persistence, ch43
source: ostep
requires: crash-consistency

**LFS** buffers all updates in memory as a **segment** and writes it sequentially to free space, never overwriting in place, so writes run at near-full disk bandwidth. Because inodes move, an **inode map** (imap) finds them; pieces of the imap are written with each segment, and a fixed **checkpoint region** points to the latest imap pieces. Old versions become garbage, which a **cleaner** compacts using segment summary blocks to tell live blocks from dead ones.

?explain Why does LFS need an inode map?
= Inodes are written to new places on every update, so a level of indirection is needed to find each inode's current location.

?recall What does the LFS cleaner do?
= It reads partly-used segments, works out which blocks are still live, writes those into new segments, and frees the old ones.

# Flash SSDs {#ssd}
group: persistence-io
tags: persistence, ch44
source: ostep
requires: lfs

Flash is read and **programmed** in pages but **erased** only in much larger blocks, and each block wears out after a limited number of erase cycles. The **flash translation layer** (FTL) is log-structured: writes go to fresh pages, and a mapping table tracks logical → physical addresses. It does **garbage collection** (copy live pages, erase the block), **wear leveling** (spread erases evenly) and over-provisioning. Random writes cause **write amplification**. SSDs have no seek cost, so random reads are fast.

?explain Why are SSDs log-structured internally?
= Pages can't be overwritten without erasing a whole block, so it's cheaper to write new data to fresh pages and remap.

?recall What is write amplification?
= The ratio of bytes the flash actually writes (including garbage collection copies) to bytes the host asked to write.

# Data integrity and distributed file systems {#integrity-distributed}
group: persistence-io
tags: persistence, ch45, ch48, ch49
source: ostep
requires: raid

Disks also fail partially: **latent sector errors** (detected by the drive's ECC, fixed from redundancy) and silent **corruption**, caught by storing **checksums** with the data. Misdirected and lost writes are caught by storing physical IDs and write verification. **NFSv2** uses a **stateless** protocol with **idempotent** operations (requests name files by file handle and offset), so a server crash just means the client retries. **AFS** caches whole files at open and uses **callbacks** to invalidate, giving last-closer-wins semantics.

?explain Why does NFS make operations idempotent?
= Clients can't tell a lost request from a lost reply or a crashed server, so they simply retry; repeating an idempotent operation is harmless.

?compare NFS vs AFS caching?
= NFS caches blocks and checks freshness with GETATTR (there's a timeout window); AFS caches whole files and the server promises a callback when one changes.
