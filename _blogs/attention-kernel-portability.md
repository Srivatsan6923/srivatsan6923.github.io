---
# Published technical report, hosted as a standalone page. This entry lists it in the archive and feed.
title: "Does the fastest attention kernel survive a change of GPU?"
date: 2026-09-09
updated: 2026-12-02
version: "v1.3"
category: gpu
featured: false
external_url: /projects/attention-kernel-portability/
redirect_to: /projects/attention-kernel-portability/
sitemap: false
words: 3427   # body text of the report, counted by editorial/tools/wordcount.py
abstract: >
  Prefill and decode attention backends timed on six NVIDIA GPUs, from Ampere to Blackwell. Clear prefill
  winners often change when the H100 is involved, and decode winners usually hold.
image: /projects/attention-kernel-portability/figures/figA_separation.png
image_alt: "Bar chart of how often the fastest attention backend changes between GPUs, for prefill and decode"
tags: [FlashAttention, FlashInfer, cuDNN, Triton, Benchmarking]
related:
  - { label: "Code and data", url: "https://github.com/Srivatsan6923/attention-kernel-portability" }
  - { label: "ML systems research", url: "/research/#systems" }
---
