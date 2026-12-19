For full paper list (not now, but I'm sure there will be more great work in the future), please refer to my [Google Scholar](https://scholar.google.com/citations?user=OUAMdYcAAAAJ&hl=en).

<div class="publication-item">
  <div class="publication-title">
    <h3>MiniMax-M4: Scaling Model Intelligence Under Compute Constraints</h3>
    <button class="abstract-btn">Abstract</button>
  </div>
  <div class="publication-meta">
    MiniMax Team (including <strong>Xuan Ouyang</strong>)
  </div>
  <div class="publication-venue">
    <em>MiniMax Technical Report, 2026</em>
  </div>
  <div class="publication-abstract">
    <span class="abstract-title">Abstract:</span>
    We present MiniMax-M4, an open-weight, natively multimodal Mixture-of-Experts (MoE) model with 2.74T total parameters, 66B active parameters per token, and a 1M-token context window. To continue scaling model intelligence, we maximize compute efficiency through deep model-system co-design while expanding our usable compute capacity across a broader range of accelerators. Through hardware-aware model design, we push training and inference workloads to the hardware power wall, achieving high compute utilization. To mitigate HBM capacity constraints across diverse hardware, we introduce MiniMax Sparse Attention 2 (MSA2) alongside MFlashKV, enabling runtime KV caches to be offloaded directly to SSDs without compromising latency. Building on these foundations, we adopt a scale-out-then-scale-in strategy to scale the compute devoted to reinforcement learning: we scale out across multiple clusters, collaborating with domain experts to train specialized models in parallel, and then scale in by consolidating their capabilities into a single unified model via multi-teacher on-policy distillation. Evaluations show that M4 advances the intelligence frontier of open-weight models, demonstrating competitive performance on long-horizon coding and agentic tasks while delivering high inference efficiency.
  </div>
  <div class="publication-links">
    <a href="https://arxiv.org/pdf/2612.11484" target="_blank">
      <i class="bi bi-file-earmark-text"></i> Paper
    </a>
    <a href="https://github.com/MiniMax-AI/MiniMax-M4" target="_blank">
      <i class="bi bi-github"></i> Code
    </a>
  </div>
</div>

<div class="publication-item">
  <div class="publication-title">
    <h3>OPUS: Towards Efficient and Principled Data Selection in Large Language Model Pre-training in Every Iteration</h3>
    <button class="abstract-btn">Abstract</button>
  </div>
  <div class="publication-meta">
     <strong>Xuan Ouyang</strong><span class="author-marker">*</span>, Shaobo Wang<span class="author-marker">*</span>,  Tianyi Xu<span class="author-marker">*</span>, Yuzheng Hu, Jialin Liu, Guo Chen, Tianyu Zhang, Junhao Zheng, Kexin Yang, Xingzhang Ren<span class="author-marker">†</span>, Dayiheng Liu<span class="author-marker">†</span>, Linfeng Zhang†<span class="author-marker">†</span>
  </div>
   <div class="publication-highlight">🏆 International Conference on Machine Learning (ICML), 2026, Oral (Top 0.7%).</div>
  <div class="publication-highlight">Top #1 Paper of the day at <a href="https://huggingface.co/papers/month/2026-02" target="_blank">Hugging Face Daily and Monthly Papers</a> (Feb.11 2026).</div>
  <div class="publication-abstract">
    <span class="abstract-title">Abstract:</span>
    As high-quality public text approaches exhaustion, a phenomenon known as the Data Wall, pre-training is shifting from <em>more tokens</em> to <em>better tokens</em>. However, existing methods either rely on heuristic static filters that ignore training dynamics, or use dynamic yet optimizer-agnostic criteria based on raw gradients. We propose <strong>OPUS</strong> (<strong>O</strong>ptimizer-induced <strong>P</strong>rojected <strong>U</strong>tility <strong>S</strong>election), a dynamic data selection framework that defines utility in the optimizer-induced update space. OPUS scores candidates by projecting their effective updates, shaped by modern optimizers, onto a target direction derived from a stable, in-distribution proxy. To ensure scalability, we employ Ghost technique with CountSketch for computational efficiency, and Boltzmann sampling for data diversity, incurring only 4.7% additional compute overhead. OPUS achieves remarkable results across diverse corpora, quality tiers, optimizers, and model scales. In pre-training of GPT-2 Large/XL on FineWeb and FineWeb-Edu with 30B tokens, OPUS outperforms industrial-level baselines and even full 200B-token training. Moreover, when combined with industrial-level static filters, OPUS further improves pre-training efficiency, even with lower-quality data. Furthermore, in continued pre-training of Qwen3-8B-Base on SciencePedia, OPUS achieves superior performance using only 0.5B tokens compared to full training with 3B tokens, demonstrating significant data efficiency gains in specialized domains.
  </div>
  <div class="publication-links">
    <a href="https://arxiv.org/pdf/2602.05400" target="_blank">
      <i class="bi bi-file-earmark-text"></i> Paper
    </a>
    <a href="javascript:void(0);" target="_blank">
      <i class="bi bi-github"></i> Code
    </a>
    <a href="https://yancyou.github.io/OPUS_page/" target="_blank">
      <i class="bi bi-globe"></i> Project Website
    </a>
    <a href="https://mp.weixin.qq.com/s/nJmToiIr3zpPB2fZ-9GgkQ" target="_blank">
      <i class="bi bi-newspaper"></i> Chinese News
    </a>
</div>
</div>

<div class="publication-item">
  <div class="publication-title">
    <h3>Loopback Transformer: Towards a Unified View of Residual Looped Transformers</h3>
    <button class="abstract-btn">Abstract</button>
  </div>
  <div class="publication-meta">
     <strong>Xuan Ouyang</strong><span class="author-marker">*</span>, Zefan Cai<span class="author-marker">*</span>, Chenlong Zhang, Cheng Luo, Ke Wan, Junjie Hu<span class="author-marker">†</span>
  </div>
  <div class="publication-venue">
    <em>International Conference on Learning Representations (ICLR), 2027</em>
  </div>
  <div class="publication-abstract">
    <span class="abstract-title">Abstract:</span>
    Looped Transformers reduce parameter count by repeatedly applying shared blocks, but parameter sharing alone does not determine how the results of repeated computation are reused. We take the depth-memory view of residual connections and analyze which representation is stored after each block application and how later reads weight it. A full block output contains both its input and its new update, so weighting that output also reweights the history already carried by the input. Reading individual updates instead, with the shared stack’s input kept on a separate path, gives separate controls over input strength, total update weight, and allocation across updates. The Loopback Transformer implements these controls: geometric decay sets the total update weight and supplies a recency prior, and attention learns how to allocate that weight. On ClimbMix, Loopback reaches lower validation loss than standard Transformer baselines with 40–75% of their Transformer parameters (excluding token embeddings and the output head) at reference scales from 191M to 3B, with training tokens and executed depth matched. It also has higher mean accuracy over thirteen downstream tasks at 1.4B and 3B. At 191M, 374M, and 778M, it has the lowest validation loss and the highest thirteen-task mean among the standard Transformer and seven looped residual designs.
  </div>
  <div class="publication-links">
    <a href="https://arxiv.org/pdf/2611.07226" target="_blank">
      <i class="bi bi-file-earmark-text"></i> Paper
    </a>
    <a href="https://github.com/yancyou/Loopback" target="_blank">
      <i class="bi bi-github"></i> Code
    </a>
    <a href="https://yancyou.github.io/Loopback_page" target="_blank">
      <i class="bi bi-globe"></i> Project Website
    </a>
  </div>
</div>

<div class="publication-item">
  <div class="publication-title">
    <h3>Test-Time Training with Next-Token Prediction</h3>
    <button class="abstract-btn">Abstract</button>
  </div>
  <div class="publication-meta">
     <strong>Xuan Ouyang</strong><span class="author-marker">*</span>, Zefan Cai<span class="author-marker">*</span>, Junjie Hu<span class="author-marker">†</span>
  </div>
  <div class="publication-venue">
    <em>Conference on Empirical Methods in Natural Language Processing (EMNLP), 2026 (Findings)</em>
  </div>
  <div class="publication-highlight"><a href="https://wdlctc.github.io/efficient-reasoning-2026/" target="_blank">Workshop on Efficient Reasoning at the Conference on Language Modeling (COLM), 2026, Spotlight</a></div>
  <div class="publication-abstract">
    <span class="abstract-title">Abstract:</span>
    Next-token prediction is the self-supervised signal that trains language models,
    and every observed prompt token provides the same signal at test time. We study
    whether this signal can define the inner-loop objective for test-time training (TTT) in
    pretrained long-context language models. Many TTT architectures require models
    to be trained with test-time adaptation in mind, limiting their direct applicability
    to released LLM checkpoints. While recent in-place TTT methods make fastweight adaptation possible for pretrained LLMs without redesigning the backbone,
    they leave a central question unresolved: what should each test-time write store?
    Existing recipes train the fast weight to match a learned local value proxy but
    they are not directly tied to the self-supervised next-token prediction signal. We
    introduce Test-Time Training with Next-Token Prediction (TTT-NTP), a drop-in fastweight adaptation method for pretrained LLMs that instead supervises updates
    using the model’s own next contextual hidden state. This makes each local write
    follow the same causal computation that supports next-token prediction: the
    value target is a pointwise linear projection of a single next-position contextual
    state. On RULER Full-13 (averaged over 4k, 8k, 16k, and 32k context lengths),
    TTT-NTP is the only method that consistently improves the released backbone
    across four models spanning three families and a 0.6–8B size range: Llama-3.1-8B
    (+3.9), Mistral-7B-v0.3 (+3.0), and the Qwen3 series (Qwen3-4B +4.1, Qwen3-0.6B
    +2.9). On the real-world LongBench-v2 long-document QA benchmark, TTT-NTP
    improves over the base model on both Llama-3.1-8B (+5.6) and Mistral-7B-v0.3
    (+3.7), while preserving commonsense and knowledge performance.
  </div>
  <div class="publication-links">
    <a href="https://arxiv.org/pdf/2606.21803" target="_blank">
      <i class="bi bi-file-earmark-text"></i> Paper
    </a>
    <a href="https://github.com/yancyou/TTT-NTP.git" target="_blank">
      <i class="bi bi-github"></i> Code
    </a>
  </div>
</div>

<div class="publication-item">
  <div class="publication-title">
    <h3>STEPS: Selective On-Policy Self-Distillation for Reasoning</h3>
    <button class="abstract-btn">Abstract</button>
  </div>
  <div class="publication-meta">
    Jiaxuan Wang, <strong>Xuan Ouyang</strong>, Zhiyu Chen, Yulan Hu<span class="author-marker">†</span>, Lan-Zhe Guo<span class="author-marker">†</span>
  </div>
  <div class="publication-venue">
    <em>International Conference on Learning Representations (ICLR), 2027</em>
  </div>
  <div class="publication-abstract">
    <span class="abstract-title">Abstract:</span>
    On-policy self-distillation (OPSD) uses a model as its own teacher under privileged context, providing token-level supervision on the model’s own reasoning trajectories. However, persistent all-token guidance can degrade training in our math RL setting. Such guidance may unnecessarily constrain non-critical tokens and reinforce biases induced by privileged information unavailable at inference. Motivated by these risks, we propose STEPS, a selective OPSD framework that controls the location, direction, and duration of distillation. STEPS identifies critical spans in student rollouts, applies forward KL to key spans or reverse KL to error spans, and gradually transitions to pure GRPO after a short distillation phase. Across four models from three families, STEPS improves mean accuracy over GRPO. On Qwen3-8B, it raises average accuracy across four math benchmarks and GPQA-Diamond by an absolute 2.76% with a strong annotator. Using the training policy as its own annotator yields an absolute mean gain of 1.90%, with an estimated 2.7% training-time overhead amortized over 300 steps. Controlled ablations support semantic span selection, class-specific KL directions, and the hand-off to GRPO. Together, these results support brief, targeted self-distillation as an efficient complement to reward-driven reasoning training.
  </div>
  <div class="publication-links">
    <a href="https://arxiv.org/pdf/2605.10194" target="_blank">
      <i class="bi bi-file-earmark-text"></i> Paper
    </a>
    <a href="javascript:void(0);" target="_blank">
      <i class="bi bi-github"></i> Code
    </a>
  </div>
</div>

<div class="publication-item">
  <div class="publication-title">
    <h3>MelTrim: Coarse-to-Fine Data Pruning for Speech Classification</h3>
    <button class="abstract-btn">Abstract</button>
  </div>
  <div class="publication-meta">
    Shaobo Wang<span class="author-marker">*</span>, Tianle Niu<span class="author-marker">*</span>, <strong>Xuan Ouyang</strong><span class="author-marker">*</span>, Xintong Li, Zhengkun Ge, Yue Min, Xiaoqian Liu, Hankun Wang, Linfeng Zhang<span class="author-marker">†</span>
  </div>
  <div class="publication-venue">
    <em>Annual Meeting of the Association for Computational Linguistics (ACL), 2026 (Findings), Long Paper</em>
  </div>
  <div class="publication-abstract">
    <span class="abstract-title">Abstract:</span>
    Dataset Pruning (DP) aims to construct a coreset that achieves performance comparable to the original, full dataset. However, few studies have explored DP in the context of Speech Classification (SC) tasks. Unlike image or text classification, SC is particularly challenging due to the difficulty in capturing the acoustic, semantic, and contextual representations. In this study, we propose a novel dataset pruning method for speech datasets, termed Meltrim, which uses a two-step coarse-to-fine framework designed to address these challenges. Specifically, in Step 1, Meltrim coarsely filters utterance-level redundant samples using DBSCAN clustering on Mel-Frequency Cepstral Coefficients (MFCC) features, which are first flattened and then reduced in dimensionality using UMAP. In Step 2, we perform frame-level redundancy pruning for each utterance via utility pruning, which aims to eliminate irrelevant frames within each utterance. To the best of our knowledge, this is the first dataset pruning approach designed for Speech Classification tasks, demonstrating outstanding performance compared to classical general DP methods. Notably, for the Speech Emotion Recognition, our method achieves up to a 49.5% improvement in WA (Weighted Accuracy) on the MEAD dataset. For the Speaker Identification tasks, it results in a 41.9% reduction in EER (Equal Error Rate) on the VoxCeleb1 dataset.
  </div>
  <div class="publication-links">
    <a href="https://aclanthology.org/2026.findings-acl.672.pdf" target="_blank">
      <i class="bi bi-file-earmark-text"></i> Paper
    </a>
    <a href="https://github.com/turturturturtur/MelTrim.git" target="_blank">
      <i class="bi bi-github"></i> Code
    </a>
  </div>
</div>

<div class="publication-item">
  <div class="publication-title">
    <h3>Multi-Marginal f-Divergence Schrödinger Bridges: Towards a Unifying Framework for Generation and Distillation</h3>
    <button class="abstract-btn">Abstract</button>
  </div>
  <div class="publication-meta">
     <strong>Xuan Ouyang</strong><span class="author-marker">*</span>, Ishaan Kharbanda<span class="author-marker">*</span>,  Yudi Li<span class="author-marker">*</span>, Rahul Choudhary, Hanbaek Lyu<span class="author-marker">†</span>
  </div>
  <div class="publication-venue">
    <em>Under Review</em>
  </div>
  <div class="publication-abstract">
    <span class="abstract-title">Abstract:</span>
    We propose a unified framework for multimodal generation and knowledge distillation by leveraging the Multi-marginal Static Schrödinger Bridge (MSSB) with general f -divergence, where we use flexible and task-oriented prior measures. This approach allows us to adapt the MSSB problem to diverse tasks—from text-guided image generation to model compression—simply by designing an appropriate prior. For generative modeling, we develop an efficient block-stochastic optimization scheme and a practical Langevin-based inference method. For knowledge distillation, this framework has a clear information-theoretic interpretation: we prove that our MSSB-based Knowledge Distillation (MSSB-KD) implements a variational relaxation of the Information Bottleneck principle. Our novel MSSB-KD formulation demonstrates strong robustness to noisy supervision, significant gains in multi-teacher settings, and scalability across architectures. Finally, we theoretically prove the equivalence between Static and Dynamic Schrödinger Bridges for general f-divergences, enabling the use of divergences better suited to the task at hand.
  </div>
  <div class="publication-links">
    <a href="https://openreview.net/pdf?id=7WrMAQ1XDq" target="_blank">
      <i class="bi bi-file-earmark-text"></i> Paper
    </a>
    <a href="javascript:void(0);" target="_blank">
      <i class="bi bi-github"></i> Code
    </a>
  </div>
</div>

<div class="publication-item">
  <div class="publication-title">
    <h3>SITA: Learning Speaker-Invariant and Tone-Aware Speech Representations for Low-Resource Tonal Languages</h3>
    <button class="abstract-btn">Abstract</button>
  </div>
  <div class="publication-meta">
     <strong>Xuan Ouyang</strong><span class="author-marker">*</span>, Tianyi Xu<span class="author-marker">*</span>,  Binwei Yao, Shoua Xiong, Sara Misurelli, Maichou Lor, Junjie Hu<span class="author-marker">†</span>
  </div>
  <div class="publication-venue">
    <em>Under Review</em>
  </div>
  <div class="publication-abstract">
    <span class="abstract-title">Abstract:</span>
    Tonal low-resource languages are widely spoken yet remain underserved by modern speech technology. A key challenge is learning representations that are speaker-invariant (robust to nuisance variation such as gender) while remaining tone-aware, since tone often carries lexical meaning. We propose SITA, a lightweight adaptation recipe for pretrained wav2vec-style encoders that enforces these two requirements within a single shared model. SITA uses staged multi-objective training: (i) a cross-gender contrastive objective encourages lexical consistency across speakers, while a tone-repulsive loss prevents tone collapse by explicitly separating same-word different-tone realizations; and (ii) an auxiliary Connectionist Temporal Classification (CTC)-based ASR objective with distillation stabilizes recognition-relevant structure. We evaluate primarily on Hmong, a highly tonal and severely under-resourced language where off-the-shelf multilingual encoders fail. On a curated Hmong word corpus, SITA improves cross-gender lexical retrieval (Top-1 up to 0.7 versus 0.1 for XLS-R) and yields substantially stronger tone separation (hard-negative dissimilarity up to 0.65 versus near-zero in baselines), while maintaining usable ASR accuracy relative to an XLS-R teacher. We further observe similar gains when transferring the same recipe to Mandarin, suggesting InvaTone is a general, plug-in approach for adapting multilingual speech encoders to tonal languages.
  </div>
  <div class="publication-links">
    <a href="https://arxiv.org/pdf/2601.09050" target="_blank">
      <i class="bi bi-file-earmark-text"></i> Paper
    </a>
    <a href="javascript:void(0);" target="_blank">
      <i class="bi bi-github"></i> Code
    </a>
  </div>
</div>

<div class="publication-item">
  <div class="publication-title">
    <h3>Text-to-(Single-or-Multi)-SQL: Bridging Real-World Needs with Spider</h3>
    <button class="abstract-btn">Abstract</button>
  </div>
  <div class="publication-meta">
    <strong>Xuan Ouyang</strong><span class="author-marker">*</span>, Yujian Gan<span class="author-marker">*</span>, Yuxi Lin<span class="author-marker"></span>, Zhilin Zhang, Jinxia Xie, Vassilis Routsis<span class="author-marker">†</span>
  </div>
  <div class="publication-venue">
    <em>Conference on Empirical Methods in Natural Language Processing (EMNLP), 2026 (Findings)</em>
  </div>
  <div class="publication-abstract">
    <span class="abstract-title">Abstract:</span>
    Text-to-SQL systems allow users to interact with databases using natural language, but most assume that each question must be answered by a single SQL query. However, many real-world information needs, such as multi-step analysis or composite reporting, are more naturally fulfilled by generating multiple simpler SQL queries. To address this gap, we introduce SpiderS, the first benchmark designed for the Text-to-Multi-SQL task. Built on top of the Spider dataset, SpiderS provides both single-query and multi-query solutions for each question when applicable. We also propose a more flexible evaluation protocol that accepts any prediction covering the required information, regardless of the number or structure of queries. Experimental results across several large language models show that allowing multi-query outputs improves execution accuracy. However, current models demonstrate fragility: even a minor prompt change to support multi-query generation can significantly degrade performance on the Spider benchmark. To improve robustness, we introduce a lightweight router that decides whether to generate a single or multiple SQL for a given question, leading to substantial performance gains. Our work bridges single-query assumptions and real-world multi-query needs, advancing Text-to-SQL research. We will release the code and dataset on GitHub.
  </div>
  <div class="publication-links">
    <a href="javascript:void(0);" target="_blank">
      <i class="bi bi-file-earmark-text"></i> Paper
    </a>
    <a href="javascript:void(0);" target="_blank">
      <i class="bi bi-github"></i> Code
    </a>
  </div>
</div>

<div class="publication-item">
  <div class="publication-title">
    <h3>EvoPool: Evolutionary Programmatic Annotation for Label-Efficient Specialized Supervision</h3>
    <button class="abstract-btn">Abstract</button>
  </div>
  <div class="publication-meta">
    Tianyi Xu, Yaolun Zhang, <strong>Xuan Ouyang</strong>, Huazheng Wang<span class="author-marker">†</span>
  </div>
  <div class="publication-venue">
    <em>Conference on Empirical Methods in Natural Language Processing (EMNLP), 2026 (Findings)</em>
  </div>
  <div class="publication-abstract">
    <span class="abstract-title">Abstract:</span>
    Large language models excel at general tasks but underperform smaller supervised models in specialized, high-stakes domains where training labels are costly. We address this regime with EvoPool, an evolutionary multi-agent framework inspired by Darwinian evolution. Three specialized agents iteratively propose executable annotator code, a small validation set provides a fitness signal, and a deterministic gate keeps only annotators that pass viability, diversity, and marginal-contribution checks across generations. Pool votes are mapped to soft training labels by EvoAgg, a text-aware aggregator combining semantic features with annotator-vote features. The authored pool runs at near-zero per-example cost and is 4500 to 31000× faster than LLM annotation on 100K examples. Across 7 of 8 LLM-weak specialized and complex tasks spanning biomedical relation extraction, legal-clause classification, complex reasoning, and dense multi-label biomedical classification, EvoPool beats the strongest LLM annotation baseline by an average +0.141 macro-F1, peaking at +0.301 on ChemProt and +0.265 on PubMed.
  </div>
  <div class="publication-links">
    <a href="https://arxiv.org/abs/2606.01617" target="_blank">
      <i class="bi bi-file-earmark-text"></i> Paper
    </a>
    <a href="https://github.com/tianyi0216/EvoPool" target="_blank">
      <i class="bi bi-github"></i> Code
    </a>
  </div>
</div>

<div class="publication-footnote">* First author/co-author | † Corresponding author</div>
