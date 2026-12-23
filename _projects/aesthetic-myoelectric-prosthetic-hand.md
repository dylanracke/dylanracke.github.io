---
title: "Aesthetic Myoelectric Prosthetic Hand"
summary: "A Purdue EPICS project since 2023: a muscle-controlled display hand for the Weldon School of BME. I joined in 2026 as a Mechanical Systems Lead."
date: 2026-08-01
end_date: "present"
status: "In progress"
role: "Mechanical Systems Lead, on a team of 6 (3 mechanical, 3 electrical)"
tools:
  - "Fusion 360"
  - "Servo motors"
  - "3D printing (Prusa)"
  - "BioRender"
links: []
---

The Aesthetic Myoelectric Prosthetic Hand (AMP) is a long-running project in Purdue's EPICS program, a service-learning design program in which student teams partner with community organizations. It is a display hand for the Weldon School of Biomedical Engineering. A myoelectric hand is controlled by the electrical signals a person's muscles make. This one is meant as a hands-on way for biomedical engineering students to see biosignal processing, sensor integration, and prosthetic design in one device. It also has to look good.

The project began in 2023. I joined in August 2026 as one of the Mechanical Systems Leads, on a team of 6: 3 on the mechanical side and 3 on the electrical side.

<figure>
  <img src="/assets/img/aesthetic-myoelectric-prosthetic-hand/design-render.jpg" alt="Illustration of the display setup: a dark hand on an angled base, white strings running from the hand to servo motors on a black plate, a green control board, and two electrode pads.">
  <figcaption>Figure 1. Illustration of the 2026 design on its display base: the hand, the servo plate, a control board, and two electrode pads. Made in BioRender by a teammate and me for the team's display poster.</figcaption>
</figure>

## The problem

A display hand that only looks like a hand does not teach anyone how a prosthetic works. The goal is a hand that is visually appealing and also opens and closes on a muscle signal.

## How it works

Figure 1 shows the parts. The path from muscle to finger has seven steps:

1. The user moves a finger.
2. An EMG (electromyography) sensor picks up the small electrical signal from the muscle contraction.
3. A circuit amplifies the signal and filters out noise.
4. An Arduino evaluates the signal's amplitude and runs it through a series of checkpoints.
5. If the signal is strong enough, the Arduino has the circuit trigger a servo motor.
6. The servo rotates and pulls a string that runs through a channel inside the finger.
7. The string pulls the finger closed, so the hand mirrors the user's movement.

## Project history

- **2023:** An Arduino read the first EMG signal and made one finger flex. The first full hand CAD model and a filtering and amplifying circuit were built.
- **2024:** Several servos drove several fingers. The finger tensioning system was finalized and tested, and the beta prototype foundation was completed.
- **2025:** The alpha prototype was built in PLA, and a PCB was manufactured. A notch filter was created, and one EMG sensor triggered three fingers. The palm was reprinted and the final prototype assembled.
- **2026:** The team switched from the alpha design to a better model that meets the criteria. The PCB and notch filters were redesigned, and clustering and classification were added to recognize rock-paper-scissors movements.

This timeline comes from the team's display poster. The 2023 to 2025 entries are earlier teams' work, from before I joined.

## The design so far

- Servo-driven, string-actuated fingers, taking inspiration from an existing hand design.
- The servos sit on a plate outside the hand. Keeping them inside the palm made the hand too blocky, and moving them out suits a display.
- The servos are staggered on the plate, so the plate stays in proportion to the wrist and palm. A test plate with slots in growing sizes was used to find the fit that was neither too tight nor too loose.
- The parts are printed in PETG instead of PLA. The team ordered gray filament rather than white because gray shows fewer scuffs.
- A 1.5x scale reference hand was built as a mock-up for the electrical team.

<figure>
  <img src="/assets/img/aesthetic-myoelectric-prosthetic-hand/palm-cad.jpg" alt="CAD view of the palm piece and a separate flat strip with five slots.">
  <figcaption>Figure 2. CAD view of the 2026 palm and a separate five-slot strip. From the team's display poster.</figcaption>
</figure>

## A change along the way

On the printed hand, the pinkie and ring fingers bent back much further than a natural finger. The team compared fixes and chose to change the CAD of the existing design instead of starting over. I suggested keeping that section able to bend forward and changing the curve on the back to limit how far it bends.

## Tools

### Mechanical side

- **Fusion 360:** the team's CAD for the palm, fingers, linkage, and servo plate.
- **Servo motors:** pull the strings that move the fingers. They sit on a plate outside the hand.
- **3D printing (Prusa):** a teammate's Prusa printer makes the parts, in PETG.

### Electrical side (the electrical team's work)

- **EMG sensor:** picks up the muscle signal that tells the hand to move.
- **Filter and amplifier circuit:** amplifies the signal and filters out noise. It includes a notch filter, which removes one narrow band of frequencies, such as power-line hum. The team had a PCB manufactured for it in 2025 and redesigned the PCB and notch filters in 2026.
- **Arduino:** evaluates the signal and decides when to trigger a servo.

### Display

- **BioRender:** a teammate and I made the display illustration (Figure 1) in BioRender.

## Design review

The team presented the design at a design review in October 2026. A reviewer asked whether an EMG armband could replace the electrodes. The team had tried one, and it did not yet give signals strong enough to rely on. It may be worth revisiting later. The team gave a final design review in December 2026 and answered the reviewers' questions.

## Testing

I wrote the test methods for the team's design specs. Each method says what is being tested, how to run the test, and what counts as passing. This page does not report test results yet.

## My part

I am the Mechanical Systems Lead. I helped design the finger linkage system and brainstormed new solutions for the joints. I also helped brainstorm moving the servo motors from inside the hand to a plate outside it, so the hand looks better on display. I suggested the back-curve change for the pinkie and ring fingers. I wrote the test methods for the design specs, and a teammate and I made the display illustration in BioRender. I presented part of the October design review. My work is on the mechanical side. The EMG sensing and electronics are handled by the electrical members of the team, and a teammate prints the parts.
