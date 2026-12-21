---
title: "Optical Spectrometer"
summary: "A team spectrometer for Maker Faire 2025, built to show the wavelength of a color of light as a graph on an LCD. I wrote the Arduino code."
date: 2025-05-15
status: "Prototype"
role: "Arduino code, on a team of 3"
tools:
  - "Arduino Uno"
  - "TFT LCD"
  - "Photoresistor"
  - "Servo"
  - "Diffraction grating"
  - "LED strip"
  - "Razor blades"
  - "3D printing"
  - "Soldering"
links:
  - label: "Original write-up"
    url: "https://dylanracke.wordpress.com/maker-faire-2025/"
  - label: "Project video"
    url: "https://www.youtube.com/watch?v=gQXa2NqEIP0"
---

A spectrometer built by a team of 3 for Maker Faire 2025. It was built to show the wavelength of a color of light as a graph on an LCD screen.

## How it works

1. An LED strip lights the sample, and two razor blades form a narrow slit that lets a sliver of light through.
2. A servo moves a diffraction grating through that light to separate the colors.
3. A photoresistor measures how bright the light is.
4. The Arduino Uno works out the servo angle from a wavelength formula and graphs the light level against wavelength on the LCD.
5. A 3D-printed housing holds the parts.

## Tools

- **Arduino Uno:** runs the code. It reads the photoresistor, turns the servo, and draws the graph. The team started with an Elegoo board and switched to the Uno after compiling problems.
- **TFT LCD:** shows the graph of light level against wavelength.
- **Photoresistor:** measures how bright the light is. It was replaced three times.
- **Servo:** moves the diffraction grating through the light.
- **Diffraction grating:** separates the light into its colors.
- **LED strip and razor blades:** the strip lights the sample, and the two blades form a narrow slit.
- **3D printing:** the team printed the housing.
- **Soldering:** fixed some of the hardware problems.
- **Arduino libraries:** the code used 9. Fixing the Adafruit library versions on May 13 put a graph on the screen.
- **AI tool:** the original write-up says the team used one to get around the compiling problem. It does not name the tool.

## My part

I wrote the Arduino code that reads the photoresistor and draws the graph on the LCD.

## What went wrong

- Library problems kept the code from compiling for the whole week of May 5. The code used 9 libraries, and we had underestimated how much compiling work they needed. We moved from an Elegoo board to an Arduino Uno, and fixing the Adafruit library versions on May 13 put a graph on the screen.
- The servo twitched because too much power was going to it. By May 19 it was turning to the angles that the wavelength formula gave.
- The photoresistor did not work at first and was replaced three times.

## What I would change

Plan the code before building, test each part early, and print a smaller, simpler housing.

## Results

- Cost: the build came in at $136, under the team's budget.
- The LCD showed a graph once the library versions were fixed, and the servo turned to the angles from the wavelength formula.
