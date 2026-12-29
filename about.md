---
layout: page
title: About
permalink: /about/
---
{%- assign about_photo = site.data.profile.photo | strip -%}
{%- if about_photo != "" %}
<figure class="about-photo"><img src="{{ about_photo | relative_url }}" alt="{{ site.data.profile.photo_alt | escape }}" width="220" height="220"></figure>
{%- endif %}


I'm a first-year electrical engineering student at Purdue University, and I expect to graduate in May 2029. I'm interested in embedded systems, digital design, and control systems, and I'm looking for hardware and embedded internships for summer 2027.

## At Purdue

At Purdue I am on the mechanical team of a BME student team in the EPICS program, working on a muscle-controlled prosthetic hand for display. The [project page]({{ '/projects/aesthetic-myoelectric-prosthetic-hand/' | relative_url }}) has the details.

I am also an internal cabinet member within the Society of Asian Scientists & Engineers, Purdue Chapter. As Events Coordinator I plan professional development, networking, and social events for its 200+ members.

## Before Purdue

I was head of documentation and notebook manager, and design team lead, for my school's VEX V5 robotics team, and I co-led the team. I made the team's 253-page engineering notebook, led the robot's Fusion 360 design, and helped with the intake mechanisms and the PID tuning in the autonomous code. We won two Tournament Champion awards, which qualified us for the state championship. The [VEX page]({{ '/projects/vex-robotics-2025-26/' | relative_url }}) covers it.

I also built a project for my school's Maker Faire every year from 2023 to 2026. The [projects]({{ '/#projects' | relative_url }}) page lists them, along with smaller projects from my first years of high school.

From May 2024 to August 2026 I worked as a senior swim instructor. I taught swimming and water safety and supervised junior instructors.
