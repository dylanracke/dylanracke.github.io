---
title: "Arduino Design Challenge"
summary: "A Tinkercad design that warns a driver about an object ahead at night, using a photoresistor, an ultrasonic sensor, a buzzer, and two LEDs."
date: 2024-10-01
end_date: "2024-10"
status: "Design"
group: "other"
role: "Individual design challenge: problem, concepts, circuit, and evaluation"
tools:
  - "Tinkercad Circuits"
  - "Arduino"
  - "Photoresistor"
  - "Ultrasonic distance sensor"
  - "Piezo buzzer"
  - "LEDs"
links:
  - label: "Circuit in Tinkercad"
    url: "https://www.tinkercad.com/things/2pe8lYAUVkc-arduino-design-challenge"
  - label: "Original write-up"
    url: "https://dylanracke.wordpress.com/arduino-design-challenge-poe/"
---

Many car accidents at night happen because the driver cannot see a person or object. The challenge was to find an effective, low-cost solution. My design is a circuit that I built and simulated in Tinkercad Circuits.

**Inputs:** a photoresistor and an ultrasonic distance sensor.

**Outputs:** a piezo buzzer and two LEDs.

The circuit is meant to alert the driver when an object or person is in front of the sensor at night. It only works at night, and it senses only the front of the car. As a later improvement I suggested a 360-degree sensor, or sensors around the whole car.

## Tools

- **Tinkercad Circuits:** used to build and simulate the prototype. The circuit is linked above.
- **Arduino:** the controller the circuit is built around.
- **Photoresistor:** one of the two inputs. It senses the light level.
- **Ultrasonic distance sensor:** the other input. It measures how far an object is from the car.
- **Piezo buzzer and two LEDs:** the outputs that alert the driver.

The notes and screenshots are on the [original write-up](https://dylanracke.wordpress.com/arduino-design-challenge-poe/).
