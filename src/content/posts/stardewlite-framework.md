---
title: "StardewLite 星露小谷：《程序设计基础》大作业框架"
published: 2026-11-28
description: "担任 2026 秋《程序设计基础》助教期间设计的终端农场游戏大作业框架：C++11 跨平台终端层 + 地图与主循环，学生按 TODO 补全游戏逻辑。"
type: project
category: 项目复盘
tags: [C++, 教学, 助教]
repo: NJU-Basic-Programming-2026-Autumn/Basic_Programming_Big_Homework_Example_Framework
featured: true
code: "PRJ-01"
venue: "C++11 · 教学框架"
---

本学期我担任南京大学《程序设计基础》（2026 秋）课程助教，为课程大作业设计了一套可选的示例框架：**StardewLite 星露小谷**，一个在终端里运行的农场模拟游戏。

::github{repo="NJU-Basic-Programming-2026-Autumn/Basic_Programming_Big_Homework_Example_Framework"}

## 设计目标

大作业面向刚学完 C/C++ 基础的同学。框架的目标是把**与课程无关但又很劝退的部分**先做好：终端刷新不闪烁、单键读入、跨平台编译。这样同学可以把精力放在真正要练习的东西上：数据结构、流程控制和模块划分。

框架是**可选的**：可以在它的基础上补全 `TODO`，也可以完全从零开始。

## 已经提供的部分

- 四张地图，带传送点与可通行判定
- 跨平台终端层 `platform.*`：无闪烁绘制、单键输入
- 主循环与游戏状态
- 背包、体力等辅助函数
- 示例渲染函数与睡眠（跨日）逻辑

## 留给同学完成的部分

按建议顺序：移动与碰撞 → J/K 动作分发 → 耕地、播种、收获与作物生长 → 砍树、挖矿 → 背包界面 → 商店交易 → 解锁森林与矿洞的任务卡，以及可选的战斗系统（`src/optional/`）。

## 一些取舍

- **C++11 + 字符数组**：README 专门写了 `strcpy` / `strcmp` / `snprintf` 的用法，而不是直接用 `std::string`，和课程进度保持一致。
- **三种构建方式**：macOS / Linux 用 `make run`，Windows 用 MinGW 的 `g++` 或 Visual Studio 的 `cl`，保证同学在自己的电脑上都能跑起来。
- **在真实终端中运行**：农场地图大约需要 17 行高度，IDE 自带的输出窗口往往不够。

```bash
make run
```
