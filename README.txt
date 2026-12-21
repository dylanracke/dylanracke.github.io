PROSTHETIC HAND NOISE CONTROL (MATLAB)

What it does
  Simulates a noisy muscle (EMG) signal, cleans it up, and decides when a prosthetic hand
  should open or close. It then scores those commands against the squeezes it put in, runs a
  stress test at seven noise levels, and draws a five-panel figure of every stage.

How to run it
  1. Put all seven .m files in one folder.
  2. Open that folder in MATLAB.
  3. Type  emgProject  in the Command Window and press Enter.
  4. Answer the three questions:
       Noise level (0.05 to 3)
       Number of squeezes (1 to 8, whole number)
       Threshold level (0.2 to 0.8)
     A first run that works well: 0.5, then 5, then 0.5.
  No toolboxes are needed. It uses fft, ifft, and movmean from core MATLAB (R2016b or newer).

The files
  emgProject.m         Main script. Asks for the inputs, runs every step, prints the results,
                       runs the stress test, and draws the figure.
  getValidNumber.m     Asks for one number and repeats until it passes the error checks.
  generateEmgSignal.m  Builds the simulated signal: known squeeze times, sensor noise, 60 Hz
                       hum, and slow drift.
  fftFilter.m          Keeps the frequencies between two cutoffs, and can remove one more,
                       using fft and ifft.
  extractEnvelope.m    Filters to 20 to 450 Hz with the 60 Hz hum removed, takes the absolute
                       value, and smooths it with a 0.2 second moving average.
  classifyCommands.m   Turns the envelope into open and close commands with two thresholds.
                       The hand closes at the higher one and opens at the lower one, so the
                       command does not flicker.
  scoreCommands.m      Compares the commands with the true squeezes. Returns accuracy,
                       squeezes detected, and the number of close events.

Fixed settings
  2,000 samples per second, 10 second recordings, and a fixed random seed (13), so the same
  inputs give the same result every time.

Notes
  - The signal is simulated, not recorded from a person. The results show how the method
    behaves on made-up data. They do not show it would work on a real arm.
  - This was a course project (first-year engineering MATLAB course). Claude, an AI
    assistant, wrote most of the code and its comments. I ran and tested it in MATLAB.
  - Function and file names were shortened for this copy. The logic is unchanged.
  - Project page: https://dylanracke.github.io/projects/prosthetic-hand-noise-control/
