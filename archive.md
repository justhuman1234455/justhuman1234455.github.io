---
layout: page
title: 글 목록
permalink: /archive/
---
{% assign years = site.posts | group_by_exp: "p", "p.date | date: '%Y'" %}
{% for y in years %}
### {{ y.name }}년
{% for post in y.items %}
- `{{ post.date | date: "%m.%d" }}` [{{ post.title }}]({{ post.url | relative_url }})
{% endfor %}
{% endfor %}
