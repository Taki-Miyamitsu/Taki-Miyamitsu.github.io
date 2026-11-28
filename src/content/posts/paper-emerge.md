---
title: "Verify Implementation Equivalence of Large Models"
published: 2026-11-28
description: "Emerge：自动构造并验证重写规则，判断同一大模型在不同框架下的两份实现是否计算等价。"
type: paper
category: 论文笔记
tags: [形式化验证, 大模型, 软件工程]
code: "REF-04"
venue: "arXiv:2603.21851"
cluster: "llm-equivalence"
---

| | |
|---|---|
| 作者 | Qi Zhan, Xing Hu, Xin Xia, Shanping Li |
| 来源 | arXiv:2603.21851（2026-03，cs.SE） |
| 链接 | [arxiv.org/abs/2603.21851](https://arxiv.org/abs/2603.21851) |

## 问题

同一个大模型常常在多个框架中各有一份实现（训练框架、推理引擎等）。两份实现的计算图在算子拆分、张量布局和融合 kernel 上都可能不同，很难直接判断它们是否真的算出同样的结果。

## 方法

论文提出 **Emerge**：自动构造并验证计算图之间的重写规则，用这些规则把两份实现对齐，从而建立等价性。

## 结果

在 13 个已知 bug 中检出 10 个，并发现 8 个新问题，均已被开发者确认。
