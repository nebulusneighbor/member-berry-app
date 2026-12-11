---
id: nn-1
title: AI 2: Neural Network Fundamentals
subject: AI & Neural Networks
level: 2
start: paused
track: AI & Neural Networks · 2 · Neurons to trained networks
description: Following the CSCI 5922 (Neural Networks & Deep Learning) lecture sequence and Kamath et al.'s Deep Learning for NLP and Speech — learning problems and evaluation, artificial neurons and the perceptron, multilayer networks and activation functions, loss functions, gradient descent and backpropagation worked through, initialization, model capacity and the bias–variance trade-off, hyperparameter tuning and learning curves, and regularization (weight decay, early stopping, augmentation, ensembles, dropout, batch norm).
---

## Resources
- csci5922 | [CSCI 5922 Neural Networks & Deep Learning: course content (Gurari)](https://home4.cs.colorado.edu/~DrG/Courses/NeuralNetworksAndDeepLearning/CourseContent.html) | CU Boulder · your course slides on T7 | course
- dlbook | [Goodfellow, Bengio & Courville, Deep Learning](https://www.deeplearningbook.org/) | MIT Press (free online) | book
- kamath | [Kamath, Liu & Whitaker, Deep Learning for NLP and Speech Recognition (Springer, 2019)](https://link.springer.com/book/10.1007/978-3-030-14596-5) | Springer · in your library | book
- playground | [TensorFlow Playground](https://playground.tensorflow.org/) | Google | site
- nielsen | [Nielsen, Neural Networks and Deep Learning (free online)](https://neuralnetworksanddeeplearning.com/) | Michael Nielsen | book

# Learning problems and evaluation {#ml-setup}
group: foundations
tags: machine learning, evaluation
source: csci5922

Machine learning designs models that **generalize** to unseen data.
- **Supervised**: classification (spam, diagnosis, sentiment), regression; **unsupervised**: clustering, dimensionality reduction, density estimation; also self-supervised and reinforcement learning.
- **Binary classification evaluation** from the **confusion matrix** (TP, FP, TN, FN):
  - accuracy = (TP + TN)/N (misleading with class imbalance);
  - **precision** = TP/(TP + FP) (of predicted positives, how many are right);
  - **recall/sensitivity** = TP/(TP + FN) (of real positives, how many are found);
  - specificity = TN/(TN + FP); **F1** = harmonic mean of precision and recall;
  - ROC/AUC across thresholds; precision–recall curves for rare positives.
- Key ingredients of deep learning's success: **big labelled datasets** (ImageNet), **compute** (GPUs), and **algorithmic advances** (ReLU, dropout, better initialization, normalization).

?apply A cancer screen flags 100 people; 20 truly have cancer, and it missed 5 others who did. Compute precision and recall.
= TP = 20, FP = 80, FN = 5 → precision = 20/100 = 0.20; recall = 20/25 = 0.80.

?explain Why is accuracy misleading for imbalanced data?
= If 99% of emails are not spam, predicting "not spam" always gives 99% accuracy while finding no spam; precision, recall or F1 reveal the failure.

# Artificial neurons and the perceptron {#perceptron}
group: neurons
tags: perceptron, history
source: csci5922
requires: ml-setup, neuroscience-1/neurons

- **Biological inspiration**: dendrites gather inputs, the soma integrates, the axon fires if a threshold is exceeded.
- **McCulloch–Pitts neuron (1943)**: binary inputs, fixed weights, threshold → output 0/1; can compute AND, OR, NOT, but has no learning.
- **Rosenblatt's perceptron (1958)**: a **linear threshold unit** ŷ = step(w·x + b) with a learning rule. For each example, if wrong: **w ← w + η (y − ŷ) x**, b ← b + η (y − ŷ). Repeat for epochs until no errors.
- **Perceptron convergence theorem**: if the data are **linearly separable**, the rule finds a separating hyperplane in finitely many updates.
- Choices: learning rate η, initialization, order of examples, number of epochs.

?apply A perceptron with w = (0, 0), b = 0, η = 1 sees x = (1, 2) with label y = 1 and predicts 0 (step(0) = 0). Update it.
= w ← (0,0) + 1·(1−0)·(1,2) = (1, 2); b ← 0 + 1 = 1.

?recall What does the perceptron convergence theorem guarantee?
= If the training data are linearly separable, the perceptron learning rule finds a separating boundary in a finite number of updates.

# Multilayer networks and the XOR problem {#mlp}
group: neurons
tags: architecture
source: csci5922
requires: perceptron

**XOR** is not linearly separable, so no single perceptron computes it. Solution: **hidden layers** of neurons whose outputs feed further neurons.
- A **fully connected feedforward network** (multilayer perceptron) computes h = σ(W₁x + b₁), ŷ = f(W₂h + b₂).
- **Hidden layers alone are not enough**: without a **non-linear activation**, stacked linear layers collapse into one linear map.
- XOR with two hidden units: one computes OR, one computes NAND, the output computes AND of those.
- **Universal approximation theorem**: one hidden layer with enough units and a non-linear activation can approximate any continuous function on a compact domain — but says nothing about how many units, whether training finds the weights, or generalization. Depth often represents functions far more efficiently than width.

?explain Why do we need non-linear activations?
= A composition of linear maps is linear, so without non-linearities a deep network is no more expressive than one linear layer.

?recall What does the universal approximation theorem not tell you?
= How many units are needed, whether gradient descent will find good weights, or whether the network will generalize.

# Activation functions and output layers {#activations}
group: neurons
tags: activations
source: csci5922
requires: mlp

| activation | formula | range | notes |
|---|---|---|---|
| sigmoid | 1/(1+e^−z) | (0, 1) | saturates; gradient ≤ 0.25; not zero-centred |
| tanh | (e^z − e^−z)/(e^z + e^−z) | (−1, 1) | zero-centred; still saturates |
| ReLU | max(0, z) | [0, ∞) | cheap, non-saturating for z > 0; "dead" units |
| leaky ReLU / PReLU | max(αz, z) | ℝ | avoids dead units |
| GELU / Swish | z·Φ(z), z·σ(z) | ℝ | smooth; used in transformers |

**Output layer chosen by task**: linear (regression); **sigmoid** (binary classification, outputs P(y = 1)); **softmax** (multiclass, probabilities summing to 1); multi-label → independent sigmoids.

?apply Which output activation and how many units for classifying images into 10 digit classes?
= 10 units with softmax.

?explain Why did ReLU help train deep networks?
= Its gradient is 1 for positive inputs, so gradients don't shrink through many layers as with saturating sigmoid/tanh, and it is cheap to compute.

# Loss functions {#loss-functions}
group: training
tags: loss
source: csci5922
requires: activations, ml-modern/loss

The **objective (loss) function** scores how wrong the model is; training minimizes it.
- **Mean squared error** ½(ŷ − y)² for regression (Gaussian noise assumption); MAE/Huber are robust to outliers.
- **Binary cross-entropy** −[y log ŷ + (1 − y) log(1 − ŷ)] with sigmoid.
- **Categorical cross-entropy** −Σ yₖ log ŷₖ with softmax (= negative log-likelihood of the true class).
- Cross-entropy pairs with sigmoid/softmax because the gradient w.r.t. logits is simply **ŷ − y**, avoiding saturation slowdowns that MSE + sigmoid suffers.
- Others: hinge (SVM), focal loss (class imbalance), contrastive/triplet (embeddings), KL divergence.

?recall What is the gradient of softmax + cross-entropy with respect to the logits?
= ŷ − y (predicted probabilities minus the one-hot target).

?explain Why is cross-entropy preferred to MSE for classification with sigmoid outputs?
= With MSE the gradient is multiplied by σ′(z), which is tiny when the unit saturates on a confidently wrong answer; cross-entropy cancels that term, so learning is fast when the model is badly wrong.

# Gradient descent {#gradient-descent-nn}
group: training
tags: optimization
source: csci5922
requires: loss-functions, calculus-1/chain-rule

Update every parameter against the gradient: **θ ← θ − η ∇θ L**.
- **How much** to update: the **learning rate** η. Too large diverges or oscillates; too small is slow. Use schedules (step decay, cosine, warm-up).
- **How often**: **batch** GD (whole dataset per step: stable, slow), **stochastic** GD (one example: noisy, fast, can escape shallow minima), **mini-batch** (e.g. 32–512: GPU-efficient compromise).
- **Momentum** accumulates a velocity (v ← βv + ∇L; θ ← θ − ηv) to damp oscillations; **Nesterov** looks ahead; adaptive methods **AdaGrad, RMSProp, Adam** scale steps per parameter.
- An **epoch** is one pass through the training data. Stop when validation loss stops improving.

?compare Batch, stochastic and mini-batch gradient descent?
= Batch uses all data per update (exact gradient, slow, memory heavy); stochastic uses one example (noisy, many cheap updates); mini-batch uses a small subset (good GPU use, moderate noise), the standard in practice.

?apply Training loss jumps around and grows. What do you try first?
= Lower the learning rate (and check for bugs such as an unnormalized input or wrong loss).

# Backpropagation worked through {#backprop-worked}
group: training
tags: backpropagation
source: csci5922
requires: gradient-descent-nn, ml-modern/backprop

**Backpropagation** computes all gradients efficiently with the chain rule, reusing intermediate results:
1. **Forward pass**: compute and store each layer's z = Wa + b and a = σ(z), then the loss.
2. **Backward pass**: start from ∂L/∂ŷ; for each layer going backwards compute δ = ∂L/∂z = (Wᵀ_{next} δ_next) ⊙ σ′(z); then ∂L/∂W = δ aᵀ_{prev}, ∂L/∂b = δ.
3. **Update** weights with gradient descent; repeat with new examples.

Cost ≈ 2–3× a forward pass, regardless of the number of parameters (versus one pass per parameter for finite differences). Modern frameworks do this with **automatic differentiation** on a computational graph.

**Initialization** matters: all-zero weights make units in a layer identical (symmetry) so they learn the same thing; use small random weights scaled to fan-in: **Xavier/Glorot** (tanh/sigmoid, Var = 1/fan_in or 2/(fan_in+fan_out)) and **He** (ReLU, Var = 2/fan_in).

?apply For a single sigmoid neuron with loss L = ½(a − y)², a = σ(z), z = wx + b, write ∂L/∂w.
= ∂L/∂w = (a − y) · σ(z)(1 − σ(z)) · x.

?explain Why not initialize all weights to zero?
= Every unit in a layer would compute the same output and receive the same gradient, so they would stay identical (symmetry is never broken).

# Model capacity, overfitting and underfitting {#capacity}
group: generalization
tags: overfitting
source: csci5922
requires: backprop-worked, ml-modern/bias-variance

**Capacity** is the range of functions a model can fit (more layers/units → higher capacity).
- **Underfitting**: high training and validation error (high bias). Remedies: bigger model, train longer, better features, less regularization.
- **Overfitting**: low training error, high validation error (high variance, memorizing noise). Remedies: more data or augmentation, regularization, smaller model, early stopping.
- The **generalization gap** = validation error − training error.
- **No free lunch**: no algorithm is best for every task; inductive biases (convolution for images, recurrence for sequences) are what make deep learning work.
- Modern twist: very large networks can show **double descent**: test error falls again past the interpolation threshold.

?apply Training accuracy 99%, validation 72%. Diagnose and suggest two fixes.
= Overfitting (large generalization gap): add data or augmentation, add regularization (weight decay, dropout), or stop earlier/use a smaller model.

?recall What are the signs of underfitting?
= Both training and validation errors are high and close together.

# Hyperparameter tuning and learning curves {#tuning}
group: generalization
tags: methodology
source: csci5922
requires: capacity, ml-modern/data-splits

- **Hyperparameters** (learning rate, layers, units, batch size, regularization strength) are chosen on a **validation set**, never the test set. The **test set** is touched once, for the final estimate.
- **k-fold cross-validation** limits the influence of one particular split; **stratified** splits preserve class proportions.
- Search: **grid**, **random** (better when few hyperparameters matter), **Bayesian optimization**, successive halving/Hyperband.
- **Learning curves** (loss vs epochs, train and validation):
  - both falling → keep training;
  - validation rising while training falls → overfitting, stop early;
  - both flat and high → underfitting or learning rate too low;
  - loss exploding/NaN → learning rate too high or numerical bug;
  - very noisy → batch too small or learning rate too high.

?explain Why must the test set not be used for tuning?
= Choosing hyperparameters on it leaks information, so its error is no longer an unbiased estimate of performance on new data.

?apply Validation loss reaches its minimum at epoch 12 and rises after. What do you do?
= Use early stopping: keep the weights from about epoch 12 (and consider more regularization).

# Weight decay and early stopping {#weight-decay}
group: regularization
tags: regularization
source: csci5922
requires: capacity, ml-modern/regularization

**Regularization** is any change that reduces generalization error but not training error, by preferring some functions over others.
- Overfit models tend to have **large weights**. **L2 regularization (weight decay)** adds α‖w‖²/2 to the loss, so each step shrinks weights toward zero. **L1** adds α‖w‖₁ and drives weights to exactly zero (sparsity). Usually biases are not penalized.
- Geometric view: the solution is where the loss contours touch the constraint region (circle for L2, diamond for L1, whose corners give sparsity).
- Choose α on the validation set.
- **Early stopping** monitors validation loss and keeps the best weights; it limits how far weights travel from initialization and acts like L2 regularization.

?compare L1 versus L2 regularization?
= L2 shrinks all weights smoothly (no exact zeros); L1 pushes many weights to exactly zero, giving sparse models and implicit feature selection.

?explain Why does early stopping act as a regularizer?
= With a limited number of small gradient steps from small initial weights, parameters can't grow large, which constrains the effective capacity, similar to an L2 penalty.

# Data augmentation and ensembles {#augmentation-ensembles}
group: regularization
tags: regularization, data
source: csci5922
requires: weight-decay

- **More data** is the best regularizer. **Augmentation** creates label-preserving variants: crops, flips, colour jitter (AlexNet used random crops, flips and PCA colour noise), noise, time stretching for audio. **Match augmentation to the data**: flipping a "6" makes a "9"; mirroring text breaks it.
- **Ensembles** ("wisdom of the crowd"): average several models; errors that are not perfectly correlated cancel, lowering variance.
- **Bagging**: train each model on a bootstrap sample (sampling with replacement). Limitation: training and storing many large networks is expensive.
- Also: snapshot ensembles, averaging checkpoints.

?apply Is horizontal flipping a sensible augmentation for chest X-rays?
= Not without care: anatomy is asymmetric (heart on the left), so flips can create unrealistic images; prefer small rotations, intensity changes or crops.

?explain Why does an ensemble usually beat its members?
= Averaging models whose errors are partly independent reduces variance; the mean prediction errs less than a typical member.

# Dropout {#dropout}
group: regularization
tags: regularization
source: csci5922
requires: augmentation-ensembles

During training, **dropout** sets each unit's output to zero with probability p (e.g. 0.5 for fully connected layers, 0.1–0.3 elsewhere), sampling a new mask every mini-batch.
- Interpretation: trains an exponential **ensemble of subnetworks** that share weights, a cheap approximation of bagging.
- Prevents **co-adaptation**: units can't rely on specific partners, so features become more robust.
- At test time use all units; with **inverted dropout** (standard), activations are scaled by 1/(1 − p) during training so no test-time scaling is needed.
- For CNNs, **spatial dropout** drops whole feature maps (neighbouring pixels are correlated). MC dropout at test time gives uncertainty estimates.

?compare Dropout versus bagging?
= Bagging trains independent models on bootstrap samples; dropout trains many weight-sharing subnetworks on the same data, one random subnetwork per step, which is far cheaper.

?recall What does inverted dropout do?
= Divides the kept activations by (1 − p) during training so the expected activation matches test time, when no units are dropped.

# Batch normalization {#batchnorm-nn}
group: regularization
tags: normalization
source: csci5922
requires: dropout, ml-modern/normalization

Features on very different scales make optimization hard. Beyond standardizing inputs, **batch normalization** normalizes activations inside the network:
- **Training**: for each feature over the mini-batch, x̂ = (x − μ_B)/√(σ²_B + ε), then y = γx̂ + β with learned scale γ and shift β (so the layer can undo the normalization if useful).
- **Test time**: use running averages of μ and σ² collected during training (outputs no longer depend on the batch).
- Benefits: higher learning rates, faster convergence, less sensitivity to initialization, a mild regularizing effect (batch noise).
- Limitations: depends on batch size (poor with tiny batches), train/test discrepancy, awkward for RNNs; **layer norm** (transformers), group norm and instance norm avoid batch dependence.

?recall What does batch norm do differently at test time?
= It uses running estimates of the mean and variance from training instead of the current batch's statistics.

?explain Why does batch norm include learnable γ and β?
= So normalization doesn't restrict what the layer can represent: the network can learn any scale and offset, including the identity.
