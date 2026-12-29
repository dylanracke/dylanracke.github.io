---
title: "Prosthetic Hand Noise Control"
summary: "A MATLAB program that cleans a simulated muscle signal and turns it into open and close commands for a prosthetic hand."
date: 2026-11-01
end_date: "2026-12"
status: "Complete"
published: true # set to false to hide this page
role: "Individual project for Purdue's first-year engineering MATLAB course"
tools: ["MATLAB", "FFT filtering (fft, ifft)", "Moving average (movmean)", "Envelope detection", "Simulated EMG signal", "Stress testing"]
links:
  - label: "Source code (MATLAB)"
    url: "https://github.com/dylanracke/dylanracke.github.io/tree/main/code/prosthetic-hand-noise-control"
---

This was my individual project for Purdue's first-year engineering MATLAB course: a program that takes a noisy, simulated muscle signal and decides when a prosthetic hand should open or close.

<figure>
  <img src="/assets/img/prosthetic-hand-noise-control/five-panel-figure.png" alt="Five plots on a dark background: a raw noisy signal with five red squeeze markers, the filtered signal, the signal envelope with two dashed threshold lines, the hand command matching the true squeezes, and a line chart of accuracy falling as noise rises.">
  <figcaption>Figure 1. My program&rsquo;s five-panel figure for a noise level of 0.5, 5 squeezes, and a threshold level of 0.5. The envelope panel shows the close threshold (red dashed) and the open threshold (green dashed).</figcaption>
</figure>

## The problem

Prosthetic hands read the small electrical signal a muscle makes when it tightens. This signal is called EMG (electromyography). Raw EMG is noisy, with sensor noise, a 60 Hz hum from wall power, and slow drift. It has to be cleaned before a device can act on it.

## How it works

1. My program generates a fake EMG signal with noise, hum, drift, and bursts of activity at known times. The bursts stand in for squeezes.
2. It filters the signal in the frequency domain with `fft` and `ifft`, keeping 20 to 450 Hz and removing the hum.
3. It takes the absolute value, so the negative swings count as signal, and smooths the result with `movmean` to get an envelope. The envelope is a smooth curve of how strong the signal is.
4. Two thresholds decide the command. A higher one closes the hand and a lower one opens it. Using two keeps the output from flickering at high noise.
5. It compares the commands with the known squeeze times and reports accuracy. Accuracy is the share of samples where the command matches the true squeeze.

The user enters a noise level, a number of squeezes, and a threshold level. The program checks each entry and asks again if it is not valid. It reports accuracy, squeezes detected out of the total, and extra close events. It also draws the five-panel figure of the stages.

The program then runs a stress test. It repeats the whole process five times at each of seven noise levels, from 0.1 to 3, and averages the accuracy at each level.

Some settings are fixed in the code: 2,000 samples per second, 10-second recordings, and a fixed random seed. The same inputs therefore always give the same result.

I used a simulated signal because I had no EMG sensor, and accuracy can only be scored when the true squeeze times are known.

## Tools

- **MATLAB:** runs the whole program, from the simulated signal to the final figure.
- **`fft` and `ifft`:** filter the signal by frequency. They are core MATLAB functions, so no extra toolbox is needed.
- **`movmean`:** smooths the rectified signal into an envelope.
- **`subplot` and `plot`:** draw the five-panel figure of the stages.

## The code

The program is one main script and six functions, each in its own file. To run it, put all seven files in one folder, open that folder in MATLAB, and type `emgProject`. The source is on [GitHub](https://github.com/dylanracke/dylanracke.github.io/tree/main/code/prosthetic-hand-noise-control), with a short README.

| File | What it does |
| --- | --- |
| `emgProject.m` | The main script. Asks for the three inputs, runs every step, prints the results, runs the stress test, and draws the figure. |
| `getValidNumber.m` | Asks for one number and repeats until it passes the error checks. |
| `generateEmgSignal.m` | Builds the simulated signal with known squeeze times, noise, 60 Hz hum, and drift. |
| `fftFilter.m` | Keeps the frequencies between two cutoffs, and can remove one more, using `fft` and `ifft`. |
| `extractEnvelope.m` | Filters to 20 to 450 Hz with the hum removed, takes the absolute value, and smooths it into an envelope. |
| `classifyCommands.m` | Turns the envelope into open and close commands with two thresholds. |
| `scoreCommands.m` | Compares the commands with the true squeezes and returns accuracy, squeezes detected, and close events. |

## Results

With a noise level of 0.5, 5 squeezes, and a threshold level of 0.5, my program scored 98.4% accuracy. It detected all 5 squeezes and produced no extra close events. The close threshold was 0.608 and the open threshold was 0.502. The program labels 95% or higher "Excellent".

In the stress test, I averaged five simulated recordings at each noise level:

| Noise level | Average accuracy |
| --- | --- |
| 0.1 | 98.2% |
| 0.5 | 98.2% |
| 1.0 | 97.7% |
| 1.5 | 96.7% |
| 2.0 | 92.8% |
| 2.5 | 87.4% |
| 3.0 | 82.1% |

Accuracy stays near 98% up to a noise level of 1, then falls to 82.1% at a noise level of 3. All of this is simulated data.

## What went wrong

My copy of MATLAB did not have the Signal Processing Toolbox, so the usual filter functions were not available. I used a filter built only from core functions instead.

## What I did not test

All of my data is simulated, and the filter was built for the noise I generated. I have not tried it on real muscle signals, so a good score here does not mean it would work on a real user. This is a standalone simulation, separate from my work on the [EPICS hand](/projects/aesthetic-myoelectric-prosthetic-hand/).

## What I would change

- Use real EMG recordings in place of simulated ones.
- Build a filter that works in real time. This one needs the whole recording first.
- Set the thresholds automatically for each person.

## How I built it

I chose the project and set its scope, and I ran and tested it in MATLAB. Claude wrote most of the code and the documentation, and the header of each code file says so.
