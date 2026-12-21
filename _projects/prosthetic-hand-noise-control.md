---
title: "Prosthetic Hand Noise Control"
summary: "A MATLAB program that cleans a simulated muscle signal and turns it into open and close commands for a prosthetic hand."
date: 2026-11-15
status: "Complete"
published: false # hidden until you change false to true
role: "Individual project for Purdue's first-year engineering MATLAB course"
outcome: "Turns a noisy simulated muscle signal into open and close commands, then scores itself against known squeezes."
tools: ["MATLAB"]
links: []
---

A MATLAB program that takes a noisy, simulated muscle signal and decides when a prosthetic hand should open or close.

## The problem

Prosthetic hands read the small electrical signal a muscle makes when it tightens. This signal is called EMG. Raw EMG is noisy, with sensor noise, a 60 Hz hum from wall power, and slow drift. It has to be cleaned before a device can act on it.

## How it works

1. The program generates a fake EMG signal with noise, hum, drift, and bursts of activity at known times. The bursts stand in for squeezes.
2. It filters the signal in the frequency domain with `fft` and `ifft`, keeping 20 to 450 Hz and removing the hum.
3. It takes the absolute value and smooths the result with `movmean` to get an envelope.
4. Two thresholds decide the command. A higher one closes the hand and a lower one opens it. Using two keeps the output from flickering at high noise.
5. It compares the commands with the known squeeze times and reports accuracy.

The user enters a noise level, a number of squeezes, and a threshold level. The program checks each entry and asks again if it is not valid. It reports accuracy, squeezes detected out of the total, extra close events, and a stress test across noise levels. It also draws a five-panel figure of the stages.

## What went wrong

My copy of MATLAB did not have the Signal Processing Toolbox, so the usual filter functions were not available. The filter uses only core functions instead.

## What this does not show

All of the data is simulated, and the filter was built for the noise I generated. A good score here does not show it would work on a real user. This is a standalone simulation. It is not part of the [EPICS hand](/projects/aesthetic-myoelectric-prosthetic-hand/), and it has not been tried on real muscle signals.

## What I would change

- Use real EMG recordings in place of simulated ones.
- Build a filter that works in real time. This one needs the whole recording first.
- Set the thresholds automatically for each person.

## How I built it

I chose the project and set its scope, and I ran and tested it in MATLAB. Claude wrote most of the code and the documentation. The code is not published here.

<!--
Before you change "published:" to true:
  1. Check your course rules on AI help and on posting your own project, in the syllabus or with your instructor.
  2. Edit "How I built it" so it says exactly what you did. Be ready to explain every function in an interview.

To strengthen this page, add:
  1. The five-panel figure as an image (assets/img/prosthetic-hand-noise-control/), and set "image:" above. Crop out any header that shows your name, email, or team ID.
  2. The accuracy at one noise level you ran, with that noise level. Leave out any number you did not measure.
Do not upload the .m files. Their headers contain your Purdue email and team ID.
-->
