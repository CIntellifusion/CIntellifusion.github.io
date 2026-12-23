---
permalink: /
title: ""
excerpt: ""
author_profile: true
visitor_counter: site
redirect_from: 
  - /about/
  - /about.html
---

<span class='anchor' id='about-me'></span>
I'm a first-year PhD student at HKU, supervised by [Prof. Xihui Liu](https://xh-liu.github.io/). I received my bachelor's degree from Renmin University of China (RUC), where I worked with Prof. Jun He at RUC and Prof. Hongyan Liu at Tsinghua University. Before joining HKU, I interned at Microsoft Research Asia (MSRA), working with Dr. Junliang Guo and Tianyu He on video generation and world simulation. Previously, I was a visiting student at HKUST, where I worked on video generation under the supervision of Prof. Qifeng Chen.

My research interests lie in building video world models. I am specifically interested in build interactive, real-time, and consistent video generation models that can serve as world simulators.

I am a highly self-motivated student with a deep passion for research and coding. I am eager to work on a series of influential projects to advance video generation as a foundation for world simulators.

You could find me through `wuhaoyu556@connect.hku.hk`.

{% include visitor_counter.html %}

# Blogs

- <a href="{{ '/something-you-might-be-interested-in-me/' | relative_url }}" target="_self">Something You Might Be Interested in Me</a>

# 🔥 News
- *2026.12.23*: &nbsp;🎉🎉 Our proposal for the 2nd Workshop on Video World Models has been accepted for [CVPR 2027](https://cvpr.thecvf.com/Conferences/2027)! Website coming soon.
- *2026.12.03*: &nbsp;🎉🎉 We release [Native Autoregressive Few-step Video Diffusion Model (NAR)](https://native-ar-video.github.io/), a native autoregressive video pipeline from pretraining to few-step distillation! [Paper](https://arxiv.org/abs/2612.04334).
- *2026.10.06*: &nbsp;🎉🎉 We release [Recursive Game Creator](https://imbaldy.github.io/recursive-game-creator/), an experience-oriented harness for recursive game development!
- *2026.06.04*: &nbsp;🎉🎉 [MultiWorld](https://multi-world.github.io/) is awarded as Best Paper Award in [CVPR SCI-MARS Workshop](https://mars-eai.github.io/CVPR-SCI-MARS-Webpage/#call-for-papers)!
- *2026.01.26*: &nbsp;🎉🎉 [Geometry Forcing](https://geometryforcing.github.io/) is accepted to [ICLR26](https://iclr.cc/)!
- *2025.09.22*: &nbsp;🎉🎉 [Geometry Forcing](https://geometryforcing.github.io/) is accepted to [NeurIPS 2025 NextVid Workshop](https://what-makes-good-video.github.io/)!
- *2025.07.11*: &nbsp;🎉🎉 We release [Geometry Forcing](https://geometryforcing.github.io/)!
- *2025.02.26*: &nbsp;🎉🎉 VideoDPO was accepted by CVPR2025!
- *2024.12.19*: &nbsp;🎉🎉 We make the [VideoDPO](https://videodpo.github.io) paper and code public!
- *2024.11.01*: &nbsp;🎉🎉 We make the [VideoTuna](https://github.com/VideoVerses/VideoTuna) V0.1.0 public!
- *2023.07*: &nbsp;🎉🎉 [EmoTalk](https://ziqiaopeng.github.io/emotalk/) is accepted by ICCV23.

# 📝 Publications 

<!-- native autoregressive video -->
<div class='paper-box'><div class='paper-box-image'><div><div class="badge">arXiv</div><img src='images/native_ar_video.png' alt="NAR first figure showing autoregressive video modeling analysis and VBench text-to-video evaluation" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[Native Autoregressive Few-step Video Diffusion Model](https://arxiv.org/abs/2612.04334)

**Haoyu Wu**, Weiyang Jin, Sijin Chen, Jun-hao Zhuang, Yaowei Li, Zihan Su, Songchun Zhang, Yuming Li, Zeyue Xue, Xihui Liu

[**Paper**](https://arxiv.org/abs/2612.04334) [**Project**](https://native-ar-video.github.io/) [**Code**](https://github.com/CIntellifusion/Native-AR-Video) [**HF Papers**](https://huggingface.co/papers/2612.04334)
- We present NAR, a complete native autoregressive video pipeline from pretraining to few-step distillation. An independent KV-cache writer, Decoupled Muon, and Causal Score Distillation enable high-quality, few-step generation without bidirectional video pretraining.
</div>
</div>

<!-- recursive game creator -->
<div class='paper-box'><div class='paper-box-image'><div><div class="badge">Preprint 2026</div><img src='images/recursive_game_creator.png' alt="Recursive Game Creator workflow connecting Designer, Builder, Player, and Reviewer" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[Recursive Game Creator: An Agentic Product-Level Experience-Oriented Game Harness](https://imbaldy.github.io/recursive-game-creator/)

Jiajun Chen\*, **Haoyu Wu\***, Mingda Jia\*, Xihui Liu (\* equal contribution)

[**Paper**](https://arxiv.org/abs/2610.08621) [**Project**](https://imbaldy.github.io/recursive-game-creator/) [**Code**](https://github.com/IMBALDY/RecursiveGameCreator)
- We present Recursive Game Creator, an experience-oriented harness that iteratively improves games through a Designer–Builder–Player–Reviewer loop using gameplay evidence and player preferences.
</div>
</div>

<!-- multiworld  -->
<div class='paper-box'><div class='paper-box-image'><div><div class="badge">Best Paper</div><img src='images/multiworld.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[MultiWorld: Scalable Multi-Agent Multi-View Video World Models](https://multi-world.github.io/)

**Haoyu Wu**, Jiwen Yu, Yingtian Zou, Xihui Liu

[**Paper**](https://arxiv.org/abs/2604.18564) [**Project**](https://multi-world.github.io/) [**Code**](https://github.com/CIntellifusion/MultiWorld) [**Dataset**](https://huggingface.co/datasets/Haoyuwu/MultiWorldData)
- We present MultiWorld, a scalable multi-agent multi-view video world model that generates action-controllable, multi-view consistent videos for both multi-player games and multi-robot manipulation.
</div>
</div>

<!-- geometry forcing -->
<div class='paper-box'><div class='paper-box-image'><div><div class="badge">ICLR 2026</div><img src='images/geometry_forcing.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[Geometry Forcing: Marrying Video Diffusion and 3D Representation for Consistent World Modeling](https://geometryforcing.github.io/)

**Haoyu Wu\***, Diankun Wu\*, Tianyu He, Junliang Guo, Yang Ye, Yueqi Duan, Jiang Bian

[**Paper**](https://arxiv.org/abs/2507.07982) [**Project**](https://geometryforcing.github.io/) [**Code**](https://github.com/CIntellifusion/GeometryForcing)
- Geometry Forcing encourages video diffusion models to internalize latent 3D representations in order to bridge the gap between video diffusion models and the 3D nature of the real world. 
</div>
</div>

<!-- videodpo  -->
<div class='paper-box'><div class='paper-box-image'><div><div class="badge">CVPR 2025</div><img src='images/videodpo.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[VideoDPO: Omni-Preference Alignment for Video Diffusion Generation](https://videodpo.github.io/)

Runtao Liu\*, **Haoyu Wu\***, Ziqiang Zheng, Chen Wei, Yingqing He, Renjie Pi, Qifeng Chen

[**Paper**](https://arxiv.org/abs/2412.14167) [**Project**](https://videodpo.github.io) [**Code**](https://github.com/CIntellifusion/VideoDPO) 
- We propose a whole pipeline for DPO finetuning video diffusion models.
</div>
</div>

<!-- emotalk  -->
<div class='paper-box'><div class='paper-box-image'><div><div class="badge">ICCV 2023</div><img src='images/emotalk.jpg' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[EmoTalk: Speech-Driven Emotional Disentanglement for 3D Face Animation](https://ziqiaopeng.github.io/emotalk)

Ziqiao Peng, **Haoyu Wu**, Zhenbo Song, Hao Xu, Xiangyu Zhu, Hongyan Liu, Jun He, Zhaoxin Fan
[**Project**](https://ziqiaopeng.github.io/emotalk/)
- We propose an end-to-end neural network for speech-driven emotion-enhanced 3D facial animation.
</div>
</div>



<!--
- [[preprint] VGG-Tex: A Vivid Geometry-Guided Facial Texture Estimation Model for High Fidelity Monocular 3D Face Reconstruction](https://arxiv.org/abs/2409.09740)
    **Haoyu Wu**, Ziqiao Peng, Xukun Zhou, Yunfei Cheng, Jun He, Hongyan Liu, Zhaoxin Fan
-->

# 📖 Educations
- *2026.03 - present*, PhD student at The University of Hong Kong (HKU), Hong Kong, China.
- *2024.07 - 2025.01*, Visiting student supervised by Prof. Qifeng Chen at HKUST, Hong Kong, China.
- *2021.09 - 2025.07*, Undergraduate student at Renmin University of China, Beijing, China.

# 💻 Internships

- *2024.11-2025.07*, ML Group, Microsoft Research Asia

# 📕 Teaching Experiences
<!-- - *2019.05 - 2020.02*, [Lorem](https://github.com/), China. -->
- *2024.09 - 2025.01*, Teaching Assistant of Introduction to Computer System (I), Renmin University of China.

# 💬 Invited Talks
- *2023.01*, "Introduction to Linux" of ”Missing Classes” series in RUC Computer Association
- *2023.08*, AITIME Debate about 3D digital human development \| [\[video\]](https://www.bilibili.com/video/BV1Xh4y1F7Ec/)
- *2025.07*, Tech Talk at Microsoft Research Asia.

<!--
# 🎖 Honors and Awards
- *2022.11* The Chinese Mathematical Competition,First Prize
-->
