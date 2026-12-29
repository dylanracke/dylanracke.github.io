---
title: "VEX Robotics Notebook"
summary: "I made the 253-page engineering notebook for VEX V5 team 38535B (Burger Bot): design, code, testing and tournaments."
date: 2025-08-01
end_date: "2026-05"
status: "Complete"
role: "Head of documentation and notebook manager, and design team lead. Co-led the team and led the Fusion 360 robot design; helped with the intake and PID tuning."
tools: ["Google Slides", "Canva", "Trianglify", "C++ (PROS)", "Fusion 360", "VEX V5"]
---

For the 2025-26 VEX V5 Robotics Competition season (the game was Push Back), I made the digital engineering notebook for my team, 38535B (Burger Bot). It runs 253 pages and records the whole design process: strategy, mechanics, programming, testing, meetings and tournaments. I was head of documentation and notebook manager, and the design team lead, and I co-led the team. I led the robot's Fusion 360 design, helped brainstorm and assemble its intake mechanisms, and helped tune the closed-loop PID control in the autonomous-period code.

<figure>
  <img src="/assets/img/vex-robotics-2025-26/robot-cad.jpg" alt="Side-view CAD render of the robot design, with six drive wheels at the bottom, an intake at the front and a tall frame holding the scoring mechanism.">
  <figcaption>Figure 1. CAD render of "Final Robot V1", from the mechanics section of the notebook.</figcaption>
</figure>

## The robot design

As design team lead, I led the Fusion 360 design of the robot in Figure 1. The notebook records its main parts: a six-motor drivetrain, flex-wheel intake rollers, a segmented conveyor and pneumatic mechanisms.

## What the notebook covers

| Section | Pages | What it holds |
| --- | --- | --- |
| Team | 42 | Roles, season goals, a month-by-month calendar |
| Strategy | 16 | Game rules, robot roles and plays, three autonomous route plans |
| Mechanics | 67 | Concept comparisons, decision tables, build logs and fixes for the drivetrain, intake and scoring, and parking |
| Programming and wiring | 16 | Code walkthroughs, sensor placement, port and controller maps |
| Testing | 12 | Mechanical tests, PID tuning sessions, failure analysis |
| Virtual skills | 16 | Plans and block code for the simulated skills run |
| Management | 41 | 15 meeting logs, safety rules, workshop organization, tools, media |
| Tournaments | 16 | Match results, performance notes, alliance selection |
| Resources | 21 | Glossary, a log of game-manual updates, citations |

The first six pages are the cover, a state-championship highlight, the contents and a tab guide.

## How a design cycle is recorded

The notebook follows a six-step engineering design process: identify the problem, brainstorm, select the best solution, build and program it, test it, and repeat. Pages are tagged DESIGN, TEST, PROGRAM, GAME or TOURNAMENT, so a reader can follow one idea from problem to fix.

When the team used an idea from another team, the notebook credits the source, then records what we changed and what happened. To show that our robot was our own work, I also kept detailed meeting notes and adjustment slides.

## What the notebook records

These are the team's decisions and results, as written in the notebook.

### Drivetrain and gearing

- The team compared wheel types (omni, traction, mecanum) and frame layouts (standard, H-drive, X-drive) in pros-and-cons tables and a ratings table. It chose six motors driving four omni wheels and two traction wheels. The reason: a standard four-motor drive lacked the torque to win pushing matches for zone control. The notebook credits another team's drivetrain as the inspiration.
- The gear math is written out. The first tests used a 36-tooth gear driving a 72-tooth gear from a 600 RPM motor, which gives 300 RPM at the wheels (600 x 36 / 72). It pushed hard, but match scrimmages showed it was too slow. Changing the driven gear to 48 teeth gave 450 RPM (600 x 36 / 48), 50% faster. The notebook credits that 4:3 ratio with a 33% increase in torque.
- In February 2026 a second drivetrain version swapped idler gears for screw joints and squared the frame before assembly. The notebook records less friction and less weight.

### Intake and scoring

- The first intake used rubber-band rollers because they were easy to adjust. The team then rated eight scoring concepts on intake capacity, precision and speed in a test table. The segmented conveyor held the most blocks (7) with very high precision, and the final robot scores with a conveyor.
- "Finding Errors" pages log problems as they appeared: cracking Delrin, rollers pressed so tightly that motors stalled and tripped their thermal limits, and a chain skipping because the standoffs flexed. A "Reducing Errors" page pairs each problem with a fix, such as raising the bottom aligner, adding spacers to lower the top aligner, replacing standoff braces on the mid-score piston with a shaft collar, and bracing the intake with triangles.

### Autonomous routes and sensors

<figure>
  <img src="/assets/img/vex-robotics-2025-26/autonomous-route.jpg" alt="Black arrows drawn on a field diagram show the robot's path from its starting squares to groups of blocks and to the loaders.">
  <figcaption>Figure 2. The "8 Left / Right" autonomous plan from the strategy section, drawn on a printout of the game manual&rsquo;s field diagram. The squares are robots.</figcaption>
</figure>

- The notebook holds three autonomous plans. They aim to gain control of the high goal (6 to 9 blocks). After a game-manual update about blocks crossing the autonomous line, the team took a different approach.
- In the route in Figure 2, the preload starts inside the intake. The robot collects three blocks and a single block near the autonomous line, goes to the match loader to refill with its own color, then deploys its wing to push blocks into the control zone.
- The robot finds its position with three kinds of sensor. An inertial sensor at the robot's center gives heading. A rotation sensor on an odometry pod tracks movement. Four distance sensors, one facing each direction, see the field walls and reset the position (the notebook calls this Distance Sensor Reset).

<figure>
  <img src="/assets/img/vex-robotics-2025-26/odometry-pod.jpg" alt="Underside of the robot showing the odometry pod, a metal bracket holding two pairs of small gray omni wheels, between black V5 parts and wiring.">
  <figcaption>Figure 3. The odometry pod from below, from the mechanics section.</figcaption>
</figure>

- The team built a custom lateral odometry pod to fix position drift in autonomous. Standard tracking wheels measure forward and backward motion. This pod's rotation sensor is mounted perpendicular to the drivetrain, so the robot can also track sideways motion and arc turns. A gravity-driven, vertically adjusting mount made of Delrin and 2 inch omni wheels keeps the wheels on the tiles, even when the robot crosses the parking zone.
- Autonomous runs were still inaccurate and inconsistent, so the team lowered the pod so its wheels sit flat on the mats and added larger spacers to strengthen its mount.

### Programming and PID tuning

- The code is C++ on PROS, written in VS Code, with LemLib handling odometry and PID motion control. The drivetrain, intake and conveyor each have their own control functions, so the team can tune one part without rewriting large sections of code. Driver control uses non-linear joystick scaling and button macros, and a selector on the Brain picks the autonomous routine before each match.
- Four logged sessions on 13 to 16 October 2025 set up the project and LemLib, tuned the angular (turning) PID, then tuned the lateral (driving) PID until it stopped oscillating. The team checked the result by driving forward 20 inches and turning 90 degrees.
- At the state championship the robot kept crashing into the goals during autonomous. The code fix was to change straight-line moves (moveToPoint) into arcing moves (moveToPose).

### Testing and failure analysis

<figure>
  <img src="/assets/img/vex-robotics-2025-26/intake-ramp.jpg" alt="Two photos of the robot at a goal. On the left the intake ramp works and blocks are loading. On the right the ramp has tilted and the blocks are stacked unevenly in the goal tube.">
  <figcaption>Figure 4. The intake ramp, working (left) and malfunctioning (right), from the testing section.</figcaption>
</figure>

- At the third tournament the autonomous routine scored valuable points in only about half of the matches. The notebook traces the cause to the mechanics, not the code: half the time the intake ramp tilted out of control and blocked pickup. The fix was a second point of contact on the intake, to better support the ramp's center of mass.
- Two other autonomous failures are logged with their causes: a bent odometry pod in a semifinal at the second tournament, and an odometry pod that was not reset after the robot was picked up at the state championship.

### Tournaments

| Event | Match record | Result |
| --- | --- | --- |
| Tournament 1 | 10-1-0 | Champions, with an alliance partner |
| Tournament 2 | 7-3-0 | Finalists |
| Tournament 3 | 10-1-0 | Champions, with an alliance partner |
| State championship | 6-5-0 | Lost in the round of 16 |

The records come from the notebook's tournament pages and include elimination matches. The same section has alliance-selection pages on partner compatibility, role assignment and an in-match communication plan.

## Tools

**Used to make the notebook**

- **Google Slides:** the notebook is a digital document built from the REC Foundation's title slide, table of contents and calendar templates.
- **Canva:** layouts, technical icons and decorative formatting.
- **Trianglify:** a low-poly pattern generator that uses Delaunay triangulation. I used it to make the triangle-pattern gradient for the notebook's theme.

**On the robot, as documented in the notebook**

- **C++ with PROS, in VS Code:** the robot's autonomous and driver-control code. I helped tune the closed-loop PID control in the autonomous-period code.
- **Fusion 360:** the robot's CAD, which I led as design team lead.
- **VEX V5:** the competition platform the robot is built on.
- **LemLib:** an open-source library for odometry and PID motion control.
- **V5 sensors:** an inertial sensor, a rotation sensor on the odometry pod, and four distance sensors.
- **Pneumatics:** pistons for the mid-score mechanism, the match loader and the descore wing.

## My part

- I co-led the team, which won two Tournament Champion awards and qualified for the state championship.
- I made the notebook: its theme and layout, the research and design sketches, the meeting notes, and the testing and tournament logs.
- The first theme had a dark navy center that would have used too much printer ink, so I switched to a whiter page with a faint logo in the center. Before the first tournament I added page numbers and reformatted pages.
- In March 2026 the team finalized the notebook for the state championship and printed it for the state interview.
- As design team lead, I led the robot's Fusion 360 design.
- On the robot, I helped brainstorm and assemble the intake mechanisms for most of the robot's revisions, and I helped tune the closed-loop PID control in the autonomous-period code.
- I also helped other teams in our program with code and mechanics.

## What the notebook does not show

- It records the team's decisions. It does not say who wrote each part of the code or built each mechanism, so this page does not claim those parts for me beyond what is listed under My part.
- It logs tuning sessions and failures as they happened. It does not hold success-rate statistics for the autonomous routines, so this page reports none. The notebook itself says not every test was written down individually.
- **Roles.** The notebook's roles page lists only my documentation title. My other roles, design team lead and co-lead of the team, are not recorded there.
- **Awards.** The notebook was judged in the state interview. It did not win an award.

## What I learned

How Delaunay triangulation works, and how to document progress clearly. Next time I would manage my time better and add entries as I go.
