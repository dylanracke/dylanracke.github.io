---
title: "Optical Spectrometer"
summary: "We built a spectrometer prototype for Maker Faire 2025. My job was mostly the Arduino code, and I also worked on the hardware and the base 3D model."
date: 2025-03-01
end_date: "2025-05"
status: "Prototype"
role: "Mostly the Arduino code, plus hardware and the base 3D model, on a team of 3"
tools: ["Arduino Uno", "Elegoo TFT LCD", "Photoresistor", "Servo", "Diffraction grating", "LED strip", "Adafruit libraries", "Breadboard", "3D printing", "Soldering"]
links:
  - label: "Project video"
    url: "https://www.youtube.com/watch?v=gQXa2NqEIP0"
---

My team of 3 built a spectrometer for Maker Faire 2025. To get a budget, we proposed the idea to our engineering teachers. We wanted a low-cost instrument that shows the wavelength of a color of light as a graph on an LCD screen.

I was assigned the coding role, and my job was mostly the code. I also co-authored our technical proposal and parts budget, and worked on the hardware and the base 3D model. At Maker Faire the hardware did not work, so the LCD showed only the calculated wavelength and servo angle, not a reading from the photoresistor. I have no measured accuracy to report.

## How we designed it to work

This is the design from our proposal.

<figure>
  <img src="/assets/img/optical-spectrometer/block-diagram.jpg" alt="Hand-drawn block diagram titled Spectrometer. Four boxes: User Interface holds the Elegoo LCD and the Chromebook inputs. Control System holds the servo motor and the LED strip. Sensor holds the photoresistor. Power holds a power supply and a 9V battery. A legend says dashed lines are signal and code, and solid lines are power.">
  <figcaption>Figure 1. Our hand-drawn block diagram from the proposal. Dashed lines are signals and code. Solid lines are power.</figcaption>
</figure>

1. The user types a color on a Chromebook.
2. The code turns that color into a servo angle with our wavelength formula.
3. The servo turns a diffraction grating, which splits the white light from an LED strip into its colors. Two razor blades make a narrow slit that lets a sliver of light through.
4. A photoresistor reads how bright that light is and sends the value to the LCD.
5. The LCD graphs light against wavelength.

A 9V battery powers the LCD, the servo, the photoresistor and the LED strip.

At Maker Faire, step 4 did not work. The photoresistor reading did not reach the graph.

## Parts and budget

We listed 11 parts in our proposal, with what each one is for. We put the amount needed as 0 for the filament, the Arduino Uno and the photoresistor, so those three are not in the total.

| Part | What it is for | Cost | Amount needed |
| --- | --- | --- | --- |
| Filament | Needs to be black to minimize light inside the enclosure | $25.99 | 0 |
| Diffraction grating | Splits wavelengths of light | $9.99 | 1 |
| Razor blade | Creates a narrow slit for light to enter and exit the enclosure | $6.99 | 1 |
| LED strip | Creates white light | $9.99 | 1 |
| Servo motor | Rotates the diffraction grating | $13.99 | 1 |
| Arduino Uno | Runs code to control the servo and record results | $14.99 | 0 |
| Photoresistor | Measures brightness of wavelengths | $5.99 | 0 |
| Cuvette | Holds solution | $13.59 | 1 |
| Fasteners | Size M3 | $25.99 | 1 |
| Screwdriver | Used to install screws | $12.76 | 1 |
| LCD screen | Displays results of measurements | $12.65 | 1 |

Cost times amount needed adds up to $105.95, which was our project cost.

## The housing

We 3D printed the housing. We planned on black filament, to minimize light inside the enclosure.

<figure>
  <img src="/assets/img/optical-spectrometer/housing-top-view.png" alt="Top-down render of a square 3D-printed tray. It has a small hole in each corner, four small gray tabs, a large round opening at the top right, two small square openings, and a curved wall in the middle.">
  <figcaption>Figure 2. Top view of our housing model, as rendered. The tray has corner holes, small tabs, a large round opening and a curved inner wall.</figcaption>
</figure>

We called the housing a lunchbox, and everything fit when we printed it. A smaller, simpler print would have been better than the bulky box.

## Build log

These are my dated notes. We planned hardware and coding for April 17 to 29, the 3D model files and finishing the code for May 1 to 9, and the print, assembly and testing for May 13 to 21. The library problems took the week of May 5, and I got the graph on the LCD on May 13.

| Date | What happened |
| --- | --- |
| Apr&nbsp;21 | We prepared the calculations for the spectrometer and came up with an equation for the height and angle outputs of the theoretical design. |
| Apr&nbsp;23 | We began assembling the Arduino board and tried out the Elegoo LCD screen. |
| Apr&nbsp;25 | I put the formula into the code. |
| Apr&nbsp;29 | I connected the LCD wires and started the base code. |
| May&nbsp;1 | I kept coding and fixed problems in the base code. |
| Week of May&nbsp;5 | I spent the whole week trying to recompile and fix the Adafruit library problems. |
| May&nbsp;13 | I fixed the Adafruit versions and wrote compatible code. The LCD showed a graph. |
| May&nbsp;15 | I changed the graph axes to wavelength and light, and wired the photoresistor, a regular resistor and the LED to the breadboard. |
| May&nbsp;19 | I tried to connect the graph to the external photoresistor instead of the one on the Arduino, but could not get it to work. We worked on LED strip lighting problems and changed the razor length on the physical spectrometer. I got the servo to turn according to the wavelength formula. |
| May&nbsp;21 | I finished the code as well as I could, to get the most of the project working for Maker Faire. |

The photo below is from May 13, the date shown on the LCD.

<figure>
  <img src="/assets/img/optical-spectrometer/lcd-test-screen.jpg" alt="A hand holds a TFT LCD module with a USB cable plugged in at the right. The blue screen has a thin red frame. It shows Hello World! in large red letters, Arduino Uno + TFTLCD in small green letters, and the date Tuesday, 2025/05/13 at the bottom.">
  <figcaption>Figure 3. A test screen on the TFT LCD. The screen shows the date May 13, 2025. It tests the display and is not the spectrometer graph.</figcaption>
</figure>

## Problems and fixes

- **Libraries.** The code used 9 libraries, and we had not planned for how much compiling that needed. On May 13 the Adafruit versions finally matched and the LCD showed a graph.
- **Board.** We started the circuit on an Elegoo Arduino board. Compiling problems led us to switch to an Arduino Uno.
- **Servo and LCD.** Compiling failed for the connection between the servo and the LCD. We used AI to get around it.
- **Two interfaces, two inputs.** The code was the biggest challenge, because it had to handle two user interfaces and two inputs and needed a lot of micromanaging.
- **Servo twitching.** Too much power was going to the servo, and it twitched.
- **Photoresistor.** It did not work at first. We replaced it three times.
- **Hardware.** We had serious hardware problems, and we fixed them by soldering.
- **After reassembly.** The code acted up once we put everything back together. A long coding session fixed it.

## Tools

- **Arduino Uno:** runs the code that controls the servo and records the results.
- **Elegoo TFT LCD:** shows the graph.
- **Photoresistor:** the sensor meant to measure how bright the light is. Its reading did not reach the graph at Maker Faire.
- **Servo:** turns the diffraction grating.
- **Diffraction grating:** splits light into its wavelengths.
- **LED strip and razor blades:** the strip is the white light source, and two blades make the narrow slit.
- **Arduino libraries:** the code used 9. Matching the Adafruit versions put the graph on the screen.
- **Breadboard:** I wired the photoresistor, a regular resistor and the LED on it on May 15.
- **3D printing:** the housing.
- **Soldering:** how we fixed our hardware problems.
- **AI tool:** we used it to get around the servo and LCD compile problem above.

## My part

I was assigned the coding role, and my job was mostly the code. I wrote the Arduino code that uses our trigonometric wavelength formula to set the servo's angle and show the calculated wavelength on the TFT LCD. That included putting the formula into code on April 25, working through the library problems in May, and finishing the code on May 21. I also co-authored our technical proposal and parts budget, and worked on the hardware, the base 3D model and the rest of the project with my team.

## What worked and what did not

- **What worked.** A graph on the LCD (May 13), the graph axes set to wavelength and light (May 15), and the servo turning to the angles from the wavelength formula (May 19).
- **What did not work.** At Maker Faire the hardware did not work, so the LCD showed only the calculated wavelength and servo angle. On May 19 I could not get the photoresistor to connect to the graph, and by May 21 I had finished the code as well as I could.
- **No test results.** We set targets in our proposal. We wanted a wavelength on the graph for each color typed in, for example 750 nm for red and 380 to 450 nm for violet. We wanted servo angles of 68° for green, 74° for violet and 63° for red. I have no test results for these, so I do not claim we met them.
- **No code to show.** I no longer have access to the Arduino code, so I cannot publish it or show it here.

## What I learned

- A spectrometer analyzes light by splitting it into its wavelengths.
- How to put trigonometric functions into code. My code before this used only the linear functions from basic algebra.

## What I would change

- Plan the code ahead of time. I did not know how much compiling the 9 libraries would need.
- Test each component earlier, to check that it works.
- Print a simpler, smaller housing.
