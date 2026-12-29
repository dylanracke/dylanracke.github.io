---
title: "Arduino Jack-o'-Lantern"
summary: "I built a bucket jack-o'-lantern whose lights and buzzer turn on when someone comes within 90 cm."
date: 2022-10-01
end_date: "2022-10"
status: "Complete"
group: "other"
role: "Designed the circuit and built my own, in a class makerspace project"
tools:
  - "Arduino"
  - "Ultrasonic distance sensor"
  - "LEDs"
  - "Buzzer"
  - "Metal bucket"
---

I made a metal bucket into a jack-o'-lantern for my class's makerspace project. An Arduino reads a distance sensor, and red and yellow lights and a buzzer turn on when someone is within 90 cm. I also set mine up in my front yard for trick-or-treaters.

## How it works

The Arduino sketch controls a red LED, a yellow LED and a buzzer. It gives the yellow LED a random brightness so that the light flickers. When the distance sensor reads less than 90 cm, the LEDs and the buzzer turn on.

## Tools

- **Arduino:** reads the sensor and controls the lights and buzzer. I put it inside the bucket.
- **Ultrasonic distance sensor:** sits on top of the bucket and measures how far away a person is. The code turns the sensor's echo time into a distance.
- **LEDs:** the red and yellow lights that turn on when someone is within 90 cm.
- **Buzzer:** sounds at the same time as the lights.
- **Metal bucket:** a bucket with a face on it, used as the pumpkin.
