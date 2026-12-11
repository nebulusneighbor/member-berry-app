---
id: nn-2
title: AI 3: Deep Networks for Vision, Sequences & Language
subject: AI & Neural Networks
level: 3
start: paused
track: AI & Neural Networks · 3 · Architectures that exploit structure
description: Following CSCI 5922 lectures 6–13 and Kamath et al. — convolution mechanics, padding/stride and pooling; the CNN lineage from the Neocognitron and LeNet to AlexNet, VGG and ResNet; vanishing gradients; what CNNs learn and how to visualize it; transfer learning and fine-tuning; GPUs; object detection (R-CNN family, IoU, mAP) and segmentation; RNNs, LSTMs and GRUs; text representation and word embeddings (word2vec); sequence-to-sequence models with Bahdanau and Luong attention; and speech recognition with CTC.
---

## Resources
- csci5922b | [CSCI 5922 Neural Networks & Deep Learning: course content (Gurari)](https://home4.cs.colorado.edu/~DrG/Courses/NeuralNetworksAndDeepLearning/CourseContent.html) | CU Boulder · your course slides on T7 | course
- kamath2 | [Kamath, Liu & Whitaker, Deep Learning for NLP and Speech Recognition (Springer, 2019)](https://link.springer.com/book/10.1007/978-3-030-14596-5) | Springer · in your library | book
- cs231n | [Stanford CS231n: CNNs for Visual Recognition (notes)](https://cs231n.github.io/) | Stanford | course
- cs224n | [Stanford CS224N: NLP with Deep Learning](https://web.stanford.edu/class/cs224n/) | Stanford | course
- resnet | [He et al. (2015), Deep Residual Learning for Image Recognition](https://arxiv.org/abs/1512.03385) | arXiv | paper
- word2vec | [Mikolov et al. (2013), Efficient Estimation of Word Representations](https://arxiv.org/abs/1301.3781) | arXiv | paper
- bahdanau | [Bahdanau, Cho & Bengio (2014), Neural Machine Translation by Jointly Learning to Align and Translate](https://arxiv.org/abs/1409.0473) | arXiv | paper
- fasterrcnn | [Ren et al. (2015), Faster R-CNN](https://arxiv.org/abs/1506.01497) | arXiv | paper

# Why convolution: spatial data and the visual system {#conv-motivation}
group: cnn
tags: CNN, history
source: csci5922b
requires: nn-1/mlp, neuroscience-2/visual-cortex

**Spatial data** (images, spectrograms, video) has local structure: nearby pixels are related and patterns can appear anywhere.
- Fully connected layers ignore this and explode in size: a 224×224×3 image into 1,000 units needs ~150 million weights in one layer.
- **Inspiration**: Hubel & Wiesel's **simple cells** (oriented edges in small receptive fields) and **complex cells** (same feature, position-tolerant). Fukushima's **Neocognitron (1980)** stacked S-cells (feature extraction) and C-cells (pooling) — the blueprint for CNNs, trained without backprop.
- Convolutional layers use **local connectivity** (each unit sees a small patch) and **weight sharing** (the same filter slides over the whole image), giving **translation equivariance** and far fewer parameters.

?explain What two properties make convolutional layers efficient for images?
= Local connectivity (units see small patches) and weight sharing (the same filter is applied everywhere), which cut parameters drastically and detect a feature wherever it appears.

?recall What did the Neocognitron contribute?
= An architecture of alternating feature-extracting (S) and pooling (C) layers modelled on simple and complex cells, the precursor of CNNs.

# Convolution mechanics {#conv-mechanics}
group: cnn
tags: CNN
source: csci5922b
requires: conv-motivation, ml-modern/cnn

- A grayscale image is an H×W array (8-bit: 0–255); RGB is H×W×3.
- A **filter (kernel)** of size k×k×C_in slides across the input; at each position output = Σ (weights × patch) + bias (technically cross-correlation). Each filter produces one **feature map**; C_out filters → C_out channels.
- **Output size**: O = ⌊(W − K + 2P)/S⌋ + 1 for input width W, kernel K, padding P, stride S.
- **Padding** ("same": P = (K−1)/2 for stride 1) stops the input shrinking layer by layer; **stride** > 1 downsamples.
- Parameters per conv layer: (K·K·C_in + 1)·C_out — independent of image size.
- **Pooling** summarizes neighbourhoods (max pooling 2×2 stride 2 halves width and height), giving robustness to small shifts and reducing computation; applied per channel and has no parameters.
- Stacking layers grows the **receptive field**: early filters detect edges and colours, later ones textures, parts and objects.

?apply Input 32×32×3, 10 filters of 5×5, stride 1, no padding. Output shape and number of parameters?
= Output (32 − 5)/1 + 1 = 28 → 28×28×10; parameters = (5·5·3 + 1)·10 = 760.

?apply What padding keeps a 3×3 convolution with stride 1 from shrinking the input?
= P = 1 ("same" padding).

# The CNN lineage: LeNet to AlexNet {#lenet-alexnet}
group: cnn-history
tags: CNN, history
source: csci5922b
requires: conv-mechanics

- **LeNet-5** (LeCun 1998) on **MNIST** handwritten digits: conv → pool → conv → pool → FC, trained end-to-end with backprop (the key novelty over the Neocognitron); deployed to read bank cheques.
- **ImageNet** challenge (ILSVRC): 1.2 million images, 1,000 classes — far harder than MNIST (colour, clutter, scale).
- **AlexNet** (Krizhevsky, Sutskever & Hinton 2012) cut top-5 error from ~26% to ~15%, launching the deep learning era. Ingredients: deeper network (5 conv + 3 FC, 60M parameters), **ReLU** (non-saturating, ~6× faster training), **dropout**, heavy **data augmentation**, training on **two GPUs**, local response normalization, overlapping pooling.
- The **vanishing gradient problem** (sigmoid's derivative ≤ 0.25 multiplies across layers) made deeper networks hard to train; ReLU, careful initialization, normalization and skip connections are the remedies.

?recall Name four ingredients of AlexNet's success.
= ReLU activations, dropout, data augmentation and GPU training (plus a larger, deeper network trained on ImageNet).

?explain Why do sigmoid networks suffer vanishing gradients?
= Backprop multiplies by σ′(z) ≤ 0.25 at each layer, so gradients shrink exponentially with depth and early layers barely learn.

# Deeper CNNs: VGG, Inception and ResNet {#deep-cnns}
group: cnn-history
tags: CNN, architecture
source: resnet
requires: lenet-alexnet, ml-modern/residual

- **VGG** (2014): only 3×3 convolutions stacked deeply (16–19 layers). Two 3×3 layers see a 5×5 region with fewer parameters and more non-linearity.
- **GoogLeNet/Inception** (2014): parallel 1×1, 3×3, 5×5 branches; **1×1 convolutions** reduce channels cheaply; global average pooling replaces big FC layers.
- **ResNet** (2015): **residual blocks** output F(x) + x. Identity skip connections give gradients a direct path, so 50–152+ layer networks train; deeper plain networks had *higher training error* (the degradation problem), which residuals fixed. Bottleneck blocks (1×1 → 3×3 → 1×1).
- Later: DenseNet, EfficientNet (compound scaling), and vision transformers (ViT) that treat image patches as tokens.

?explain What problem did ResNet solve, and how?
= Very deep plain networks trained worse (degradation/vanishing gradients); residual connections let each block learn a correction F(x) added to its input, giving gradients a shortcut and making identity mappings easy.

?recall Why does VGG use stacks of 3×3 filters?
= Stacked small filters cover the same receptive field as a larger one with fewer parameters and more non-linear layers.

# What CNNs learn and how to see it {#cnn-visualization}
group: cnn
tags: interpretability
source: csci5922b
requires: deep-cnns

Tricks for interpreting learned representations:
- **Visualize first-layer filters**: AlexNet's 96 conv1 filters look like oriented edges, Gabor-like gratings and colour blobs (like V1).
- **Activation maps**: show which locations excite a filter for a given image.
- **Maximally activating images/patches**: find dataset images that most excite a unit (deeper units respond to faces, text, wheels).
- **Nearest neighbours in feature space**: images with similar FC7 (penultimate-layer) vectors are semantically similar even when pixels differ.
- **Dimensionality reduction** of features (PCA, t-SNE) shows classes clustering.
- **Saliency and attribution**: gradient saliency maps, Grad-CAM, occlusion; feature visualization by gradient ascent on the input.

?recall What do the first-layer filters of a trained CNN typically look like?
= Oriented edge detectors, Gabor-like gratings and colour blobs, much like simple cells in V1.

?explain Why is retrieving images by penultimate-layer (FC7) similarity revealing?
= Neighbours share meaning rather than raw pixels, showing that the network's late features encode semantic categories.

# Transfer learning and fine-tuning {#transfer-learning}
group: practice
tags: transfer learning
source: csci5922b
requires: cnn-visualization

Training large networks needs lots of data and compute. Instead, reuse networks pretrained on big datasets (ImageNet):
- **Pretrained features**: remove the classifier head and use the penultimate activations as generic features for a new task (e.g. with a linear classifier or SVM).
- **Fine-tuning**: continue training some or all pretrained weights on the new data with a **smaller learning rate**.
- **Freeze vs fine-tune**: small dataset similar to the source → freeze most layers, train the head; large dataset or different domain → fine-tune more layers. Early layers (edges, textures) transfer best; later layers are task-specific.
- Kamath et al. distinguish **transductive** settings (domain adaptation: same task, different data distribution) and **inductive** ones (multitask learning, self-taught learning).
- **Hardware**: GPUs (thousands of cores for parallel matrix multiplications), then TPUs; frameworks (PyTorch, Keras) made experimentation easy.

?apply You have 500 labelled X-ray images. How would you use an ImageNet-pretrained ResNet?
= Replace the final layer, freeze most early layers, train the new head (with augmentation), then optionally unfreeze the top blocks and fine-tune with a small learning rate.

?explain Why do early layers transfer better than later ones?
= Early layers learn generic features (edges, colours, textures) useful for almost any images; later layers encode features specific to the source classes.

# Object detection {#object-detection}
group: vision-tasks
tags: detection
source: fasterrcnn
requires: transfer-learning

**Classification** says *what*; **detection** says what and **where** (bounding boxes); **segmentation** labels pixels.
- **Evaluation**: **IoU** = area of overlap / area of union between predicted and true boxes (a hit if IoU ≥ 0.5 in PASCAL VOC); **mAP** = mean over classes of average precision (area under the precision–recall curve).
- Naive **sliding windows** at many scales are too slow.
- **R-CNN** (2014): ~2,000 region proposals (selective search) → warp each → CNN features → per-class SVMs + bounding-box regression. Slow (a CNN pass per region), multi-stage training.
- **Fast R-CNN**: one CNN pass over the image, **RoI pooling** of each proposal from the feature map, single-stage training with a **multi-task loss** (classification + localization).
- **Faster R-CNN**: a **region proposal network** with anchor boxes shares the features, making it nearly real-time.
- One-stage detectors (**YOLO**, SSD, RetinaNet with focal loss) predict boxes directly; **non-maximum suppression** removes duplicates.

?apply Predicted box covers 60 units², true box 40 units², overlap 30 units². IoU?
= Union = 60 + 40 − 30 = 70; IoU = 30/70 ≈ 0.43 — below the usual 0.5 threshold.

?recall What did Faster R-CNN add over Fast R-CNN?
= A learned region proposal network sharing the convolutional features, replacing slow external proposal methods.

# Semantic and instance segmentation {#segmentation}
group: vision-tasks
tags: segmentation
source: csci5922b
requires: object-detection

- **Semantic segmentation**: a class for every pixel. **Instance segmentation**: also separate individual objects (Mask R-CNN adds a mask branch to Faster R-CNN). **Panoptic** combines both.
- **Fully convolutional networks (FCN)**: replace FC layers with convolutions so any input size works; the output is a coarse class map that must be **upsampled**.
- **Upsampling**: nearest-neighbour, bilinear interpolation, max-unpooling (remember pooling locations), **transposed convolution** (learned).
- **Encoder–decoder** with **skip connections** (U-Net) recovers fine detail lost by downsampling; dominant in medical imaging.
- Applications: self-driving, rotoscoping, disease diagnosis, construction safety.

?explain Why do segmentation networks need skip connections from encoder to decoder?
= Downsampling loses spatial detail; skip connections reinject high-resolution features so boundaries can be placed precisely.

?compare Semantic versus instance segmentation?
= Semantic segmentation labels each pixel with a class (all people are "person"); instance segmentation also distinguishes individual objects (person 1, person 2).

# Recurrent neural networks {#rnns}
group: sequences
tags: RNN
source: csci5922b
requires: nn-1/backprop-worked, ml-modern/rnn

**Sequences** have arbitrary length and order matters (text, speech, music, sensor data). Task shapes: **one-to-many** (image captioning, music generation), **many-to-one** (sentiment), **many-to-many** (translation, tagging).
- An **RNN** keeps a hidden state: **h_t = tanh(W_hh h_{t−1} + W_xh x_t + b)**, output y_t = W_hy h_t. The **same weights at every time step** (parameter sharing across time).
- **Training**: unroll through time and apply **backpropagation through time (BPTT)**; the loss sums over steps (many-to-many). Truncated BPTT limits the unroll length.
- Character-level language model: predict the next character; at test time **sample** a character, feed it back in.
- Problem: gradients are multiplied by W_hh repeatedly → **vanishing** (can't learn long-term dependencies) or **exploding** gradients (fix by **gradient clipping**).

?recall How does an RNN share parameters?
= It applies the same weight matrices at every time step, with the hidden state carrying information forward.

?explain Why can't vanilla RNNs learn long-term dependencies well?
= Backprop through many steps repeatedly multiplies by the recurrent weights and activation derivatives, so gradients from distant steps vanish (or explode).

# LSTMs and GRUs {#lstm-gru}
group: sequences
tags: LSTM
source: kamath2
requires: rnns

**LSTM** (Hochreiter & Schmidhuber 1997) adds a **cell state** c_t, an additive memory path, controlled by sigmoid **gates**:
- **forget gate** f_t: what to erase from c_{t−1};
- **input gate** i_t with candidate g_t: what to write;
- **output gate** o_t: what to expose; h_t = o_t ⊙ tanh(c_t).
- c_t = f_t ⊙ c_{t−1} + i_t ⊙ g_t. Because the update is additive, gradients can flow across many steps (when f ≈ 1).

**GRU** (Cho 2014): merges cell and hidden state, uses **update** and **reset** gates; fewer parameters, often similar performance.

Variants: **bidirectional** RNNs (read forwards and backwards for tagging/encoding), **stacked/deep** RNNs. Your course's final project used LSTMs for music (MIDI) generation.

?recall What are the three gates of an LSTM?
= Forget, input and output gates.

?explain How does the LSTM cell state ease vanishing gradients?
= The cell state is updated additively (f ⊙ c_{t−1} + i ⊙ g), so with the forget gate near 1 the gradient passes through many steps without repeated squashing multiplications.

# Representing text and word embeddings {#word-embeddings}
group: language
tags: NLP, embeddings
source: word2vec
requires: rnns, ml-modern/tokenization

- **Pre-processing**: tokenization, lowercasing, stop-word removal, stemming/lemmatization (Kamath ch. 3); modern systems use **subword** tokenizers (BPE, WordPiece).
- **One-hot** vectors are huge (vocabulary size), sparse and treat every pair of words as equally different ("cat" is as far from "kitten" as from "car").
- **Distributional hypothesis** (Firth): "you shall know a word by the company it keeps". Learn a dense **embedding matrix** (vocab × d, d ≈ 100–300) mapping words to vectors where similar words are close.
- **Neural language model** (Bengio 2003): predict the next word from previous embeddings.
- **word2vec** (Mikolov 2013): **CBOW** predicts a word from its context; **skip-gram** predicts context words from a word. Efficiency tricks: **negative sampling**, hierarchical softmax, subsampling frequent words.
- Surprising finding: **linear analogies**: vec(king) − vec(man) + vec(woman) ≈ vec(queen).
- **GloVe** (global co-occurrence factorization), **fastText** (subword n-grams for rare words).
- Limitations: one vector per word regardless of sense ("bank"), social biases learned from text → **contextual embeddings** (ELMo, BERT).

?compare CBOW versus skip-gram?
= CBOW predicts the centre word from its surrounding words (fast, good for frequent words); skip-gram predicts the surrounding words from the centre word (better for rare words).

?explain What limitation of static word embeddings do contextual models fix?
= Static embeddings give each word one vector regardless of meaning in context; contextual models produce a different vector for "bank" in "river bank" and "bank loan".

# Sequence-to-sequence models and attention {#seq2seq-attention}
group: language
tags: attention, translation
source: bahdanau
requires: lstm-gru, word-embeddings

**Machine translation** with **encoder–decoder** RNNs (Sutskever et al. 2014): the encoder compresses the source sentence into one fixed vector; the decoder generates the translation from it.
- **Problem**: performance drops as sentences get longer — one vector is a bottleneck.
- **Soft attention** (Bahdanau 2014): at each decoder step compute alignment scores between the decoder state and **every encoder hidden state**, softmax them into weights α, and form a **context vector** c = Σ αᵢ hᵢ that feeds the prediction.
- **Bahdanau** (additive): score = vᵀ tanh(W[s; h]), uses a bidirectional encoder and the previous decoder state. **Luong** (multiplicative): score = sᵀWh or dot product, uses the current decoder state; simpler and faster. **Google NMT** (2016): deep stacked LSTMs with attention and residual connections.
- Attention weights can be **visualized** as alignment matrices (largely diagonal, with reorderings for e.g. adjective–noun order).
- This led to the transformer: attention alone, no recurrence (AI 4).

?explain What bottleneck does attention remove in seq2seq models?
= Squeezing the whole source sentence into one fixed vector; attention lets each output step look directly at all encoder states and weight the relevant ones.

?compare Bahdanau versus Luong attention?
= Bahdanau uses an additive (small feed-forward) score with the previous decoder state; Luong uses multiplicative/dot-product scores with the current decoder state, which is cheaper.

# Speech recognition {#speech-recognition}
group: language
tags: speech, ASR
source: kamath2
requires: seq2seq-attention, lstm-gru

Kamath et al. (chs. 8 and 12):
- **Features**: audio → frames (~25 ms windows, 10 ms hop) → spectrogram → **mel filterbanks** / MFCCs.
- **Classical ASR**: acoustic model (HMM states with GMM, later DNN emissions — the **hybrid HMM–DNN**), pronunciation lexicon and an **n-gram language model**, decoded with a weighted search (Viterbi/WFST).
- **End-to-end ASR** maps audio directly to characters/subwords:
  - **CTC** (connectionist temporal classification) adds a **blank** symbol and sums over all alignments, so no frame-level labels are needed (Deep Speech).
  - **Attention encoder–decoders** (Listen, Attend and Spell) and **RNN-Transducers** (streaming).
  - Today: transformer/conformer encoders, self-supervised pretraining (wav2vec 2.0), Whisper.
- Metric: **word error rate** = (substitutions + deletions + insertions)/reference words.

?recall What problem does CTC solve?
= Training without frame-level alignment: it introduces a blank symbol and sums the probability of all alignments that collapse to the target transcript.

?apply Reference "the cat sat" (3 words), hypothesis "the cat sat down". WER?
= One insertion / 3 reference words ≈ 33%.
