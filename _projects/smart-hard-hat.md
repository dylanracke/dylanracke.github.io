---
title: "Smart Hard Hat"
summary: "We designed a hard hat that warns workers of nearby hazards. I documented the design and wrote the C++ for the vision side of our limited prototype, which could tell when something was close."
date: 2026-03-01
end_date: "2026-05"
status: "Prototype"
role: "Vision and embedded C++, documentation of the selected concept, and the final documents, on a team of 4"
tools: ["C++", "XIAO ESP32S3 Sense", "OV2640 camera", "Arduino", "Breadboard", "Decision matrix"]
---

A hard hat concept from our Project Lead The Way (PLTW) engineering capstone, shown at Maker Faire 2026. My team of 4 designed a hat that watches for approaching hazards and warns the wearer. We built a limited prototype of the detection idea, and I worked on its vision side and wrote its embedded C++. It could tell when something was close, but its abilities were very limited.

Here I cover our research, the design, and the prototype, including where the prototype fell short.

## The problem

On construction sites and in manufacturing zones, workers can lack immediate awareness of what is close to them. That leads to preventable collisions with machinery. A standard hard hat only protects once something has already hit the wearer.

We read two sources, the OSHA Education Center and BuildSafe (Construction Safety Council, 2024). Both list struck-by and heavy-machinery risk among construction's main hazards. OSHA's Fatal Four are falls, struck-by, caught-in or caught-between, and electrocution. Neither source suggests proximity-sensing technology. BuildSafe lists traditional controls such as communication and visibility.

On our display board we also argued that work-site safety focuses on equipment, such as shutdown buttons, manuals, and warning signs, and much less on the people who work around it.

## Research

We reviewed ten related products: a standard hard hat (OSHA 1926.100), first aid, fall arrest, insulated gloves, AR glasses, knee pads, an insulated head layer, in-hat communications, 360° AI vision, and wearable solar. The pattern we saw was that protection is passive or reactive, and that smart add-ons struggle with battery life, bulk, and comfort. Our idea was a proactive layer that adds little weight and power to a standard hat.

We also looked at what already exists and where it falls short:

- Single-function smart hats: one sensor and a short battery life.
- Worn badges: easy to lose, and they detect only moving objects.
- Wrist vitals monitors: often left unworn.
- Handheld gas detectors: no real-time alerts to coworkers.

For 360° AI vision, we used an AECbytes article. It describes construction sites pairing cameras, including 360° cameras, with AI models that detect hazards and send real-time alerts. It lists edge computing and wearable devices among the trends. Our design puts that idea on one worker's head, with the AI running on the hat.

Source: Vilibić, K. (2025). [Computer vision for construction safety monitoring and quality assurance](https://www.aecbytes.com/feature/2025/ComputerVision-Construction.html). *AECbytes*.

## Design targets

These come from our design document. They are targets, not test results.

| Area | Target |
| --- | --- |
| Comfort | 650 g maximum total weight, put on in under 15 seconds, comfortable for 10 or more hours |
| Protection | Meet ANSI Z89.1 (the US industrial head-protection standard) and survive a hammer hit without passing on significant force |
| Alerts | Relayed in 1 to 2 seconds |
| Power | 12 hours of active battery |
| Environment | -20 °C to 50 °C, and IP67 (dust-tight and protected against short immersion in water) |
| Cost | $150 to $300 per base unit, plus an enterprise data subscription |

We ranked ergonomics first and aesthetics last. Our lifecycle targets included a replaceable battery, quarterly sensor calibration, and replacing the shell after 5 years or any impact.

## Choosing a concept

We scored five concepts from 1 to 5 on cost, durability, safety priority, ease of implementation, and ergonomics. The highest total won.

| Concept | Total |
| --- | --- |
| AI danger detection with cameras and a redesigned hat (selected) | 18 |
| Durable hat with efficient data relay (hat plus site sensors) | 17 |
| Health-monitoring hat (heart rate, SpO2, skin temperature, haptic and mesh alerts) | 16 |
| Communication hat (bone-conduction audio, noise-cancelling mics, LoRa mesh) | 16 |
| GPS plus AI (lone-worker tracking, site heat maps, camera-based PPE and zone checks) | 13 |

The selected concept scored 5 for safety and 5 for ergonomics. Its lowest scores were for cost and ease of implementation, 2 each. We chose it because it put safety first. The other ideas stayed on our list as possible add-ons to the hat shell.

## The design concept

In our notebook, I documented the selected concept as three stages (Figure 1).

<figure>
  <img src="/assets/img/smart-hard-hat/design-concept.png" alt="Flow diagram of the design concept. Four brim cameras feed an onboard edge-AI stage that tracks objects and estimates time to impact. If the time to impact is under 1.5 seconds, haptic motors in the headband vibrate on the side of the threat. A battery with a thin-film solar layer is shown as the power source and marked as concept stage.">
  <figcaption>Figure 1. Our design concept as I documented it in our notebook, redrawn for this page. Our prototype did not build all of it.</figcaption>
</figure>

- **Detect.** In this plan, four micro-cameras sit flush in the brim and give a view of roughly 360°.
- **Process.** An onboard edge-AI model tracks objects that enter a calculated danger vector, such as a falling tool or a reversing forklift, and estimates time to impact. In the simplest case that is the distance to the object divided by how fast it is closing in. Edge means it runs on the hat, with no cloud connection. We researched YOLOv8, a fast object-detection model, for this stage.
- **Alert.** If the estimated time to impact is under 1.5 seconds, haptic (vibration) motors in the headband buzz on the side of the threat, to trigger an instinctive reaction.

The rest of the concept is a carbon-fiber shell (strong for its weight, to help hold the 650 g target with the electronics inside), an EPP multi-hit liner, stainless accessory rails, a low-profile vented shape, and a thin-film solar layer to help reach a 12-hour shift (concept stage). Our size target is about 11 by 9 by 6 inches. Our ANSI target is Type II, which also covers side impacts.

### On our display board

Our display board presents the idea as three elements that are meant to work in unison.

- **Live camera system.** Up to 3 cameras give 360° awareness of struck-by and collision hazards that a person could miss. Our "How it works" slide is titled "160 Degrees of Coverage." We described the cameras as a first layer of defense that tries to prevent accidents, where a standard hat only reduces the harm.
- **Vibration alerts.** In the original design, we hoped to connect each of the 3 cameras to its own vibration actuator. When a camera sees a possible danger, it signals its actuator to buzz, which tells the wearer where the danger is coming from.
- **GPS system with a heat map.** A live safety map tracks workers and equipment, including lone workers, so that people stay clear of heavy machinery and restricted zones. AI turns the data into heat maps of high-traffic danger zones, so managers can redesign workflow for safety. We did not build this part.

The design changed between our notebook and our board. We planned for 4 cameras and a redesigned shell. For the actual build we went with 3 cameras, and the board shows them mounted on the outside of the hat's existing shell.

## Design viability

I wrote our design-viability analysis myself. In it, I looked at whether the design was worth building and what could go wrong. This was analysis on paper, and I tested none of it.

### Standards

ANSI Z89.1 says our camera mount cannot require drilling into the shell. So the camera, the vibration sensor, and the battery pack all mount on the outside, and the shell, suspension, and structure stay as they are. We intended this to stay consistent with OSHA head-protection requirements. That is our intent, not a result, and nothing was certified.

### Life cycle

I traced the hat through 5 phases of its anticipated life:

1. **Raw materials:** silicon for the camera sensors and for chips like the Raspberry Pi or ESP32, and copper and gold for the wiring and circuit-board traces.
2. **Manufacturing:** chips assembled onto circuit boards, the camera housing and mounting clips injection molded, the detection software loaded, and each unit stress-tested for impact, dust and water, and detection latency.
3. **Packaging and distribution:** recycled cardboard, freight to construction suppliers and firms, and early adopters such as safety managers and select crews.
4. **Use:** worn for 360-degree detection of falling objects and charged daily over USB-C. Maintenance is lens cleaning, helped by an oleophobic coating, and occasional over-the-air firmware updates.
5. **End of life:** hard hats expire after 2 to 5 years, so the camera module unclips and moves to a new hat or goes to an e-waste facility.

### Ethics

I argued that the hat is worth developing because it could prevent fatal struck-by accidents, and that this outweighs the environmental cost of making it, which includes mining finite resources such as lithium and producing electronic waste. I also set out to minimize waste and protect the wearer's privacy.

### Failure

In our failure mode and effects analysis (FMEA), I documented one failure: a camera lens covered by dust or mud, which blinds detection. We designed an audible alert that tells the wearer when the camera's view is blocked.

## The prototype

Our prototype was a small, limited version of the detection idea. It could tell when something was close, and it then gave a buzzer or vibration alert. It did not work as well as the design called for, and its abilities were very limited. We did not record any test measurements, so I report none.

We planned for 4 cameras and went with 3 for the actual build. We used the Seeed Studio XIAO ESP32S3 Sense board and the OV2640 camera, together with an Arduino and a breadboard.

I worked on the prototype's vision side and wrote its embedded C++, which is code that runs directly on a small microcontroller board instead of on a computer. A teammate built the buzzer and vibration alert.

What held us back most was time. The capstone ran in my senior year of high school and started later than planned because of scheduling conflicts, which left little time to build the prototype.

## Tools

**Used**

- **C++:** the embedded code I wrote for the prototype.
- **Seeed Studio XIAO ESP32S3 Sense:** a small board with an ESP32-S3 processor and camera support.
- **OV2640 camera:** the camera for the vision side. We researched the 160° version, which Seeed's documentation says plugs straight into the expansion board's 24-pin FPC connector, with no adapters.
- **Arduino and breadboard:** part of the prototype's electronics.
- **Decision matrix:** how we compared the five concepts.
- **SCAMMPERR:** a checklist of prompts, such as substitute, combine, and adapt, that we used to list ideas for a next version.
- **Life-cycle analysis and FMEA:** the two methods I used in my design-viability analysis. I did both on paper.

**Researched**

- **YOLOv8:** a fast object-detection model, researched for the edge-AI stage.

## What I did not build or test

- The prototype was limited, and we did not record test measurements. I report none.
- The numbers in our design targets are targets. We did not test the design against ANSI Z89.1, and nothing was certified. We intended the design to remain consistent with OSHA head-protection requirements. That is our intent, not a result.
- Our research was reading and product review. We have no survey or interview results.
- YOLOv8 was only research. The prototype did not run it.
- The GPS heat map is on our display board only. We did not build it.
- Our specifications also list fall detection and gas monitoring. I did not include either one in the concept I documented, so I treat them as future work.

## What I would change

- Start the build earlier, and plan the prototype around the time available.
- Test the camera detection on its own first, and record how close something must be for it to trigger. Add the alert after that.

## Ideas for a next version

These came from our SCAMMPERR brainstorm.

- Move the processor to a belt pack to keep the hat light.
- Add a transparent visor display that shows warning zones from the cameras.
- Adapt car collision-avoidance algorithms to site machinery.
- Scale alert volume and strobe lights with ambient noise.
- Have the hat signal approaching vehicles to slow or stop.
- Use a flexible graphene battery in the lining.

## My part

I documented the selected concept and wrote the final project documents, including the design-viability analysis, which is my own work. The project as a whole was a team effort. On the prototype, I worked on the vision side and wrote the embedded C++. A teammate built the buzzer and vibration alert. Other teammates covered research and testing methods, CAD and document control, and communications, scheduling, and visual aids.
