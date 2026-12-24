---
# Published technical report, hosted as a standalone page. This entry lists it in the archive and feed.
title: "Optimizing Muse Spark inference on H200"
date: 2026-11-21
category: gpu
featured: true
external_url: /projects/muse-spark-h200/
redirect_to: /projects/muse-spark-h200/
sitemap: false
words: 6208   # body text of the report, counted by editorial/tools/wordcount.py
abstract: >
  How KV-cache access, expert weight reuse and decoder scheduling shaped kernel and serving performance for an
  816B mixture-of-experts model on NVIDIA H200 GPUs. One decoder layer went from 172.1 to 83.3 µs; the one
  server change the challenge scored gave 1.022×.
image: /projects/muse-spark-h200/figures/card.png
image_bg: "#0d302b"
image_alt: "Speedups of the optimized kernels against the challenge's SGLang baseline"
tags: [CUDA, PTX, Triton, NVFP4, SGLang]
related:
  - { label: "Kernels", url: "https://github.com/Srivatsan6923/muse-spark-kernels" }
  - { label: "ML systems research", url: "/research/#systems" }
---
