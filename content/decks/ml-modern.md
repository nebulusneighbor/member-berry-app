---
id: ml-modern
title: Machine Learning & Modern Architectures
subject: Computer Science
level: 3
track: OSSU · Core applications + supplementary
description: From supervised learning and gradient descent to backprop, transformers, attention, pretraining and fine-tuning. The ML Specialization is OSSU; the deep learning / transformer sources are supplementary.
---

## Resources
- ml-spec | [Machine Learning Specialization (Ng, DeepLearning.AI)](https://www.deeplearning.ai/courses/machine-learning-specialization/) | OSSU · Core applications | course
- d2l | [Dive into Deep Learning (free book)](https://d2l.ai/) | Supplementary | book
- zero-to-hero | [Karpathy: Neural Networks — Zero to Hero](https://karpathy.ai/zero-to-hero.html) | Supplementary | video
- cs224n | [Stanford CS224N: NLP with Deep Learning](https://web.stanford.edu/class/cs224n/) | Supplementary | course
- vaswani | [Vaswani et al. 2017, Attention Is All You Need](https://arxiv.org/abs/1706.03762) | Supplementary · paper | paper
- he2015 | [He et al. 2015, Deep Residual Learning (ResNet)](https://arxiv.org/abs/1512.03385) | Supplementary · paper | paper
- lora | [Hu et al. 2021, LoRA: Low-Rank Adaptation](https://arxiv.org/abs/2106.09685) | Supplementary · paper | paper
- chinchilla | [Hoffmann et al. 2022, Training Compute-Optimal LLMs](https://arxiv.org/abs/2203.15556) | Supplementary · paper | paper
- shazeer | [Shazeer et al. 2017, Sparsely-Gated Mixture-of-Experts](https://arxiv.org/abs/1701.06538) | Supplementary · paper | paper
- dpo | [Rafailov et al. 2023, Direct Preference Optimization](https://arxiv.org/abs/2305.18290) | Supplementary · paper | paper

# Supervised vs unsupervised learning {#supervised-unsupervised}
tags: ml-basics
source: ml-spec

**Supervised learning** learns a mapping x → y from **labeled** examples. Regression predicts a number; classification predicts a category. **Unsupervised learning** finds structure in **unlabeled** data: clustering (k-means), dimensionality reduction (PCA), density estimation, anomaly detection. **Self-supervised** learning, the basis of modern pretraining, creates labels from the data itself, e.g. predicting the next token.

?pretest You have 1M customer records but no labels, and want to find natural customer segments. What kind of learning is that?
= Unsupervised learning: clustering, e.g. k-means.

?recall Distinguish supervised, unsupervised and self-supervised learning.
= Supervised: learn from (input, label) pairs. Unsupervised: find structure without labels. Self-supervised: generate the labels from the data itself (next token, masked token).

# Loss and cost functions {#loss}
tags: ml-basics
source: ml-spec
requires: supervised-unsupervised

A **loss** measures the error on one example; the **cost** J(θ) averages loss over the training set. Training = finding parameters θ that minimize J. Common choices: **mean squared error** for regression, and **cross-entropy (log loss)** for classification. The loss defines what "good" means, so choosing it is a modeling decision.

?recall What's the difference between a loss and a cost function?
= Loss: the error on a single example. Cost: the aggregate (usually mean) over the dataset, which is what training minimizes.

?compare Why use cross-entropy rather than squared error for classification?
= Cross-entropy is the negative log-likelihood of the correct class. It heavily penalizes confident wrong predictions and gives well-behaved gradients with sigmoid/softmax outputs, whereas squared error on probabilities gives weak gradients when the model is badly wrong.

# Gradient descent and the learning rate {#gradient-descent}
group: optimization
tags: optimization
source: ml-spec
requires: loss, math-cs/gradient

Repeat: **θ ← θ − α∇J(θ)**. Each step moves the parameters against the gradient, scaled by the **learning rate α**. Too small and training crawls; too large and it overshoots or diverges. **Stochastic / mini-batch** gradient descent estimates the gradient from a small batch: cheaper per step, noisier, and the noise can even help generalization. Learning-rate **schedules** (warmup, then decay) are standard for deep nets.

?pretest Training loss goes up and down wildly and then explodes to NaN. What's the first hyperparameter to suspect?
= The learning rate is too high: steps overshoot the minimum and diverge.

?recall Write the gradient descent update and explain α.
= θ ← θ − α∇J(θ). α (the learning rate) sets the step size along the negative gradient.

?compare Batch vs mini-batch stochastic gradient descent.
= Batch uses the full dataset per step: exact gradient, expensive. Mini-batch uses a small random subset: noisy but cheap steps, which suit GPUs and large datasets.

# Overfitting and the bias–variance trade-off {#bias-variance}
group: generalization
tags: generalization
source: ml-spec
requires: loss

**High bias (underfitting)**: the model is too simple, so training error is high. **High variance (overfitting)**: the model fits noise in the training data, so training error is low but validation error is much higher. Diagnose by comparing training and validation error. Fixes for variance: more data, regularization, a simpler model, early stopping, augmentation. Fixes for bias: a bigger model, better features, training longer. (Very large deep nets can also show "double descent", where test error falls again past the interpolation point.)

?pretest Training accuracy is 99%, validation accuracy 70%. Bias or variance problem?
= High variance (overfitting): the model memorizes the training set and doesn't generalize.

?recall How do you tell high bias from high variance using errors?
= High bias: training error itself is high (and validation is similar). High variance: training error is low but validation error is much higher.

# Regularization {#regularization}
group: generalization
tags: generalization
source: ml-spec
requires: bias-variance

Regularization discourages overly complex fits. **L2 (weight decay)** adds λΣw² to the cost, shrinking weights toward zero. **L1** adds λΣ|w|, which pushes many weights to exactly zero (sparsity). In deep learning, **dropout** randomly zeroes activations during training, which prevents units from co-adapting. Early stopping and data augmentation also act as regularizers. λ trades training fit against simplicity.

?recall Compare L1 and L2 regularization.
= L2 adds λΣw² and shrinks all weights smoothly. L1 adds λΣ|w| and drives some weights to exactly zero (feature selection / sparsity).

?apply What happens if λ is set far too large?
= The model is pushed toward near-zero weights and underfits (high bias).

# Train / validation / test splits {#data-splits}
group: generalization
tags: evaluation
source: ml-spec
requires: bias-variance

**Train** on the training set. Choose hyperparameters and compare models on the **validation** set. Report final performance **once** on a held-out **test** set. If you tune on the test set, it stops being an unbiased estimate (information leaks). Watch for **data leakage**, e.g. duplicates across splits or features computed with future information. With little data, use k-fold cross-validation.

?pretest You tried 50 hyperparameter settings and picked the one with the best test accuracy. Is that accuracy a fair estimate of real-world performance?
= No. You've selected on the test set, so it's optimistically biased. Tune on validation data and keep the test set untouched.

?recall What is each of the three splits for?
= Train: fit parameters. Validation: choose hyperparameters and models. Test: a one-time, unbiased estimate of final performance.

# Logistic regression {#logistic-regression}
tags: classification
source: ml-spec
requires: loss

Logistic regression predicts P(y = 1 | x) = **σ(wᵀx + b)**, where the sigmoid is σ(z) = 1/(1 + e^(−z)). The decision boundary wᵀx + b = 0 is **linear**. It's trained by minimizing cross-entropy, which is convex here, so gradient descent finds the global optimum. It's a single neuron with a sigmoid activation.

?recall What function does logistic regression use, and what shape is its decision boundary?
= The sigmoid of a linear function, σ(wᵀx + b). The boundary is a hyperplane (linear).

?explain Why can't logistic regression on raw (x₁, x₂) solve XOR?
= XOR isn't linearly separable, and the model's boundary is linear. You need feature engineering (e.g., x₁x₂) or a hidden layer.

# Neurons and activation functions {#activations}
tags: neural-networks
source: d2l
requires: logistic-regression

A layer computes **a = g(Wx + b)**. The nonlinearity g is essential: stacking only linear layers collapses into one linear map. **ReLU** (max(0, z)) is cheap and doesn't saturate for positive inputs, which eases gradient flow. **Sigmoid/tanh** saturate, so gradients vanish at the extremes. **GELU** and **SwiGLU** are smooth variants used in modern transformers.

?pretest What does a 10-layer network compute if it has no activation functions?
= Just a single linear (affine) function. Compositions of linear maps are linear, so the depth adds nothing.

?recall Why do deep nets usually use ReLU-family activations instead of sigmoid in hidden layers?
= Sigmoid saturates, so gradients vanish for large |z|. ReLU keeps gradient 1 for positive inputs and is cheap to compute.

# Backpropagation {#backprop}
tags: neural-networks, optimization
source: zero-to-hero
requires: activations, math-cs/chain-rule

Backprop computes ∂Loss/∂θ for every parameter efficiently. The **forward pass** computes and stores intermediate values. The **backward pass** applies the **chain rule** in reverse through the computation graph: each node multiplies the upstream gradient by its local derivative and passes the result to its inputs. Gradients from multiple paths **add up**. Cost: about the same order as the forward pass (reverse-mode automatic differentiation).

?pretest A value is used twice in a network (it feeds two different later nodes). How do you combine the gradients flowing back into it?
= Sum them. By the multivariable chain rule, the contributions from each path add.

?recall What does each node do during the backward pass?
= It takes the gradient of the loss with respect to its output, multiplies by its local derivative(s), and sends the result to its inputs (accumulating where paths merge).

?explain Why is reverse-mode autodiff the right choice for training networks?
= There is one scalar loss and millions of parameters. Reverse mode gets all the partial derivatives in about one backward pass, whereas forward mode would need one pass per parameter.

# Softmax {#softmax}
tags: classification, neural-networks
source: d2l
requires: logistic-regression

Softmax turns a vector of **logits** z into a probability distribution: **softmax(z)ᵢ = e^(zᵢ) / Σⱼ e^(zⱼ)**. It's used for multi-class outputs and inside attention. Implementations subtract max(z) first for numerical stability; this doesn't change the result. A **temperature** T divides the logits: T < 1 sharpens the distribution, T > 1 flattens it. Paired with cross-entropy, the gradient with respect to the logits is simply (p − y).

?recall Why subtract max(z) before computing softmax?
= To avoid overflow in e^z. Softmax is invariant to adding a constant to all logits, so the result is unchanged.

?apply What happens to sampling from an LLM as temperature → 0?
= The distribution sharpens toward the argmax, so sampling becomes greedy decoding (deterministic, less diverse).

# Adam and adaptive optimizers {#adam}
group: optimization
tags: optimization
source: d2l
requires: gradient-descent

**Momentum** keeps a running average of past gradients, smoothing noisy steps and speeding progress along consistent directions. **Adam** combines momentum (first moment) with per-parameter scaling by a running average of squared gradients (second moment), plus bias correction for the early steps. Each parameter gets an adaptive step size. **AdamW** decouples weight decay from the gradient update and is the default for training transformers.

?recall What two running statistics does Adam keep, and what is each for?
= The mean of gradients (momentum, for direction and smoothing) and the mean of squared gradients (to scale each parameter's step size).

?compare Adam vs AdamW.
= Adam with L2 regularization folds the decay into the adaptive gradient, where it gets rescaled per parameter. AdamW applies weight decay directly to the weights, separately from the gradient step, which tends to work better.

# Batch norm vs layer norm {#normalization}
group: normalization
tags: neural-networks
source: d2l
requires: activations

Normalization rescales activations to zero mean and unit variance, then applies a learned scale and shift. This stabilizes and speeds up training. **BatchNorm** normalizes each feature **across the batch**. It works well in CNNs, but depends on batch size and behaves differently at train and inference time. **LayerNorm** normalizes **across the features of each example** independently, so it doesn't depend on the batch. That's why transformers use it, typically as **pre-norm** before each sublayer, or **RMSNorm**, a cheaper variant.

?pretest Why might BatchNorm be awkward for autoregressive text generation with batch size 1?
= It relies on batch statistics. LayerNorm normalizes within each example, so it behaves identically for any batch size.

?compare BatchNorm vs LayerNorm: what axis does each normalize over?
= BatchNorm: each feature across the examples in the batch. LayerNorm: across the features within each single example (token).

# Residual connections {#residual}
tags: neural-networks, architectures
source: he2015
requires: backprop

A residual block outputs **x + F(x)**: the layer learns a correction to its input rather than a whole new representation. The identity path lets gradients flow straight back through many layers, which eased the vanishing-gradient and degradation problems and made 100+ layer networks trainable (ResNet). Every transformer sublayer (attention, MLP) is wrapped in a residual connection, forming a **residual stream**.

?pretest Why might adding layers to a plain deep network make even its *training* error worse?
= Optimization difficulty (degradation): deeper plain nets are harder to train. Residual connections make the identity map easy to represent.

?recall What does a residual connection compute, and why does it help optimization?
= y = x + F(x). The identity path carries gradients backward unchanged, so very deep stacks stay trainable.

# Convolutional networks {#cnn}
group: architectures
tags: architectures, vision
source: d2l
requires: activations

A convolution slides a small learned filter across the input. Its **inductive biases** are **locality** (each output depends on a small neighborhood) and **weight sharing** (the same filter everywhere, so features are translation-equivariant). That means far fewer parameters than a dense layer. Stacked layers grow the **receptive field** from edges to textures to parts to objects. Pooling or strides downsample.

?pretest Why would a fully connected layer on a 224×224×3 image be problematic?
= Huge parameter counts (≈150k inputs per unit), no built-in notion of locality or translation, and poor generalization from limited data.

?recall What two inductive biases make CNNs efficient for images?
= Locality (small receptive fields) and weight sharing (the same filter applied at all positions → translation equivariance).

# Recurrent networks and vanishing gradients {#rnn}
group: architectures
tags: architectures, sequences
source: d2l
requires: backprop

An RNN processes a sequence step by step: hₜ = f(W·hₜ₋₁ + U·xₜ). Backprop through time multiplies by the recurrent Jacobian at every step, so gradients **vanish or explode** over long ranges. **LSTMs/GRUs** add gates and an additive cell state that preserve information longer. RNNs are also **sequential**, so a sequence can't be processed in parallel during training. That limitation motivated attention-only transformers.

?recall Why do vanilla RNNs struggle with long-range dependencies?
= Gradients are products of many per-step Jacobians, which shrink or blow up exponentially with distance.

?compare RNN vs transformer for training on long sequences.
= RNN: sequential, O(n) steps, information squeezed through a hidden state. Transformer: all positions in parallel, direct attention between any two tokens, but O(n²) attention cost in sequence length.

# Tokenization and embeddings {#tokenization}
tags: nlp, transformers
source: cs224n

Text is split into **tokens** by a learned subword scheme, such as **BPE (byte-pair encoding)**, which repeatedly merges the most frequent adjacent pair of symbols. Common words become single tokens; rare words split into pieces; byte-level variants never hit "unknown". Each token id indexes a learned **embedding** vector. Geometry in that space captures similarity (dot product / cosine).

?pretest Why don't LLMs just use whole words as tokens?
= The vocabulary would be enormous and still miss new or rare words. Subwords keep the vocabulary bounded while covering any string.

?recall How does BPE build its vocabulary?
= Start from characters/bytes and repeatedly merge the most frequent adjacent pair into a new token until reaching the target vocabulary size.

?explain Why do LLMs sometimes struggle to count letters in a word?
= They see subword tokens, not characters. A word like "strawberry" may be 2–3 tokens, so letter-level structure isn't directly visible.

# Scaled dot-product attention {#attention}
group: attention
tags: transformers, attention
source: vaswani
requires: softmax, math-cs/dot-product

**Attention(Q, K, V) = softmax(QKᵀ / √dₖ) V**. Each position emits a **query**. It's compared with every position's **key** by dot product, and the softmax weights are used to average the **values**. The result is a content-based, differentiable lookup. Dividing by **√dₖ** keeps the logits' variance near 1 as dimensionality grows; otherwise the softmax saturates and gradients vanish. Cost is O(n²·d) in sequence length n.

?pretest In attention, what plays the role of a "search query", the "index" and the "retrieved content"?
= Query = what this position is looking for; keys = what each position advertises; values = the content that gets mixed together using the query–key match weights.

?recall Write the attention formula and explain the √dₖ.
= softmax(QKᵀ/√dₖ)V. For random vectors the dot products have variance ∝ dₖ, so scaling keeps logits in a range where softmax isn't saturated.

?apply What is the time and memory cost of full attention over n tokens, and why?
= O(n²) in sequence length (times d for compute): every query is scored against every key, forming an n×n matrix.

# Multi-head and causal attention {#multi-head}
group: attention
tags: transformers, attention
source: vaswani
requires: attention

**Multi-head attention** runs h attention operations in parallel, each on its own learned lower-dimensional projections of Q, K and V. The outputs are concatenated and projected back. Different heads can specialize (position, syntax, copying). **Causal (masked) self-attention** sets the scores for future positions to −∞ before the softmax, so token t only attends to tokens ≤ t. That's what makes next-token training valid and parallel. **Cross-attention** takes queries from one sequence and keys/values from another (encoder–decoder).

?pretest When training a model to predict the next token, why must token 5 not attend to token 6?
= Token 6 is (part of) the answer. Seeing it would leak the target, so a causal mask blocks attention to future positions.

?recall What does the causal mask do mechanically?
= It adds −∞ to the attention logits for future positions, so their softmax weights become 0.

?compare Self-attention vs cross-attention.
= Self-attention: Q, K and V all come from the same sequence. Cross-attention: Q from one sequence (e.g., the decoder) and K, V from another (e.g., the encoder output or image features).

# The transformer block {#transformer-block}
group: architectures
tags: transformers, architectures
source: vaswani
requires: multi-head, residual, normalization

A (pre-norm, decoder-only) transformer block: **x ← x + Attention(Norm(x))**, then **x ← x + MLP(Norm(x))**. Attention **mixes information across positions**. The MLP (usually ~4× wider, GELU/SwiGLU) **processes each position independently** and holds much of the model's parameter count and stored knowledge. A model stacks N blocks between an embedding layer and an output projection (unembedding) to vocabulary logits.

?recall What are the two sublayers of a transformer block and their roles?
= Attention: communication between token positions. MLP: per-token computation and transformation. Each is wrapped with normalization and a residual connection.

?explain Why is it said that the residual stream is the transformer's "communication channel"?
= Every sublayer reads from and adds back into the same running vector per token, so information written by early layers is available to all later ones.

# Positional information {#positional}
tags: transformers
source: vaswani
requires: attention

Attention alone is **permutation-invariant**: shuffle the tokens and each token's output is unchanged apart from the reordering. Order must be injected. The original transformer **added sinusoidal position encodings** to the embeddings; others learned absolute position embeddings. Most modern LLMs use **RoPE (rotary position embeddings)**, which rotates query and key vectors by position-dependent angles, so their dot product depends on **relative** position. Long-context extensions often rescale RoPE frequencies.

?pretest Without any position information, could a transformer distinguish "dog bites man" from "man bites dog"?
= No. Self-attention treats the input as a set; without positional signals both orders give the same representations (just permuted).

?recall What does RoPE do, and what property results?
= It rotates queries and keys by angles proportional to their positions, so the query·key score depends on the relative offset between tokens.

# Pretraining objectives {#pretraining}
group: training-regimes
tags: llms, training
source: cs224n
requires: transformer-block

**Causal language modeling** (GPT-style) predicts the next token from left context. It's trained with cross-entropy on huge text corpora, and every position supplies a training signal in parallel. **Masked language modeling** (BERT-style) hides ~15% of tokens and predicts them from both sides. That's good for understanding and representation tasks, but not directly generative. Pretraining is self-supervised; capabilities are then shaped by fine-tuning.

?recall Contrast causal LM and masked LM pretraining.
= Causal: predict the next token using only left context (generative, decoder-only). Masked: predict masked tokens using both sides (bidirectional encoder, not naturally generative).

?explain Why is next-token prediction so data-efficient per sequence?
= With causal masking, one forward pass yields a prediction (and loss) at every position, so a 2,000-token sequence gives about 2,000 training targets.

# Scaling laws {#scaling-laws}
tags: llms, training
source: chinchilla
requires: pretraining

Test loss falls smoothly, roughly as a **power law**, as parameters, data and compute increase. Hoffmann et al. (2022, "Chinchilla") found that for a fixed compute budget, parameters and training tokens should grow roughly **in equal proportion**, about **20 tokens per parameter**. Many earlier large models were under-trained on data. Production models are often trained far beyond that ratio, because a smaller model is cheaper to serve.

?pretest With a fixed compute budget, should you spend it on a bigger model or more training data?
= Both, in balance. Chinchilla found that compute-optimal training scales parameters and tokens roughly equally (~20 tokens per parameter).

?recall What was the main practical finding of the Chinchilla paper?
= Many large models were too big for their data. Compute-optimal training uses about 20 training tokens per parameter, so a smaller model trained on more data can win.

# Fine-tuning and LoRA {#lora}
group: training-regimes
tags: llms, fine-tuning
source: lora
requires: pretraining, math-cs/matrix-transform

**Full fine-tuning** updates every weight: costly in memory, and each task needs a full copy of the model. **LoRA** freezes the pretrained weights W and learns a **low-rank update** ΔW = BA, where B is d×r and A is r×k with r ≪ d, k. The effective weight is W + BA. It trains a tiny fraction of the parameters, adapters are small and swappable, and the update can be merged into W for zero inference overhead. **QLoRA** applies LoRA on top of a quantized base model.

?pretest Why might updating only a small low-rank matrix be enough to adapt a big pretrained model?
= The change needed for a new task tends to lie in a low-dimensional subspace. The pretrained weights already contain most of the capability.

?recall How does LoRA parameterize the weight update, and what are its practical advantages?
= ΔW = BA with rank r ≪ d. Few trainable parameters, low memory, small swappable adapters, and it can be merged into W at inference.

?apply A d = 4096 square weight matrix with LoRA rank r = 8 — how many trainable parameters vs full fine-tuning?
= 2·4096·8 = 65,536, vs 4096² ≈ 16.8M — about 0.4%.

# Preference tuning: RLHF and DPO {#preference-tuning}
group: training-regimes
tags: llms, alignment
source: dpo
requires: lora

After supervised fine-tuning (SFT) on demonstrations, models are tuned on **human preference comparisons** (response A preferred over B). **RLHF**: train a **reward model** on the preferences, then optimize the policy with RL (e.g., PPO), using a KL penalty to stay close to the SFT model. **DPO** skips the separate reward model and the RL loop. It optimizes a classification-style loss directly on the preference pairs, derived from the same KL-regularized objective.

?recall Outline the RLHF pipeline.
= SFT on demonstrations → train a reward model on human preference pairs → RL (e.g., PPO) to maximize reward, with a KL penalty to the SFT model.

?compare RLHF vs DPO.
= RLHF learns an explicit reward model and runs RL, which is more complex and less stable. DPO optimizes the policy directly on preference pairs with a simple loss, with no separate reward model and no RL sampling loop.

# The KV cache {#kv-cache}
group: inference
tags: llms, inference
requires: multi-head

During autoregressive generation, each new token attends to all previous tokens. Their **keys and values don't change** (causal mask), so they're **cached** rather than recomputed. Each step then only computes Q, K and V for the new token. That turns repeated full recomputation into incremental work per step, at the cost of memory that grows with layers × heads × sequence length. Techniques like **grouped-query attention** (shared K/V heads) and paged caches shrink this memory cost.

?pretest When generating token 1001, does the model need to recompute the keys and values for tokens 1–1000?
= No. With causal attention they're unchanged, so they're read from the KV cache. Only the new token's Q, K and V are computed.

?recall What does the KV cache store and what does it trade off?
= Each layer's keys and values for all previous tokens. It trades memory, which grows with context length, for much less recomputation per generated token.

# Mixture of experts {#moe}
group: architectures
tags: llms, architectures
source: shazeer
requires: transformer-block

A **mixture-of-experts (MoE)** layer replaces the single MLP with many expert MLPs plus a learned **router** that sends each token to only the top-k experts (often k = 1–2). Total parameters grow a lot while **compute per token stays roughly constant**, because only the selected experts run (sparse activation). Challenges: **load balancing** (auxiliary losses keep experts evenly used), communication costs, and memory, since all experts must still be stored.

?recall How does an MoE layer increase parameters without proportionally increasing compute per token?
= A router activates only the top-k of many experts for each token, so most parameters sit idle for any given token.

?explain Why do MoE models add a load-balancing loss?
= Without it the router tends to collapse onto a few experts, wasting capacity and overloading some devices.
