---
id: class-llm
title: Build a Large Language Model (From Scratch)
subject: My Classes
level: 4
track: My classes · LLM from scratch · Raschka (Manning, 2024), chapters 1–7 and appendices
description: Chapter by chapter through Sebastian Raschka's Build a Large Language Model (From Scratch) — tokenization and BPE, data loaders, embeddings, self-attention, causal and multi-head attention, the GPT architecture, pretraining and decoding, loading GPT-2 weights, classification fine-tuning, instruction fine-tuning and evaluation, plus PyTorch basics and LoRA.
---

## Resources
- book | [Raschka, Build a Large Language Model (From Scratch) (Manning)](https://www.manning.com/books/build-a-large-language-model-from-scratch) | LLM from scratch | book
- code | [rasbt/LLMs-from-scratch: the book's code and notebooks](https://github.com/rasbt/LLMs-from-scratch) | LLM from scratch | site
- gpt2 | [Radford et al., Language Models are Unsupervised Multitask Learners (GPT-2)](https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf) | LLM from scratch | paper
- attn | [Vaswani et al., Attention Is All You Need](https://arxiv.org/abs/1706.03762) | LLM from scratch | paper
- lora | [Hu et al., LoRA: Low-Rank Adaptation of Large Language Models](https://arxiv.org/abs/2106.09685) | LLM from scratch | paper

# The three stages of building an LLM {#llm-stages}
tags: ch1, overview
source: book

The book builds an LLM in three stages: (1) **implement** the architecture and the data pipeline; (2) **pretrain** it on unlabelled text with next-token prediction (self-supervised: the labels are just the next words); (3) **fine-tune** it, either for **classification** (e.g. spam) or to **follow instructions**. GPT models are **decoder-only** transformers that generate text **autoregressively**, one token at a time, each new token fed back as input. Abilities like translation emerge from pretraining on enough text.

?recall Why is pretraining called self-supervised?
= The labels come from the text itself: the target for each position is simply the next token, so no human labelling is needed.

?compare Pretraining vs fine-tuning?
= Pretraining learns general language from huge unlabelled corpora (expensive). Fine-tuning adapts the pretrained model to a task with a much smaller labelled dataset.

# Tokenizing text and building a vocabulary {#tokenization}
group: data
tags: ch2, tokenization
source: book

A tokenizer splits text into **tokens** (words, punctuation, sub-words) and maps each to an integer **token ID** through a **vocabulary**. A simple tokenizer splits on whitespace and punctuation with a regular expression; `encode` maps text → IDs and `decode` maps them back. Words that aren't in the vocabulary need handling: special tokens like `<|unk|>` and `<|endoftext|>`, the latter separating unrelated documents during training.

?recall What does `<|endoftext|>` do in GPT training data?
= It marks the boundary between unrelated documents that are concatenated into one training stream.

?apply A word-level tokenizer meets a word it never saw. What are its options?
= Fail, or map it to a special `<|unk|>` token (losing the information). Sub-word BPE avoids this.

# Byte pair encoding {#bpe}
group: data
tags: ch2, tokenization
source: book
requires: tokenization

**BPE** starts from single characters (bytes) and repeatedly merges the most frequent adjacent pair into a new token, building a vocabulary of sub-words. Any word can then be split into known pieces, so there are no unknown tokens: `someunknownPlace` becomes several sub-word tokens. GPT-2's BPE vocabulary (used via `tiktoken`) has **50,257** tokens, the last being `<|endoftext|>`.

?recall How big is GPT-2's BPE vocabulary?
= 50,257 tokens.

?explain Why doesn't a BPE tokenizer need an `<|unk|>` token?
= Any string can be broken down to individual characters or bytes, which are all in the vocabulary, so every word has an encoding.

# Sliding-window input–target pairs {#data-sampling}
group: data
tags: ch2, data-loading
source: book
requires: bpe

Training examples come from a **sliding window** over the token stream. Each input is `max_length` tokens (the context length); the target is the same window **shifted by one token**, so the model learns to predict token t+1 from tokens 1…t at every position at once. `stride` sets how far the window moves between samples (stride = max_length gives no overlap). A PyTorch `Dataset` + `DataLoader` serve these as batches of shape (batch, max_length).

?apply Tokens [10, 20, 30, 40, 50], max_length 4. What are the input and target?
= Input [10, 20, 30, 40], target [20, 30, 40, 50].

?explain Why choose stride equal to max_length?
= Windows don't overlap, so each token appears once per epoch: less overfitting from repeated text.

# Token and positional embeddings {#embeddings}
group: data
tags: ch2, embeddings
source: book
requires: data-sampling

An **embedding layer** is a lookup table: a weight matrix of shape (vocab_size, emb_dim) whose row i is token i's vector, trained by backprop (equivalent to a one-hot vector times a linear layer, but efficient). Self-attention is order-blind, so GPT adds a learned **absolute positional embedding** (shape (context_length, emb_dim)) to each token embedding. GPT-2 small uses 768-dimensional embeddings.

?recall What shape is GPT-2 small's token embedding matrix?
= 50,257 × 768.

?explain Why are positional embeddings needed?
= Attention treats its input as a set; without position information, "dog bites man" and "man bites dog" would look the same.

# Simplified self-attention {#self-attention-simple}
group: attention
tags: ch3, attention
source: book
requires: embeddings

Self-attention builds a **context vector** for each token as a weighted sum of all input vectors. Simplest version: the **attention scores** are dot products between the query token's vector and every input vector; **softmax** turns them into **attention weights** that sum to 1; the context vector is the weighted sum. In matrix form: weights = softmax(X Xᵀ), context = weights · X.

?recall What are the three steps of simplified self-attention?
= Score (dot products between token vectors), normalize (softmax over each row), sum (context = weights × inputs).

?explain Why apply softmax to the scores?
= It makes the weights positive and sum to 1, so the context is a weighted average and training is stable.

# Self-attention with trainable weights {#scaled-dot-product}
group: attention
tags: ch3, attention
source: book
requires: self-attention-simple

Real attention projects each input into a **query**, **key** and **value** with trainable matrices W_q, W_k, W_v. Scores are Q Kᵀ, scaled by **1/√d_k** before softmax, and the context is weights · V. Scaling stops large dot products in high dimensions from pushing softmax into regions with tiny gradients. In PyTorch, the matrices are `nn.Linear(d_in, d_out, bias=False)` layers.

?recall Write scaled dot-product attention.
= softmax(Q Kᵀ / √d_k) · V

?explain Why divide by √d_k?
= Dot products grow with dimension; large scores saturate softmax (almost one-hot), making gradients vanish. Scaling keeps their variance about 1.

?compare What do queries, keys and values each do?
= The query asks "what am I looking for", keys say "what do I contain" (matched against queries), values are what's actually passed on, weighted.

# Causal attention and dropout {#causal-attention}
group: attention
tags: ch3, attention
source: book
requires: scaled-dot-product

A GPT must not see future tokens when predicting the next one. **Causal (masked) attention** sets the scores above the diagonal to **−∞** before softmax, so those weights become exactly 0 and each row still sums to 1. (Zeroing after softmax would need renormalizing.) **Dropout** on the attention weights randomly zeroes some during training and rescales the rest by 1/(1−p), reducing overfitting. Masks are stored with `register_buffer` so they move with the model to the GPU.

?explain Why mask with −∞ before softmax instead of zeroing weights after?
= exp(−∞) = 0, so the masked positions vanish and softmax still normalizes the remaining ones to sum to 1 in one step.

?apply With 4 tokens, which positions can token 2 (0-indexed) attend to?
= Tokens 0, 1 and 2: itself and the earlier ones.

# Multi-head attention {#multi-head}
group: attention
tags: ch3, attention
source: book
requires: causal-attention

**Multi-head attention** runs several attention heads in parallel, each with its own Q, K, V projections, so different heads can track different relationships. The efficient version uses one big projection of size d_out, **reshapes** it into (batch, heads, tokens, head_dim) with head_dim = d_out / num_heads, computes all heads in one batched matmul, then concatenates and applies an **output projection**. GPT-2 small: 12 heads of 64 dimensions = 768.

?apply GPT-2 small has d_model 768 and 12 heads. What is head_dim?
= 768 / 12 = 64.

?explain Why use one large projection and split it, rather than separate small layers per head?
= It's mathematically the same but runs as a few big matrix multiplications, which is much faster on a GPU.

# The GPT-2 configuration and architecture {#gpt-architecture}
group: gpt
tags: ch4, architecture
source: book
requires: multi-head

GPT-2 small (124M): vocab 50,257; context length 1,024; embedding dimension 768; **12 transformer blocks**; 12 heads; dropout; `qkv_bias` false. Data flow: token IDs → token + positional embeddings → dropout → 12 blocks → final **LayerNorm** → linear **output head** (768 → 50,257) giving **logits** for the next token at every position.

?recall What does the GPT model output for an input of shape (batch, tokens)?
= Logits of shape (batch, tokens, vocab_size): next-token scores at every position.

?recall What are GPT-2 small's main hyperparameters?
= 12 layers, 12 heads, 768-dim embeddings, context 1,024, vocab 50,257: about 124M parameters.

# Layer normalization {#layer-norm}
group: gpt
tags: ch4, architecture
source: book
requires: gpt-architecture

**LayerNorm** normalizes each token's vector over its features to mean 0 and variance 1, then applies a learned **scale** and **shift**. It stabilizes training and speeds convergence. Unlike batch norm, it doesn't depend on the batch, so it works the same for any batch size and at inference. GPT-2 uses **pre-LayerNorm**: normalization comes before attention and before the feed-forward layer, plus once more at the end.

?compare LayerNorm vs BatchNorm?
= LayerNorm normalizes across features within each example; BatchNorm normalizes each feature across the batch. LayerNorm doesn't depend on batch size, which suits variable-length sequences and generation.

?recall Where does GPT-2 apply LayerNorm?
= Before multi-head attention and before the feed-forward network in every block (pre-LN), and once after the last block.

# The feed-forward network and GELU {#feed-forward}
group: gpt
tags: ch4, architecture
source: book
requires: layer-norm

Each block has a position-wise **feed-forward** network: Linear(768 → 3072, a **4× expansion**) → **GELU** → Linear(3072 → 768). **GELU** (x·Φ(x), usually computed with a tanh approximation) is a smooth ReLU-like activation that's non-zero for small negative inputs, which helps optimization. The expansion gives each token a richer space in which to transform its representation.

?recall What is the shape of GPT-2's feed-forward layer?
= 768 → 3,072 (4×) → GELU → 768.

?compare GELU vs ReLU?
= ReLU is max(0, x) with a sharp kink and exactly zero for negatives; GELU is smooth and lets small negative values through, giving better gradients.

# Shortcut connections and the transformer block {#transformer-block}
group: gpt
tags: ch4, architecture
source: book
requires: feed-forward

**Shortcut (residual) connections** add a layer's input to its output: x + f(x). Gradients then flow straight through the addition, avoiding **vanishing gradients** in deep stacks. The GPT block is: x = x + Dropout(MHA(LN(x))); x = x + Dropout(FFN(LN(x))). Input and output have the same shape, so blocks can be stacked any number of times.

?explain Why do shortcut connections help deep networks train?
= The gradient of x + f(x) has an identity term, so it reaches early layers without being shrunk by every layer on the way.

?recall Write one GPT transformer block.
= x = x + drop(attn(norm1(x))); x = x + drop(ffn(norm2(x))).

# Parameter count and weight tying {#parameter-count}
group: gpt
tags: ch4, architecture
source: book
requires: transformer-block

Counting the book's GPT model gives about **163M** parameters, not 124M, because the output head has its own 50,257 × 768 matrix (about 38.6M). Original GPT-2 uses **weight tying**: the output head reuses the token embedding matrix, which gives about 124M. Tying saves memory; separate matrices often train a bit better. At 32-bit floats, 163M parameters take about 621 MB.

?explain Why does the book's model have ~163M parameters when GPT-2 small is "124M"?
= GPT-2 ties the output layer to the token embedding matrix; untied, the head adds another 50,257 × 768 ≈ 38.6M parameters.

?apply How much memory do 124M float32 parameters need?
= 124M × 4 bytes ≈ 496 MB (about 0.5 GB), before activations and optimizer state.

# Generating text: greedy decoding {#greedy-generation}
group: decoding
tags: ch4, generation
source: book
requires: gpt-architecture

To generate, feed the context (cropped to the last context_length tokens), take the logits of the **last position**, pick the next token, append it, and repeat. **Greedy decoding** picks the argmax each time (softmax is monotonic, so it isn't even needed for argmax). An untrained model produces gibberish; greedy decoding from a trained one tends to be repetitive.

?explain Why only use the last position's logits when generating?
= The last position is the prediction for the token after the whole context; earlier positions predict tokens we already have.

?recall Why must the context be cropped during generation?
= Positional embeddings only exist for context_length positions, so longer inputs must keep only the most recent tokens.

# Cross-entropy loss and perplexity {#loss-perplexity}
group: pretraining
tags: ch5, training
source: book
requires: greedy-generation

Pretraining minimizes **cross-entropy**: the average negative log probability the model assigns to the true next token at each position. In PyTorch, flatten logits to (batch·tokens, vocab) and targets to (batch·tokens) and call `cross_entropy`, which applies log-softmax internally. **Perplexity** = exp(loss) is the effective number of tokens the model is choosing between; a random model over 50,257 tokens has perplexity ≈ 50,257.

?apply The model gives the correct next token probability 0.25 everywhere. What are the loss and perplexity?
= Loss = −ln 0.25 ≈ 1.386; perplexity = e^1.386 = 4.

?explain Why does an untrained GPT-2-sized model start with a loss of about 10.8?
= With near-uniform predictions, loss ≈ ln(50,257) ≈ 10.8.

# The pretraining loop {#training-loop}
group: pretraining
tags: ch5, training
source: book
requires: loss-perplexity

Each step: `optimizer.zero_grad()`, forward pass, compute loss, `loss.backward()`, `optimizer.step()`. The book uses **AdamW** (Adam with decoupled weight decay), evaluates training and validation loss every few steps with `model.eval()` and `torch.no_grad()`, and prints a sample generation to watch progress. On a tiny corpus the training loss keeps falling while validation loss rises: **overfitting**, i.e. memorizing the text.

?recall What are the five steps of one training iteration?
= Zero gradients, forward pass, compute loss, backward pass, optimizer step.

?explain Why switch to model.eval() and torch.no_grad() for validation?
= eval() turns off dropout so results are deterministic; no_grad() skips building the computation graph, saving memory and time.

# Temperature and top-k sampling {#sampling}
group: decoding
tags: ch5, generation
source: book
requires: greedy-generation, training-loop

Sampling picks the next token at random from the model's distribution (`torch.multinomial`) instead of taking the argmax, giving more varied text. **Temperature** divides the logits before softmax: T < 1 sharpens the distribution (more confident), T > 1 flattens it (more random). **Top-k** keeps only the k highest logits (the rest are set to −∞), cutting off unlikely nonsense. They combine: top-k filtering, then temperature, then sampling.

?apply What does temperature 0.1 do to the next-token distribution?
= It makes it very peaked: almost always the most likely token, close to greedy decoding.

?explain Why combine top-k with temperature?
= High temperature adds variety but also lets in absurd tokens; top-k removes the low-probability tail first.

# Loading pretrained GPT-2 weights {#load-weights}
group: pretraining
tags: ch5, weights
source: code
requires: parameter-count

Pretraining at scale is expensive, so the book loads **OpenAI's GPT-2 weights** (124M up to 1558M) into its own model. This means mapping the checkpoint's tensors onto the matching layers: token and position embeddings, the fused **c_attn** weights split into Q, K and V, the projection, the feed-forward weights, LayerNorm scale and shift, and the tied output head. Settings must match: context 1,024 and **qkv_bias = True**.

?recall What two config changes are needed to load OpenAI's GPT-2 weights into the book's model?
= Context length 1,024 and qkv_bias = True (GPT-2 uses biases in its Q/K/V projections).

?explain Why does loading the weights need careful mapping?
= The checkpoint stores some parameters differently (e.g. Q, K and V fused into one c_attn matrix), so tensors must be split and assigned to the right layers with matching shapes.

# Classification fine-tuning {#classification-finetuning}
group: fine-tuning
tags: ch6, fine-tuning
source: book
requires: load-weights

To build a spam classifier: balance the dataset, pad messages to equal length, and replace the output head with a small **Linear(768 → 2)**. **Freeze** most of the model, training only the new head plus the last transformer block and final LayerNorm. Use the logits of the **last token**: thanks to causal attention, it's the only position that has seen the whole message. Evaluate with **classification accuracy**.

?explain Why use the last token's output for classification?
= With causal attention, only the last token attends to every earlier token, so its representation summarizes the whole input.

?explain Why freeze most layers during fine-tuning?
= Lower layers hold general language features that transfer; training only the top layers is faster, needs less data, and avoids destroying what was learned.

# Instruction fine-tuning: data and batching {#instruction-data}
group: fine-tuning
tags: ch7, fine-tuning
source: book
requires: classification-finetuning

Instruction fine-tuning trains on (instruction, input, response) examples written in a prompt template such as **Alpaca** style ("Below is an instruction that describes a task… ### Instruction: … ### Response: …"). A **custom collate function** pads each batch to its longest example with `<|endoftext|>` (ID 50256), builds targets shifted by one, and replaces padding in the targets (after the first end token) with **−100**, the default `ignore_index` of cross-entropy, so padding doesn't count towards the loss. Masking the instruction tokens out of the loss is optional.

?recall Why are padding targets set to −100?
= PyTorch's cross_entropy ignores targets equal to −100 by default, so padding doesn't affect the loss or gradients.

?explain Why keep one `<|endoftext|>` in the targets but mask the rest?
= The model must learn to emit an end token when the response is complete; the extra padding tokens carry no information.

# Evaluating instruction-tuned models {#instruction-eval}
group: fine-tuning
tags: ch7, evaluation
source: book
requires: instruction-data

Free-text answers have no single correct label, so the book scores responses with **another LLM as a judge** (e.g. Llama 3 run locally with Ollama), asking it to rate each response against the reference answer from 0 to 100 and averaging the scores. Other approaches are benchmarks with short answers (MMLU), human preference comparisons (chatbot arenas) and conversational benchmarks (AlpacaEval). LLM judges are cheap and scalable but biased and imperfect.

?compare Automated benchmarks vs LLM-as-judge evaluation?
= Benchmarks (like MMLU) score multiple-choice or short answers exactly but miss open-ended quality; LLM judges rate free text against references but bring their own biases.

?recall How does the book evaluate its instruction-tuned model?
= It generates responses to the test set and asks a larger local model (Llama 3 via Ollama) to score each one 0–100 against the reference answer.

# PyTorch essentials: tensors and autograd {#pytorch-basics}
tags: appendix-a, pytorch
source: book

**Tensors** are n-dimensional arrays that can live on a GPU (`.to("cuda")`/`"mps"`) and track gradients (`requires_grad=True`). PyTorch builds a **computation graph** as operations run; `loss.backward()` applies the chain rule to fill each parameter's `.grad`. Models subclass `nn.Module` (layers in `__init__`, the computation in `forward`); `Dataset` and `DataLoader` handle batching and shuffling. Multi-GPU training uses DistributedDataParallel.

?recall What does loss.backward() do?
= It back-propagates through the recorded computation graph, accumulating d(loss)/d(parameter) into each parameter's .grad.

?explain Why call optimizer.zero_grad() every step?
= Gradients accumulate by default; without resetting, each step would add new gradients to old ones.

# LoRA: parameter-efficient fine-tuning {#lora}
group: fine-tuning
tags: appendix-e, fine-tuning
source: lora
requires: classification-finetuning

**LoRA** freezes the pretrained weights W and learns a low-rank update ΔW = A·B, with A of shape (d_in, r) and B of shape (r, d_out), where the rank r is small (e.g. 8–16). The layer computes x·W + α·(x·A·B); B starts at zero so training begins exactly at the pretrained model. Only A and B train, a tiny fraction of the parameters, and the update can be merged into W after training or swapped per task.

?apply A 768 × 768 linear layer gets LoRA with rank 8. How many trainable parameters?
= 768·8 + 8·768 = 12,288, versus 589,824 for the full matrix (about 2%).

?explain Why initialize B to zero?
= Then A·B = 0 at the start, so the adapted model initially behaves exactly like the pretrained one.
