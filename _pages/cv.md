---
description: "CV and one-page résumé of Srivatsan Sarvesan: research engineering in ML systems, post-training and reliable AI."
layout: page
title: "CV & Resume"
permalink: /cv/
eyebrow: "CV"
lede: "A one-page resume and a full academic CV, both as PDF."
redirect_from:
  - /resume
---
{% assign d = site.data.cv %}
<div class="docs">
  <article class="doc">
    <a class="doc__page" href="{{ d.resume.file }}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><img src="{{ d.resume.preview }}" alt="" width="850" height="1100"></a>
    <div class="doc__body">
      <h2>Resume</h2>
      <p class="doc__for">For engineering and industry roles.</p>
      <p class="doc__desc">A one-page summary of my skills, research and engineering work.</p>
      <p class="doc__meta">PDF · {{ d.resume.pages }} page{% if d.resume.pages > 1 %}s{% endif %} · {{ d.resume.updated }}</p>
      <p class="doc__act"><a class="doc__btn" href="{{ d.resume.file }}" download>{% include pillar-icon.html key="download" %}Download PDF<span class="visually-hidden">: Resume</span></a><a href="{{ d.resume.file }}" target="_blank" rel="noopener">View<span class="visually-hidden"> Resume PDF</span>{% include octicon.html name="arrow" %}</a></p>
    </div>
  </article>
  <article class="doc">
    <a class="doc__page" href="{{ d.cv.file }}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><img src="{{ d.cv.preview }}" alt="" width="850" height="1100"></a>
    <div class="doc__body">
      <h2>Curriculum Vitae</h2>
      <p class="doc__for">For research and academic roles.</p>
      <p class="doc__desc">The longer record, with projects, publications and awards.</p>
      <p class="doc__meta">PDF · {{ d.cv.pages }} page{% if d.cv.pages > 1 %}s{% endif %} · {{ d.cv.updated }}</p>
      <p class="doc__act"><a class="doc__btn" href="{{ d.cv.file }}" download>{% include pillar-icon.html key="download" %}Download PDF<span class="visually-hidden">: Curriculum Vitae</span></a><a href="{{ d.cv.file }}" target="_blank" rel="noopener">View<span class="visually-hidden"> Curriculum Vitae PDF</span>{% include octicon.html name="arrow" %}</a></p>
    </div>
  </article>
</div>
