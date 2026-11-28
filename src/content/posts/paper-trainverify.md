---
title: "TrainVerify: Equivalence-Based Verification for Distributed LLM Training"
published: 2026-11-28
description: "TrainVerify：形式化验证大模型的并行训练方案与参考规格计算等价，已验证 Llama3 405B 与 DeepSeek-V3 671B。"
type: paper
category: 论文笔记
tags: [形式化验证, 分布式训练, 大模型]
code: "REF-01"
venue: "arXiv:2506.15961"
cluster: "llm-equivalence"
---

| | |
|---|---|
| 作者 | Yunchi Lu, Youshan Miao, Cheng Tan, Peng Huang, Yi Zhu, Xian Zhang, Fan Yang |
| 来源 | arXiv:2506.15961v2（2025-06，cs.DC / cs.AI / cs.LG） |
| 链接 | [arxiv.org/abs/2506.15961](https://arxiv.org/abs/2506.15961) |

## 问题

大模型的分布式训练代价高昂，而并行方案中的错误往往不会立刻暴露。需要一种办法在训练之前就确认：并行训练方案算出的结果与模型的参考规格一致。

## 方法

论文提出 **TrainVerify**，对并行训练方案做**基于等价性的形式化验证**。为了在超大规模下可行，它结合了张量形状规约（shape reduction）与分阶段并行验证。

## 结果

成功验证了 Llama3（405B）和 DeepSeek-V3（671B）的训练方案。
