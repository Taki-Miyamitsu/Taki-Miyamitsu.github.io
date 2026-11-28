---
title: "Verifying Computational Graphs in Production-Grade Distributed Machine Learning Frameworks"
published: 2026-11-28
description: "Scalify：通过检查计算图的语义等价，发现生产级分布式训练框架中的静默错误，可扩展到 Llama-3.1-405B。"
type: paper
category: 论文笔记
tags: [形式化验证, 分布式训练, 计算图]
code: "REF-02"
venue: "arXiv:2509.10694"
cluster: "llm-equivalence"
---

| | |
|---|---|
| 作者 | Kahfi S. Zulkifli, Wenbo Qian, Shaowei Zhu, Yuan Zhou, Zhen Zhang, Chang Lou |
| 来源 | arXiv:2509.10694（2025-09，cs.LG / cs.PL） |
| 链接 | [arxiv.org/abs/2509.10694](https://arxiv.org/abs/2509.10694) |

## 问题

分布式机器学习系统中的错误往往是**静默**的：程序不崩溃，只是算出的结果悄悄偏离了预期。

## 方法

论文提出 **Scalify**，一个轻量级框架，通过检查分布式实现与原始模型的计算图是否语义等价来发现这类错误。

## 结果

可扩展到 Llama-3.1-405B 这样的超大模型，并在 Amazon 的生产框架中发现了 5 个此前未知的 bug。
