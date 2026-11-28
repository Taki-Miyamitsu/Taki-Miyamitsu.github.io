---
title: "Verify Distributed Deep Learning Model Implementation Refinement with Iterative Relation Inference"
published: 2026-11-28
description: "GraphGuard：用迭代重写静态检查分布式模型的输出能否还原出顺序模型的输出，并帮助定位 bug。"
type: paper
category: 论文笔记
tags: [形式化验证, 分布式训练, 计算图]
code: "REF-03"
venue: "arXiv:2508.09505"
cluster: "llm-equivalence"
---

| | |
|---|---|
| 作者 | Zhanghan Wang, Ding Ding, Hang Zhu, Haibin Lin, Aurojit Panda |
| 来源 | arXiv:2508.09505（2025-08，cs.DC / cs.AI） |
| 链接 | [arxiv.org/abs/2508.09505](https://arxiv.org/abs/2508.09505) |

## 问题

分布式深度学习模型通常是把一个顺序模型切分到多张 GPU 上得到的。切分过程中引入的 bug 会让分布式模型的输出与原模型不一致。

## 方法

论文提出 **GraphGuard**：静态检查顺序模型的输出能否由分布式模型的输出**重构**出来（即实现的 refinement 关系），并用迭代重写来推断两者之间的关系。

## 结果

可扩展到 GPT 和 Llama-3 等模型，输出的关系信息还能帮助定位 bug。
