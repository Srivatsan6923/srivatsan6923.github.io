---
# ─── Research note template ────────────────────────────────────────────────
# Copy to _blogs/YYYY-MM-slug.md when the article is ready to publish.
# Keep drafts OUTSIDE this repository (../editorial/drafts/) until approved:
# the repo is public, so a draft committed here is a draft published.
#
# Reading time is computed from the article body at build time; do not set it.
title: "Question-shaped title: what the reader will understand by the end"
subtitle: "One sentence that states the answer or the tension."
date: 2027-01-15            # publication date, set when publishing
updated:                    # optional, e.g. 2027-02-01
published: false            # remove when approved
category: systems           # systems | gpu | post-training | agents | multimodal | perspectives
featured: false
math: false                 # true loads KaTeX for $$…$$ notation
abstract: >
  Two or three sentences: the problem, what was done, and the main finding with its scope.
image: /path/to/thumbnail.png   # a real figure from the work; omit if none
image_alt: "What the thumbnail shows"
tags: [Tag, Tag]
related:                    # projects, publications, reports, other notes
  - { label: "Full technical report", url: "/projects/…/" }
  - { label: "Code", url: "https://github.com/…" }
reproducibility:            # shown as a box at the end; omit fields that do not apply
  code: "https://github.com/…"
  data: "…"
  hardware: "…"
  software: "…"
  commands: "…"
references:                 # cite in text with {% include cite.html id="key" %}
  - id: key
    text: "Author, A., and Author, B. Title. Venue, Year."
    url: "https://…"
---

<!--
Writing rules
- Every number comes from a run you can point to (report, log, PR). No estimates presented as results.
- Say what was measured before saying what it means. Scope every claim (hardware, model, sizes).
- Short sections, plain words. Cut anything a reader would skim.
- Unpublished or under-review work stays out until it is public.
-->

## Motivation

Why the question matters, in practice. One concrete situation where the usual answer fails.

## Background

Only what the reader needs to follow the argument. Define terms once.

Inline math: $$t_{\text{mem}} = \frac{\text{bytes}}{\text{bandwidth}}$$. Display math:

$$
t \approx \max\left(\frac{F}{P_{\text{peak}}},\ \frac{B}{W_{\text{mem}}}\right)
$$

## Research question

The single question this article answers.

## Hypothesis

What you expected and why. Make it falsifiable.

## Method

Setup, baselines, what was varied, what was held fixed, how timing or scoring was done.

```python
# Short, runnable excerpt. Link to the full code in the related list.
```

## Evidence

{% include figure.html src="/path/to/figure.png" alt="Describe the plot for screen readers" caption="**Figure 1.** What is plotted, on what hardware, and what to look at." %}

| Configuration | Metric A | Metric B |
|---|---:|---:|
| Baseline | 1.00 | 1.00 |
| Change | 0.00 | 0.00 |

## Results

What the evidence supports, stated as narrowly as the data allows {% include cite.html id="key" %}.

## Limitations

- What was not tested, and why it might change the answer.

## Future directions

- The next experiment that would most change the conclusion.
