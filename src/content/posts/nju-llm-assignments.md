---
title: "从矩阵乘到 Transformer：大语言模型课程作业"
published: 2026-01-15
description: "大语言模型课程（2026 年 1 月完成）的一组 PyTorch 作业：从多头矩阵乘、RMSNorm 与并行词嵌入、带 LoRA 的 MLP / MoE、滑动窗口注意力，一路拼成带 KV Cache 的 decoder-only Transformer。"
type: project
category: 项目复盘
tags: [PyTorch, LLM, Transformer]
featured: true
code: "PRJ-02"
venue: "PyTorch · Transformer"
---

这是我在大语言模型课程中完成的一组编程作业，于 2026 年 1 月完成。作业要求在 PyTorch 中**不依赖现成模型库**，逐个实现大语言模型的核心模块，最后拼成一个完整的 decoder-only Transformer。

> 作业仓库为私有，这里只介绍作业内容与思路。
> 课程实验手册（当前学期版本）：[LLM-Assignment-Doc](https://gaomusiki.github.io/LLM-BLOG-2026autumn/)

## 作业路线

| 编号 | 主题 | 实现内容 |
|---|---|---|
| A0 | Onboarding | 入门与环境准备 |
| A1 | Matmul | 多头矩阵乘；按 top-p / top-k 重要性挑选 token 的矩阵乘，并手动给出梯度 |
| A2 | RMSNorm & Embedding | `GroupRMSNorm`、支持 `rank` / `world_size` 切分的 `ParallelVocabEmbedding` |
| A3 | MLP | GLU 结构的 `DenseMLPWithLoRA`；Mixtral 式 top-k 路由的 MoE `SparseMLPWithLoRA` |
| A4 | Attention | `OfflineSlidingWindowAttn`：全量 / 因果 / 滑动窗口掩码，BSHD、SBHD、变长 THD 三种布局，GQA / MQA，softmax 温度、截断与 QK 归一化 |
| A5 | Transformer Block | `TransformerDecoderKVCache`、`TransformerDecoderLayer`、`TransformerDecoderBlock`：prefill + decode 两阶段推理 |

## 几个关键点

- **张量形状就是一切**：A1 要求不写 Python 循环完成多头矩阵乘，`reshape`、`view`、`permute` 和 `einsum` 之间的差别（是否连续、是否拷贝）在这里第一次真正变得重要。
- **数值稳定性**：注意力里的 softmax 温度、capping、clipping 和 QK norm 各自解决不同的问题；混合精度（fp16 / bf16）下尤其明显。
- **变长批处理**：THD 布局用 `cu_seqlens` 把不同长度的序列拼在一起，省掉 padding，但掩码和 KV Cache 的边界都要重新想清楚。
- **从模块到模型**：A5 把前面所有模块接起来。KV Cache 让 decode 阶段每步只算一个新 token，因果掩码需要右下角对齐，RoPE 需要按已缓存长度加偏移。

## 技术栈

Python · PyTorch（CPU / CUDA，float32 / float16 / bfloat16）
