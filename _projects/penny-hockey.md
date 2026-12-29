---
title: "Penny Hockey Game"
summary: "A tabletop penny hockey game I designed, built, and programmed in my first year of high school, with a laser-engraved tile and an Arduino scoreboard."
date: 2022-12-01
end_date: "2023-02"
status: "Complete"
role: "Individual class project: sketch, 3D model, tile engraving, woodworking, wiring, and code"
tools:
  - "Hand sketching"
  - "Fusion 360"
  - "Laser engraver"
  - "Miter saw"
  - "Drill press"
  - "Arduino (C++)"
  - "16x2 I2C LCD"
  - "Breadboard and pushbuttons"
---

This was a class project, and at that point it was the biggest one my class had been given. It took many stages of work: a dimensioned sketch, a 3D model, a laser-engraved tile, woodworking, and a scoreboard that I wired and programmed. It was my favorite project up to then.

## What it is

The playing surface is a tile with an emblem engraved into it, set in a wood frame. The puck is a penny. The tile has two larger holes and a set of small holes in and around the emblem where the wooden dowel players stand. A scoreboard at the edge of the frame shows a count for Team 1 and Team 2 on an LCD, and each team has a pushbutton that adds to its count.

## Design

I started with a hand sketch on grid paper (Figure 1). It shows a top view and a side view with dimensions in inches, a call-out for the laser-engraved design, labels for the player positions, and legs on the side view marked as a modification. I then built the 3D model in Autodesk Fusion 360. The parts list is 2 short walls, 2 long walls, 7 players, a base, and a tile. For research I looked at two commercial penny hockey sets, one from Creative Craft House and one from MOEHR BETTER. The first gave me the idea of putting a player in front of each goal as a goalie and of making the pieces symmetrical. The second inspired the hexagonal arrangement of my seven players and the idea of a game logo.

<figure>
  <img src="/assets/img/penny-hockey-sketch.jpg" alt="A hand sketch on grid paper. The top view shows a rectangular frame with a star-shaped emblem in the middle, small circles marking the players, two ovals at the sides, and dimensions in inches. Labels point to the laser-engraved design and the players. The side view below shows the base, the tile and the legs.">
  <figcaption>Figure 1. The original sketch. It marks the laser-engraved design and the players in the top view, and the base, the tile and the legs in the side view.</figcaption>
</figure>

## The tile

The playing surface is a tile. I engraved the emblem into it on a laser engraver (Figure 2), following the call-out in the sketch.

I had used a laser engraver once before, for the face of a wooden Halloween lantern that I made for my house. For that lantern I sketched the face, loaded the design into the engraver, sanded the wood, nailed the six pieces together with a nail gun, and finished it with spray paint.

<figure>
  <img src="/assets/img/penny-hockey-tile-laser.jpg" alt="A tan and gray tile lying on the bed of a laser engraver, with an orange emblem engraved in the middle.">
  <figcaption>Figure 2. The tile on the laser engraver&rsquo;s bed after the emblem was engraved.</figcaption>
</figure>

## Woodworking

The tile sits in a wood frame. I cut the wood on a miter saw, set the tile into the frame, and drilled the holes in the playing surface on a drill press. The finished frame has a reddish-brown finish (Figure 3). Underneath there is a flat base board, and small wood blocks on the corners act as legs, the change marked in the sketch. The dowel players are wood too, and the scoreboard's LCD is mounted in a wood panel at the edge of the frame (Figure 4).

<figure>
  <img src="/assets/img/penny-hockey-frame.jpg" alt="The finished tile in a reddish-brown wood frame, lying on a patterned carpet. The engraved emblem is in the middle with small holes around it, and there is a larger hole near each end.">
  <figcaption>Figure 3. The finished tile in its frame, with the two larger holes and the small holes for the players.</figcaption>
</figure>

## Electronics and code

I wired the scoreboard and wrote its Arduino sketch. Each team has a pushbutton, on pins 2 and 3, and pressing it adds to that team's count. The sketch keeps a current state and a last state for each button to detect presses. The 16x2 I2C LCD shows "Team1" and "Team2" on the top row with each team's count under its name. In Figure 4 both counts are at 0, and the breadboard with the two pushbuttons and jumper wires sits in front of the display.

<figure>
  <img src="/assets/img/penny-hockey-scoreboard.jpg" alt="A 16 by 2 character LCD mounted in a light wood panel, showing Team1 with a 0 and Team2 with a 0. In front of it is a breadboard with two pushbuttons and colored jumper wires, and a wooden dowel stands on the tile.">
  <figcaption>Figure 4. The scoreboard: an LCD in a wood panel showing 0 for both teams, with a breadboard holding the two team pushbuttons and jumper wires in front.</figcaption>
</figure>

## Result

The finished game was playable. I made a short video of the project, which ends with photos of people playing it, and the figures on this page are frames from that video.

## Tools

- **Hand sketching:** the top and side views in Figure 1, with dimensions in inches.
- **Fusion 360:** the 3D model of the walls, players, base and tile.
- **Laser engraver:** engraved the emblem into the tile.
- **Miter saw:** cut the wood for the frame.
- **Drill press:** drilled the holes in the playing surface, including the two larger holes and the small holes for the players.
- **Arduino (C++):** I wrote the scoreboard sketch. It reads the two button pins (2 and 3) and writes to the LCD.
- **16x2 I2C LCD:** shows Team1 and Team2 with a count under each. The code sets it up through the LiquidCrystal_I2C library at address 0x27.
- **Breadboard and pushbuttons:** I wired the circuit on the breadboard. It holds the two team pushbuttons seen in Figure 4. The final board also has a 9 V battery wired in.
