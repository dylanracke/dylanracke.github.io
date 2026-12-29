---
title: "Aesthetic Myoelectric Prosthetic Hand"
summary: "A Purdue EPICS display hand for the Weldon School of BME. I'm on the mechanical team: finger linkage, servo plate, print fit and test methods."
date: 2026-08-01
end_date: "present"
status: "In progress"
role: "On the mechanical team of a 6-student team (3 mechanical, 3 electrical)"
tools:
  - "Fusion 360"
  - "Servo motors"
  - "PETG 3D printing"
  - "BioRender"
  - "Oscilloscope"
  - "Multimeter"
links: []
---

The Aesthetic Myoelectric Prosthetic Hand (AMP) is a long-running project in Purdue's EPICS program, a service-learning design program in which student teams partner with community organizations. It is a display hand for the Weldon School of Biomedical Engineering. A myoelectric hand is controlled by the electrical signals a person's muscles make. This one is meant as a hands-on way for biomedical engineering students to see biosignal processing, sensor integration, and prosthetic design in one device. It also has to look good.

The project began in 2023. I joined in August 2026 on the mechanical team, in a team of 6 students: 3 mechanical and 3 electrical. Most of this page is the mechanical side, which is my part.

<figure>
  <img src="/assets/img/aesthetic-myoelectric-prosthetic-hand/design-render.jpg" alt="Illustration of the display setup: a dark hand on an angled base, white strings running from the hand to servo motors on a black plate, a green control board, and two electrode pads.">
  <figcaption>Figure 1. Illustration of the 2026 design on its display base: the hand, the servo plate, a control board, and two electrode pads. Made in BioRender by a teammate and me for the team&rsquo;s display poster.</figcaption>
</figure>

## The problem

A display hand that only looks like a hand does not teach anyone how a prosthetic works. The goal is a hand that looks good and also opens and closes on a muscle signal.

## The finger linkage

The fingers are string-actuated, taking inspiration from an existing hand design. A servo pulls a string that runs through a channel inside the finger, and the string pulls the finger closed. I helped design the finger linkage and brainstormed new solutions for the joints.

## The servo plate

The hand has five servos. Keeping them inside the palm made the hand too blocky, so the team moved them out onto a plate outside the hand, which suits a display. The servos are staggered on the plate, so the plate stays in proportion to the wrist and palm. I helped design the staggered plate.

## Print and fit

The parts are printed in PETG instead of PLA. The team ordered gray filament rather than white because gray shows fewer scuffs. A teammate's Prusa printer makes the parts. I iterated the PETG prints and a test plate with slots in growing sizes, to find the fit for the five-servo hand that was neither too tight nor too loose.

A 1.5x scale mock-up hand was built for the electrical subteam to work with. I helped build it.

<figure>
  <img src="/assets/img/aesthetic-myoelectric-prosthetic-hand/palm-cad.jpg" alt="CAD view of the palm piece and a separate flat strip with five slots.">
  <figcaption>Figure 2. CAD view of the 2026 palm and a separate five-slot strip. From the team&rsquo;s display poster.</figcaption>
</figure>

## A change in week 12

In week 12 of the semester, the pinkie and ring fingers on the printed hand bent back much further than a natural finger. The team compared fixes and chose to change the CAD of the existing design instead of starting over. I proposed a Fusion 360 fix: keep that section able to bend forward, and reshape the curve on the back to limit how far it bends.

## Testing

I wrote the test methods for the team's design specs. Each method says what is being tested, how to run the test, and what counts as passing. This page does not report test results yet.

## Design reviews

I presented the problem and the specs at the team's design review in October 2026. A reviewer asked whether an EMG armband could replace the electrodes. The team had tried one, and it did not yet give signals strong enough to rely on. It may be worth revisiting later. The team gave a final design review in December 2026 and answered the reviewers' questions.

## How the whole hand works

This is the team's system. The electrical subteam handles the sensing, the circuit and the Arduino, which are steps 2 to 5. Figure 1 shows the parts. The path from muscle to finger has seven steps:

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

This timeline comes from the team's display poster. The 2023 to 2025 entries are earlier teams' work, from before I joined. The electronics entries are not my work.

## Tools

### Mechanical side

- **Fusion 360:** the team's CAD for the palm, fingers, linkage, and servo plate. I proposed the finger fix above in it.
- **Servo motors:** five, which pull the strings that move the fingers. They sit on a plate outside the hand.
- **PETG 3D printing:** a teammate's Prusa printer makes the parts. I iterated the prints and the slot-size test plate.

### Electrical side (the electrical subteam's work)

- **EMG sensor:** picks up the muscle signal that tells the hand to move.
- **Filter and amplifier circuit:** amplifies the signal and filters out noise. It includes a notch filter, which removes one narrow band of frequencies, such as power-line hum. The team had a PCB manufactured for it in 2025 and redesigned the PCB and notch filters in 2026.
- **Arduino:** evaluates the signal and decides when to trigger a servo.

### Basic checks (mine)

- **Oscilloscope and multimeter:** I used both for basic checks while supporting the electrical subteam. I did not keep notes on what was measured, so this page reports no measurements.

### Display

- **BioRender:** a teammate and I made the display illustration (Figure 1) in BioRender.

## My part

- I am on the mechanical team, 3 of the team's 6 students.
- I helped design the string-actuated finger linkage and the staggered external servo plate.
- I iterated PETG prints and slot-size test plates for the five-servo hand to dial in the fit.
- I proposed the Fusion 360 fix for the over-bending pinkie and ring fingers.
- I wrote the test methods for the design specs and presented the problem and the specs at the October design review.
- A teammate and I made the BioRender display illustration, and I helped on the poster.
- I supported the electrical subteam at a beginner level by helping build the 1.5x mock-up hand and using an oscilloscope and a multimeter for basic checks.
- Not mine: the circuit board, the filters, the Arduino code, and the electrode and armband testing. The electrical subteam handled the electronics.
