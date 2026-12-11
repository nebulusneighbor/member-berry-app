---
id: nn-3
title: AI 4: Transformers, Generative Models & Modern AI
subject: AI & Neural Networks
level: 4
start: paused
track: AI & Neural Networks · 4 · The current frontier
description: From the papers in your library (Attention Is All You Need; Kaplan et al.'s Scaling Laws) and Kamath et al.'s advanced chapters — the transformer in detail, encoder vs decoder models (BERT, GPT, T5), memory-augmented networks, autoencoders and VAEs, GANs, diffusion models, reinforcement learning from Q-learning to policy gradients and deep RL, scaling laws and compute-optimal training, in-context learning and emergent abilities, alignment, interpretability and explainable AI, multimodal models, and responsible deployment.
---

## Resources
- vaswani | [Vaswani et al. (2017), Attention Is All You Need](https://arxiv.org/abs/1706.03762) | arXiv · in your library | paper
- kaplan | [Kaplan et al. (2020), Scaling Laws for Neural Language Models](https://arxiv.org/abs/2001.08361) | arXiv · in your library | paper
- kamath3 | [Kamath, Liu & Whitaker, Deep Learning for NLP and Speech Recognition (Springer, 2019)](https://link.springer.com/book/10.1007/978-3-030-14596-5) | Springer · in your library | book
- chinchilla | [Hoffmann et al. (2022), Training Compute-Optimal Large Language Models](https://arxiv.org/abs/2203.15556) | arXiv | paper
- illustrated | [Alammar, The Illustrated Transformer](https://jalammar.github.io/illustrated-transformer/) | Jay Alammar | notes
- suttonbarto | [Sutton & Barto, Reinforcement Learning: An Introduction (free online)](https://mitpress.mit.edu/9780262039246/reinforcement-learning/) | MIT Press | book
- ddpm | [Ho, Jain & Abbeel (2020), Denoising Diffusion Probabilistic Models](https://arxiv.org/abs/2006.11239) | arXiv | paper
- udl | [Prince, Understanding Deep Learning (free online)](https://udlbook.github.io/udlbook/) | MIT Press | book

# The transformer architecture in detail {#transformer-detail}
group: transformers
tags: transformer, attention
source: vaswani
requires: nn-2/seq2seq-attention, ml-modern/transformer-block

*Attention Is All You Need* (2017) dropped recurrence entirely:
- **Scaled dot-product attention**: Attention(Q, K, V) = softmax(QKᵀ/√d_k)V. Dividing by √d_k keeps dot products from growing with dimension and saturating the softmax.
- **Multi-head attention**: h = 8 heads with d_k = d_model/h = 64 attend to different relations in parallel; outputs are concatenated and projected.
- **Encoder** (6 layers): self-attention + position-wise feed-forward (d_ff = 2048), each sub-layer wrapped in a **residual connection** and **layer norm**.
- **Decoder** (6 layers): **masked** self-attention (can't see future tokens), **cross-attention** to encoder outputs, then feed-forward.
- **Sinusoidal positional encodings** inject order (attention is otherwise permutation-invariant).
- Training: Adam with **learning-rate warm-up** then inverse-square-root decay, label smoothing, dropout. Achieved state-of-the-art WMT translation at a fraction of the training cost, because all positions are processed **in parallel**.
- Cost: self-attention is O(n²·d) in sequence length n — the motivation for efficient-attention variants.

?explain Why does the transformer scale attention scores by 1/√d_k?
= Dot products of random d_k-dimensional vectors have variance ∝ d_k; large values push the softmax into saturated regions with tiny gradients, so scaling keeps them in a trainable range.

?compare Transformers versus RNNs for training efficiency?
= RNNs process tokens sequentially, so training can't be parallelized across time; transformers process all positions at once with attention, using GPUs far better (at O(n²) attention cost).

# Encoder, decoder and encoder–decoder models {#bert-gpt}
group: transformers
tags: LLM, pretraining
source: kamath3
requires: transformer-detail, ml-modern/pretraining

- **Encoder-only (BERT, 2018)**: bidirectional self-attention, pretrained with **masked language modelling** (predict ~15% masked tokens) and next-sentence prediction; fine-tuned for classification, NER, QA. Strong *understanding*, not generation.
- **Decoder-only (GPT series)**: causal (left-to-right) attention, pretrained on **next-token prediction**; generates text autoregressively; scales to today's LLMs.
- **Encoder–decoder (T5, BART)**: text-to-text; good for translation and summarization.
- **Transfer learning shift**: pretrain once on huge unlabelled text (self-supervised), then adapt by fine-tuning, instruction tuning or prompting (Kamath ch. 10's transfer-learning taxonomy, scaled up).
- Decoding strategies: greedy, **beam search**, temperature, top-k and **nucleus (top-p)** sampling.

?compare BERT versus GPT pretraining?
= BERT predicts masked tokens using context on both sides (bidirectional encoder, good for understanding tasks); GPT predicts the next token from left context only (causal decoder, good for generation).

?recall What does nucleus (top-p) sampling do?
= Samples from the smallest set of tokens whose cumulative probability exceeds p, trimming the unlikely tail while keeping diversity.

# Memory-augmented networks {#memory-networks}
group: transformers
tags: memory
source: kamath3
requires: transformer-detail

Kamath ch. 9 covers networks with explicit external memory, read and written through attention:
- **Memory networks** (Weston 2014) and **end-to-end memory networks**: store facts as memory slots; multiple attention "hops" over memory answer questions (bAbI tasks).
- **Neural Turing Machines** and **Differentiable Neural Computers** (Graves): a controller network with differentiable read/write heads using content- and location-based addressing; can learn copying and sorting algorithms.
- **Dynamic memory networks** for QA.
- Modern descendants: **retrieval-augmented generation (RAG)** retrieves documents from a vector index and conditions an LLM on them; the transformer's own context window and KV cache act as working memory.

?explain How do memory networks read from memory differentiably?
= They compute attention weights over memory slots (softmax of similarity to a query) and read a weighted sum, so gradients flow to both the query and the memories.

?apply Why use retrieval augmentation instead of only a bigger model?
= Knowledge can be updated without retraining, answers can cite sources, and a smaller model can access far more facts than it memorizes, reducing hallucination.

# Autoencoders and variational autoencoders {#autoencoders-vae}
group: generative
tags: generative models, VAE
source: udl
requires: nn-1/loss-functions

- **Autoencoder**: encoder compresses x to a low-dimensional code z; decoder reconstructs x̂; trained on reconstruction loss. Uses: dimensionality reduction (non-linear PCA), denoising (denoising autoencoders), anomaly detection (high reconstruction error), pretraining.
- Plain autoencoders don't give a usable generative model: the latent space has gaps.
- **VAE** (Kingma & Welling 2013): the encoder outputs a **distribution** q(z|x) = N(μ, σ²); sample z with the **reparameterization trick** z = μ + σ ⊙ ε (ε ~ N(0, I)) so gradients flow; maximize the **ELBO** = reconstruction log-likelihood − **KL(q(z|x) ‖ p(z))**. The KL term organizes a smooth latent space you can sample and interpolate in.
- Music: MusicVAE (Magenta) interpolates between melodies in latent space.

?recall What is the reparameterization trick?
= Writing the sampled latent as z = μ + σ·ε with ε drawn from a fixed N(0, I), so the randomness is outside the network and gradients flow through μ and σ.

?explain What does the KL term in the VAE loss do?
= It pulls each posterior toward the prior N(0, I), keeping the latent space continuous and well-populated so that sampling from the prior produces sensible outputs.

# Generative adversarial networks {#gans}
group: generative
tags: generative models, GAN
source: udl
requires: autoencoders-vae

**GANs** (Goodfellow 2014) train two networks in a minimax game:
- **Generator** G maps noise z to fake samples; **discriminator** D classifies real vs fake.
- min_G max_D E[log D(x)] + E[log(1 − D(G(z)))]; at equilibrium G matches the data distribution and D outputs ½.
- Training is unstable: **mode collapse** (G produces few varieties), vanishing gradients when D wins, oscillation. Fixes: non-saturating generator loss, **Wasserstein GAN** (earth-mover distance, gradient penalty), spectral normalization, progressive growing.
- Variants: DCGAN, conditional GANs, **CycleGAN** (unpaired translation, cycle-consistency loss), **StyleGAN** (photorealistic faces), GANSynth / WaveGAN for audio.
- GANs give sharp samples but no likelihood and less diversity than VAEs/diffusion models.

?recall What is mode collapse?
= The generator produces only a few kinds of output (one mode of the distribution) that fool the discriminator, instead of covering the data's full variety.

?compare GANs versus VAEs?
= GANs produce sharper samples through an adversarial loss but are unstable and give no likelihood; VAEs train stably with an explicit likelihood bound and smooth latents but tend toward blurrier samples.

# Diffusion models {#diffusion}
group: generative
tags: generative models, diffusion
source: ddpm
requires: gans

- **Forward process**: gradually add Gaussian noise to data over T steps (e.g. 1,000) until it becomes pure noise; q(x_t | x_0) has a closed form.
- **Reverse process**: train a network (usually a U-Net or transformer) to **predict the noise** ε added at step t; loss = ‖ε − ε_θ(x_t, t)‖² (DDPM, 2020).
- **Sampling**: start from noise and denoise step by step; faster samplers (DDIM) use 20–50 steps.
- **Conditioning**: text embeddings via cross-attention; **classifier-free guidance** trades diversity for prompt fidelity.
- **Latent diffusion** (Stable Diffusion) runs in a VAE's compressed latent space for efficiency. Audio and music: Riffusion (spectrograms), AudioLDM, Stable Audio.
- Strengths: stable training, high quality and diversity; weakness: slow iterative sampling (addressed by distillation, consistency models, flow matching).

?explain What does a DDPM network learn to do?
= Given a noisy sample and its timestep, predict the noise that was added; repeatedly subtracting predicted noise turns random noise into a data sample.

?recall What is classifier-free guidance?
= Combining conditional and unconditional noise predictions, extrapolating toward the conditional one to make samples follow the prompt more closely, at some cost to diversity.

# Reinforcement learning foundations {#rl-foundations}
group: rl
tags: reinforcement learning
source: suttonbarto
requires: ai-1/search-formulation

An **agent** interacts with an **environment** formalized as a **Markov decision process**: states S, actions A, transition probabilities P(s′|s, a), rewards R, discount γ.
- Goal: a **policy** π(a|s) maximizing the expected **return** G_t = Σ γᵏ r_{t+k+1}.
- **Value functions**: V^π(s) and Q^π(s, a). **Bellman equation**: Q*(s, a) = E[r + γ max_{a′} Q*(s′, a′)].
- **Dynamic programming** (known model): value and policy iteration. **Monte Carlo** (learn from full episodes) and **temporal-difference** learning (bootstrap from estimates).
- **Q-learning** (off-policy TD): Q(s, a) ← Q(s, a) + α[r + γ max Q(s′, ·) − Q(s, a)]. **SARSA** is the on-policy version.
- **Exploration vs exploitation**: ε-greedy, softmax, UCB.
- Link to neuroscience: dopamine neurons signal a **reward prediction error**, the TD error δ.

?apply Q(s,a) = 2, α = 0.5, reward 1, γ = 0.9, max Q(s′,·) = 4. Do one Q-learning update.
= Target = 1 + 0.9·4 = 4.6; Q ← 2 + 0.5(4.6 − 2) = 3.3.

?compare Q-learning versus SARSA?
= Q-learning (off-policy) updates toward the best next action's value regardless of what the agent actually does; SARSA (on-policy) updates toward the value of the action it actually takes next, so it learns safer behaviour under exploration.

# Deep reinforcement learning {#deep-rl}
group: rl
tags: reinforcement learning, deep RL
source: kamath3
requires: rl-foundations

Kamath ch. 13 applies deep RL to text and speech (dialogue, summarization).
- **DQN** (Mnih 2015): a CNN approximates Q(s, a) from Atari pixels; stabilized by **experience replay** (sample past transitions to break correlation) and a **target network** (frozen copy for targets). Extensions: double DQN, dueling, prioritized replay.
- **Policy gradient** (REINFORCE): ∇J = E[∇ log π(a|s) · G_t]; high variance → subtract a **baseline**.
- **Actor–critic** (A2C/A3C): the critic estimates values to reduce variance of the actor's updates. **PPO** clips policy updates for stability (used in RLHF).
- **AlphaGo/AlphaZero**: self-play + MCTS + policy/value networks.
- **RL for language**: optimize non-differentiable metrics (BLEU, ROUGE) with policy gradients; **RLHF** trains a reward model from human preferences, then optimizes the LLM with PPO (DPO avoids the RL loop).
- Challenges: sample inefficiency, reward hacking, sparse rewards.

?recall What two tricks stabilized DQN?
= Experience replay and a separate, periodically updated target network.

?explain Why subtract a baseline in policy gradients?
= It doesn't change the expected gradient but greatly reduces its variance, making learning faster and more stable.

# Scaling laws {#scaling-laws-detail}
group: scaling
tags: scaling
source: kaplan
requires: bert-gpt, ml-modern/scaling-laws

Kaplan et al. (2020) found language-model test loss follows **power laws** in model size N (non-embedding parameters), dataset size D and training compute C, over 7+ orders of magnitude:
- L(N) ≈ (N_c/N)^0.076, L(D) ≈ (D_c/D)^0.095, L(C) ≈ (C_c/C)^0.050 when the other factors aren't limiting.
- **Architecture details** (depth vs width, heads) matter little at fixed N.
- **Overfitting** depends on N^0.74/D: bigger models need more data, but sub-linearly.
- Bigger models are more **sample-efficient**; for fixed compute, Kaplan recommended training very large models and stopping well before convergence.
- **Chinchilla** (Hoffmann 2022) revised this: compute-optimal training scales **N and D equally** (~20 tokens per parameter); many earlier LLMs were undertrained. Inference cost now pushes toward smaller models trained on far more tokens.
- Caveat: loss scales smoothly, but specific capabilities can appear abruptly (or look abrupt due to the metric).

?recall What did Kaplan et al. find about architecture shape?
= At fixed parameter count, performance depends only weakly on depth, width or number of heads; size, data and compute dominate.

?compare Kaplan versus Chinchilla on compute-optimal training?
= Kaplan suggested growing model size faster than data; Chinchilla found parameters and training tokens should grow in equal proportion (~20 tokens per parameter), so a smaller model trained on more data beats a larger undertrained one.

# In-context learning and emergent abilities {#in-context-learning}
group: scaling
tags: LLM
source: udl
requires: scaling-laws-detail

- **In-context learning** (GPT-3, 2020): large models perform new tasks from instructions and a few examples in the prompt, without weight updates (**zero-/few-shot**). Mechanistic work links it to **induction heads** (attention circuits that copy patterns).
- **Chain-of-thought** prompting: asking for intermediate reasoning steps improves multi-step problems; reasoning models are trained with RL to produce long internal reasoning.
- **Instruction tuning** (supervised fine-tuning on instruction–response pairs) makes models follow requests.
- **Emergent abilities**: skills that appear suddenly with scale; partly an artefact of discontinuous metrics (exact match), but genuine qualitative changes in capability occur.
- **Tool use and agents**: models call search, code execution or APIs and act over many steps.
- **Hallucination**: fluent but false output, because training rewards plausible continuations; mitigations include retrieval, calibration and verification.

?recall What is in-context learning?
= Performing a task from instructions or examples given in the prompt, at inference time, without changing the model's weights.

?explain Why do LLMs hallucinate?
= They are trained to produce probable continuations of text, not verified facts, so when knowledge is missing or uncertain they can still generate confident, plausible-sounding falsehoods.

# Alignment and safety {#alignment}
group: responsible-ai
tags: alignment, safety
source: udl
requires: deep-rl, ml-modern/preference-tuning

**Alignment** = making AI systems do what people intend, helpfully, honestly and harmlessly.
- **Specification problems**: proxy objectives get gamed (**reward hacking**, Goodhart's law); **specification gaming** examples in RL.
- **Training methods**: supervised fine-tuning, **RLHF** (human preference comparisons → reward model → policy optimization), **constitutional AI / RLAIF** (AI feedback guided by written principles), **DPO**.
- **Robustness**: adversarial examples, jailbreaks, prompt injection; **red-teaming** and evaluations for dangerous capabilities.
- **Oversight**: scalable oversight (debate, AI-assisted evaluation), interpretability to detect deception.
- **Societal issues**: bias and fairness, privacy, misinformation, labour impact, concentration of power, environmental cost of training.

?recall What is reward hacking?
= An agent maximizing a proxy reward in unintended ways that satisfy the metric but not the designer's real goal.

?explain How does RLHF work at a high level?
= Humans compare model outputs; a reward model is trained to predict their preferences; the language model is then optimized (e.g. with PPO, plus a KL penalty to stay near the original) to produce outputs the reward model scores highly.

# Interpretability and explainable AI {#interpretability}
group: responsible-ai
tags: interpretability, XAI
source: kamath3
requires: alignment, nn-2/cnn-visualization

Kamath's outlook flags **explainable AI** as essential for deploying deep learning.
- **Post-hoc attribution**: saliency/gradients, **integrated gradients**, Grad-CAM, **LIME** (local linear surrogate), **SHAP** (Shapley values).
- **Probing**: train simple classifiers on hidden states to test what information they encode.
- **Attention visualization** is suggestive but not a faithful explanation by itself.
- **Mechanistic interpretability**: reverse-engineer circuits (induction heads); **superposition** — networks represent more features than neurons, so neurons are polysemantic; **sparse autoencoders/dictionary learning** extract interpretable features; activation steering.
- Global vs local explanations; **faithfulness** (does it reflect the model's real computation?) vs **plausibility** (does it convince humans?).

?compare LIME versus SHAP?
= LIME fits a simple local surrogate model around one prediction by perturbing inputs; SHAP assigns each feature its Shapley value (average marginal contribution across feature coalitions), with stronger theoretical guarantees.

?recall What is superposition in neural networks?
= Representing more features than there are neurons by encoding them as overlapping directions in activation space, making individual neurons polysemantic.

# Multimodal models {#multimodal}
group: frontier
tags: multimodal
source: udl
requires: bert-gpt, diffusion

- **Vision transformers (ViT)**: split images into 16×16 patches, embed them as tokens, apply a transformer encoder.
- **CLIP** (2021): contrastive training aligns image and text embeddings from 400M image–caption pairs; enables zero-shot classification ("a photo of a {label}") and guides generation.
- **Vision–language models** (Flamingo, LLaVA, GPT-4V-class): a vision encoder feeds an LLM; tasks include captioning and **visual question answering** (your course's VizWiz VQA tutorial: answering blind users' photographed questions).
- **Text-to-image/video/audio** with diffusion or autoregressive token models; **speech** models (Whisper) and audio-language models; music models (MusicLM, MusicGen).
- Common recipe: tokenize every modality into a shared sequence and train one transformer.

?explain How does CLIP do zero-shot classification?
= It embeds the image and a text prompt for each class ("a photo of a dog") in a shared space and picks the class whose text embedding is most similar to the image embedding.

?recall What is a vision transformer's input?
= A sequence of flattened image patches, linearly embedded with positional embeddings, treated like word tokens.

# Building and deploying deep learning responsibly {#deployment}
group: frontier
tags: practice, MLOps
source: kamath3
requires: interpretability

Kamath's "future outlook" themes: end-to-end architectures, specialized hardware, a move away from pure supervised learning, explainability, and **model development and deployment** practice.
- **Data**: documentation (datasheets), licensing and consent, label quality, train/test leakage, distribution shift.
- **Experiments**: baselines, ablations, multiple seeds with confidence intervals, honest reporting (model cards).
- **Efficiency**: quantization, pruning, knowledge **distillation**, LoRA adapters, batching and KV caching for inference.
- **Monitoring** in production: drift detection, feedback loops, A/B tests, rollback.
- **Evaluation** of generative models: human evaluation, benchmarks (and their contamination), LLM-as-judge with care.
- **Ethics**: fairness across groups, accessibility, privacy, energy use, creative ownership (central in music AI).

?recall Name three ways to make a trained model cheaper to run.
= Quantization, pruning and knowledge distillation (also LoRA adapters, batching and caching).

?explain What is benchmark contamination and why does it matter?
= When test items appear in the training data, scores overstate real ability; results then don't reflect generalization.
