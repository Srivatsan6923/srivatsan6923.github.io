---
description: "Srivatsan Sarvesan, research engineer working across the AI stack: GPU kernels and LLM serving, post-training, reliable AI agents and multimodal models. M.S. ECE (ML & Data Science), UC San Diego."
permalink: /
layout: home
author_profile: false
redirect_from:
  - /about/
  - /about.html
---
{% assign home = site.data.home %}{% assign research = site.data.research %}
<div class="xc">
<div class="xb">
  <div class="stage"><canvas id="field" role="img" aria-label="A field of points that forms the portrait."></canvas><button type="button" class="js-pause" hidden>Pause motion</button></div>
  <div class="steps">
    <section class="st st--0" data-s="0"><img class="portrait3" id="me" src="/images/home/portrait.webp" alt="Portrait of {{ home.profile.name }}" width="800" height="800"><div><h1 id="nm">Srivatsan<br>Sarvesan</h1><div class="b0"><div class="facts"><p>{{ home.profile.statement }}</p><ul>{% for f in home.profile.facts %}<li>{{ f }}</li>{% endfor %}</ul></div><nav aria-label="Profile links"><a href="{{ site.data.home.cv_url }}">CV</a><a href="{{ site.data.home.resume_url }}">Resume</a>{% include contact-links.html %}</nav></div></div></section>
  </div>
</div>
<section class="about" id="about" aria-labelledby="h-about"><div class="wrap"><div class="panel">
  <h2 id="h-about" class="visually-hidden">About</h2>
  <p class="about__lead">{{ home.about_lead }}</p>
  <div class="about__b">{% for p in home.bio %}<p>{{ p }}</p>{% endfor %}</div>
  <h3 id="education" class="visually-hidden">Education</h3>
  <ul class="schools">{% for e in site.data.education %}<li><img src="{{ e.logo | replace: "/UCSD.png", "/home/ucsd-seal.png" }}" alt="" width="44" height="44" loading="lazy"><div><a href="/experience/#education">{{ e.short }}</a><p>{{ e.degree }}</p>{% if e.detail %}<p>{{ e.detail }}</p>{% endif %}<p>{{ e.dates }}</p></div></li>{% endfor %}</ul>
</div></div></section>
<section class="oss3" id="open-source" aria-labelledby="h-oss"><div class="wrap"><div class="panel">
  <div class="section__head"><h2 id="h-oss" class="section__title">{% include octicon.html name="github" %}Open Source</h2><p class="section__lede">Contributions to distributed training, ML compilers, RL and LLM serving.</p><a class="section__more" href="/open-source/">View all</a></div>
  <ul class="prs">{% for c in site.data.open_source %}{% assign u = c.url | split: "/" %}<li class="pr pr--{{ c.status }}">{% include octicon.html name=c.status %}<div class="pr__m"><span class="pr__repo">{{ u[3] }} / {{ u[4] }}</span><a class="pr__t" href="/open-source/#{{ c.anchor }}">{{ c.title }}</a><a class="pr__n" href="{{ c.url }}" target="_blank" rel="noopener">{{ c.link_label | remove: "PR " | remove: "commit " }}{% include octicon.html name="arrow" %}<span class="visually-hidden"> on GitHub</span></a></div><span class="pr__s">{% case c.status %}{% when "review" %}Open{% else %}{{ c.status_label | replace: "Landed on main via", "Landed via" }}{% endcase %}</span></li>{% endfor %}</ul></div>
</div></section>
<section class="sw" id="projects" aria-labelledby="h-projects"><div class="wrap">
  <div class="section__head"><h2 id="h-projects" class="section__title">Selected Work</h2><a class="section__more" href="/projects/">All projects</a></div>
  <div class="sw__list">
  {% for w in home.flagship %}{% assign p = site.data.projects | where: "title", w.title | first %}{% if p.url %}{% assign href = p.url %}{% else %}{% capture href %}/projects/#{{ p.anchor }}{% endcapture %}{% endif %}
    <article class="sw__item">
      <figure class="sw__fig">
        <a class="sw__plate" data-zoom href="{{ w.image }}" aria-label="Enlarge figure: {{ w.alt | escape }}"><img class="on-light" src="{{ w.image }}" alt="" width="{{ w.w }}" height="{{ w.h }}" loading="lazy" decoding="async"><img class="on-dark" src="{{ w.image | replace: ".svg", "-dark.svg" }}" alt="" width="{{ w.w }}" height="{{ w.h }}" loading="lazy" decoding="async"><span class="sw__zoom">{% include octicon.html name="expand" %}</span></a>
        <figcaption>{{ w.caption }}</figcaption>
      </figure>
      <div class="sw__text">
        <h3><a href="{{ href }}">{{ p.title }}</a></h3>
        <p class="sw__meta">{{ p.meta }}</p>
        <p class="sw__find">{{ w.finding }}</p>
        <p>{{ w.text }}</p>
        <p class="sw__links">{% if p.url %}<a href="{{ p.url }}">{% include octicon.html name="file" %}Report</a>{% endif %}{% if p.code %}<a href="{{ p.code }}" target="_blank" rel="noopener">{% include octicon.html name="github" %}Code</a>{% endif %}</p>
      </div>
    </article>
  {% endfor %}
  </div>
</div></section>
<section class="focus" id="research" aria-labelledby="h-ar"><div class="wrap"><div class="panel"><div class="section__head"><h2 id="h-ar" class="section__title">Research Focus</h2><a class="section__more" href="/research/">Agenda and open questions</a></div>
<ul class="focus__g">{% for a in research.pillars %}{% assign best = home.area_best[a.key] %}<li class="focus--{{ a.key }}">{% include focus-art.html key=a.key %}<div><h3>{{ a.title }}</h3><p>{{ a.card }}</p><p class="focus__b"><a href="{{ best.url }}">{{ best.text }}</a></p></div></li>{% endfor %}</ul></div></div></section>
{% include home-rest.html %}
{% include zoom.html %}
</div>
