---
title: "Smart Hard Hat"
summary: "A hard hat design that warns workers of nearby hazards, with a limited prototype that could tell when something was close. Created for Maker Faire 2026."
date: 2026-03-01
end_date: "2026-05"
status: "Prototype"
role: "Vision and embedded C++, prototype planning and construction, presentation, and final documents, on a team of 4"
tools: ["C++", "XIAO ESP32S3 Sense", "OV2640 camera", "Arduino", "Breadboard", "Decision matrix"]
links:
  - label: "Original write-up"
    url: "https://dylanracke.wordpress.com/maker-projects/maker-faire-2026/"
---

A hard hat concept from a Project Lead The Way (PLTW) engineering capstone, shown at Maker Faire 2026. Our team of 4 designed a hat that watches for approaching hazards and warns the wearer. The team built a limited prototype of the detection idea, and I worked on its vision side and wrote its embedded C++. It could tell when something was close, but its abilities were very limited.

The team's design document is linked from the original write-up. This page covers the research, the design, and the prototype, including where the prototype fell short.

## The problem

On construction sites and in manufacturing zones, workers can lack immediate awareness of what is close to them. That leads to preventable collisions with machinery. A standard hard hat only protects once something has already hit the wearer.

The team's sources, the OSHA Education Center and BuildSafe (Construction Safety Council, 2024), both list struck-by and heavy-machinery risk among construction's main hazards. OSHA's Fatal Four are falls, struck-by, caught-in or caught-between, and electrocution. Neither source suggests proximity-sensing technology. BuildSafe lists traditional controls such as communication and visibility.

## Research

The team reviewed ten related products: a standard hard hat (OSHA 1926.100), first aid, fall arrest, insulated gloves, AR glasses, knee pads, an insulated head layer, in-hat communications, 360° AI vision, and wearable solar. The pattern was that protection is passive or reactive, and that smart add-ons struggle with battery life, bulk, and comfort. The team's idea was a proactive layer that adds little weight and power to a standard hat.

The team also looked at what already exists and where it falls short:

- Single-function smart hats: one sensor and a short battery life.
- Worn badges: easy to lose, and they detect only moving objects.
- Wrist vitals monitors: often left unworn.
- Handheld gas detectors: no real-time alerts to the team.

For 360° AI vision, the team used an AECbytes article. It describes construction sites pairing cameras, including 360° cameras, with AI models that detect hazards and send real-time alerts. It lists edge computing and wearable devices among the trends. The hat's design puts that idea on one worker's head, with the AI running on the hat.

Source: Vilibić, K. (2025). [Computer vision for construction safety monitoring and quality assurance](https://www.aecbytes.com/feature/2025/ComputerVision-Construction.html). *AECbytes*.

## Design targets

These come from the team's design document. They are targets, not test results.

| Area | Target |
| --- | --- |
| Comfort | 650 g maximum total weight, put on in under 15 seconds, comfortable for 10 or more hours |
| Protection | Meet ANSI Z89.1 (the US industrial head-protection standard) and survive a hammer hit without passing on significant force |
| Alerts | Relayed in 1 to 2 seconds |
| Power | 12 hours of active battery |
| Environment | -20 °C to 50 °C, and IP67 (dust-tight and protected against short immersion in water) |
| Cost | $150 to $300 per base unit, plus an enterprise data subscription |

The team ranked ergonomics first and aesthetics last. Lifecycle targets included a replaceable battery, quarterly sensor calibration, and replacing the shell after 5 years or any impact.

## Choosing a concept

The team scored five concepts from 1 to 5 on cost, durability, safety priority, ease of implementation, and ergonomics. The highest total won.

| Concept | Total |
| --- | --- |
| AI danger detection with cameras and a redesigned hat (selected) | 18 |
| Durable hat with efficient data relay (hat plus site sensors) | 17 |
| Health-monitoring hat (heart rate, SpO2, skin temperature, haptic and mesh alerts) | 16 |
| Communication hat (bone-conduction audio, noise-cancelling mics, LoRa mesh) | 16 |
| GPS plus AI (lone-worker tracking, site heat maps, camera-based PPE and zone checks) | 13 |

The selected concept scored 5 for safety and 5 for ergonomics. Its lowest scores were for cost and ease of implementation, 2 each. The team's reasoning was that it put safety first. The other ideas stayed on the list as possible add-ons to the hat shell.

## The design concept

<figure>
  <img src="/assets/img/smart-hard-hat/design-concept.png" alt="Flow diagram of the design concept. Four brim cameras feed an onboard edge-AI stage that tracks objects and estimates time to impact. If the time to impact is under 1.5 seconds, haptic motors in the headband vibrate on the side of the threat. A battery with a thin-film solar layer is shown as the power source and marked as concept stage.">
  <figcaption>Figure 1. The team's design concept, drawn for this page from the team's notebook. The prototype did not build all of it.</figcaption>
</figure>

The design has three stages.

- **Detect.** Four micro-cameras sit flush in the brim and give a view of roughly 360°.
- **Process.** An onboard edge-AI model tracks objects that enter a calculated danger vector, such as a falling tool or a reversing forklift, and estimates time to impact. In the simplest case that is the distance to the object divided by how fast it is closing in. Edge means it runs on the hat, with no cloud connection. The team researched YOLOv8, a fast object-detection model, for this stage.
- **Alert.** If the estimated time to impact is under 1.5 seconds, haptic (vibration) motors in the headband buzz on the side of the threat, to trigger an instinctive reaction.

The rest of the concept is a carbon-fiber shell (strong for its weight, to help hold the 650 g target with the electronics inside), an EPP multi-hit liner, stainless accessory rails, a low-profile vented shape, and a thin-film solar layer to help reach a 12-hour shift (concept stage). The size target is about 11 by 9 by 6 inches. The ANSI target is Type II, which also covers side impacts.

## The prototype

The prototype was a small, limited version of the detection idea. It could tell when something was close, and it then gave a buzzer or vibration alert. It did not work as well as the design called for, and its abilities were very limited. The team's notebook records no test measurements, so this page reports none.

It was built with the Seeed Studio XIAO ESP32S3 Sense board and its OV2640 camera, together with an Arduino and a breadboard.

I owned the planning and construction of the prototype. I worked on its vision side and wrote its embedded C++, which is code that runs directly on a small microcontroller board instead of on a computer. A teammate built the buzzer and vibration alert.

What held it back most was time. The capstone ran in my senior year of high school and started later than planned because of scheduling conflicts, which left little time to build the prototype.

## Tools

**Used**

- **C++:** the embedded code I wrote for the prototype.
- **Seeed Studio XIAO ESP32S3 Sense:** a small board with an ESP32-S3 processor and camera support.
- **OV2640 camera:** the camera for the vision side. The team's research looked at the 160° version, which Seeed's documentation says plugs straight into the expansion board's 24-pin FPC connector, with no adapters.
- **Arduino and breadboard:** part of the prototype's electronics.
- **Decision matrix:** how the team compared the five concepts.
- **SCAMMPERR:** a checklist of prompts, such as substitute, combine, and adapt, that the team used to list ideas for a next version.

**Researched**

- **YOLOv8:** a fast object-detection model, researched for the edge-AI stage.

## What this does not show

- The prototype was limited, and the notebook records no test measurements. This page reports none.
- The numbers in the design targets are targets. Nothing was tested against ANSI Z89.1 or certified.
- The research was reading and product review. The notebook records no survey or interview results.
- The team's specifications also list fall detection and gas monitoring. They are not part of the design's documented operation, so I treat them as future work.

## What I would change

- Start the build earlier, and plan the prototype around the time available.
- Test the camera detection on its own first, and record how close something must be for it to trigger. Add the alert after that.

## Ideas for a next version

These came from the team's SCAMMPERR brainstorm.

- Move the processor to a belt pack to keep the hat light.
- Add a transparent visor display that shows warning zones from the cameras.
- Adapt car collision-avoidance algorithms to site machinery.
- Scale alert volume and strobe lights with ambient noise.
- Have the hat signal approaching vehicles to slow or stop.
- Use a flexible graphene battery in the lining.

## My part

The team's role table lists me as primary on prototype planning and construction, presentation planning, and the final project documents. I also documented the selected concept. On the prototype, I worked on the vision side and wrote the embedded C++. A teammate built the buzzer and vibration alert. Other teammates covered research and testing methods, CAD and document control, and communications, scheduling, and visual aids.
