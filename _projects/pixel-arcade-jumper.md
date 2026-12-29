---
title: "Pixel Arcade: Jumper"
summary: "A parkour game on a 16 by 16 LED matrix, built by a team of 3. I designed half of the levels, coded the lava blocks, did half of the soldering, and worked on the hardware."
date: 2024-10-01
end_date: "2024-12"
status: "Complete"
role: "Half of the levels, the lava block code, half of the soldering, wiring, and the backboard, on a team of 3"
tools:
  - "Arduino (C++)"
  - "NeoPixel LED matrix"
  - "Joystick"
  - "Pushbutton"
  - "Breadboard and jumper wires"
  - "Soldering"
  - "Wood and spray paint"
---

Pixel Arcade was a class project for a team of 3. We built Jumper, a parkour game that runs on a 16 by 16 matrix of NeoPixel LEDs. The player is a red ball, and a level ends when the ball reaches the end of the obstacle course. I designed half of the levels, coded the lava blocks, and helped with the code that moves the player from one level to the next. I also did half of the soldering and worked on the wiring and the wooden backboard.

## The game

In Jumper, the player is a red ball that does parkour across platforms. The NeoPixel matrix displays the platforms, and the ball falls under gravity, which makes the movement feel realistic. The player moves with a joystick and jumps with a button.

A player wins by reaching the end of the obstacle course and loses by falling or touching lava, which shows as orange. The game has a tutorial and 5 levels.

## How the build went

We kept a daily log from October 22 to November 14, 2024.

| Date | What happened |
| --- | --- |
| Oct&nbsp;22 | We formed our group, started on the Arduino, and chose the game. |
| Oct&nbsp;24 | We coded the platforms, the player, and lava. I worked on the maps for the parkour. |
| Oct&nbsp;28 | We coded the joystick and began finalizing the levels. I created more maps. |
| Oct&nbsp;30 | We replaced the joystick's jump with a button and started map 2. We added the lava blocks. A teammate and I worked on the wires and hardware. |
| Nov&nbsp;1 | We coded in the 3rd map, finalized the colors, and fixed bugs. A teammate and I worked on the hardware and brainstormed a wooden support. |
| Nov&nbsp;6 | We optimized the code and made a tutorial and the 4th level. We started a wooden board for support, and I worked on the backboard with a teammate. |
| Nov&nbsp;8 | We added the 5th level and finalized the backboard. We finished the code and began soldering. A teammate and I finished the hardware and the backboard. |
| Nov&nbsp;12 | We spray-painted the backboard and began soldering the final board. A teammate and I did the painting. |
| Nov&nbsp;14 | We finished soldering the final board and the controller, and we combined our work. |

## My part

### The levels

I designed half of the levels. Each map is a 16 by 16 grid with one square for each LED, and each one was coded into the game (Figure 1).

<figure>
  <img src="/assets/img/pixel-arcade-jumper-levels.png" alt="Three level maps side by side, each a 16 by 16 grid of squares. The first has blue platforms and the other two have black platforms. Orange squares mark lava, and a gray and white checkerboard marks empty space.">
  <figcaption>Figure 1. Three of our level maps. Orange squares are lava, and a checkerboard marks empty space.</figcaption>
</figure>

### The code

I created the lava blocks (kill bricks), which end the run when the ball touches them. I also helped with the level-transition code, which loads the next level when the ball reaches the end of the current one. My teammates wrote the rest of the game code.

### Wiring, hardware, and soldering

I worked on the wires and hardware with a teammate, and I did half of the soldering. An Arduino-compatible board drives the NeoPixel matrix, and a joystick and a jump button make up the controller (Figure 2).

<figure>
  <img src="/assets/img/pixel-arcade-jumper-electronics.jpg" alt="A clear plastic box holding an Arduino-compatible board, two small breadboards and a large breadboard, joined by colored jumper wires and a blue USB cable. The top rows of a square LED matrix sit in front of the large breadboard.">
  <figcaption>Figure 2. The electronics in a storage box: an Arduino-compatible board, breadboards, jumper wires, and the NeoPixel matrix.</figcaption>
</figure>

### The backboard

A teammate and I built a wooden backboard to support the game. We brainstormed it on November 1, started it on November 6, finalized it on November 8, and spray-painted it on November 12 (Figure 3).

<figure>
  <img src="/assets/img/pixel-arcade-jumper-backboard.jpg" alt="A wooden backboard in an L shape, with a flat base and an upright wall, painted red with orange stripes. It sits on a sheet of white paper on a workbench.">
  <figcaption>Figure 3. The backboard after spray painting.</figcaption>
</figure>

## Tools

- **Arduino-compatible board:** runs the game code. I coded the lava blocks and helped with the level transitions.
- **NeoPixel LED matrix:** the display, 16 LEDs wide and 16 high. It shows the platforms, the ball, and the lava.
- **Joystick and pushbutton:** the controller. The joystick moves the ball, and the button makes it jump.
- **Breadboards and jumper wires:** the wiring I worked on.
- **Soldering:** the final board and the controller. I did half of it.
- **Wood and spray paint:** the backboard that a teammate and I built.
