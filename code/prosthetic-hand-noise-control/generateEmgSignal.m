%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
% generateEmgSignal.m
% Prosthetic Hand Noise Control (MATLAB)
%
% Description:
%     makes a simulated EMG signal with known squeeze times, noise, hum, and drift.
%
% About this copy:
%     Course project, shared here as part of my portfolio. Claude, an AI assistant,
%     wrote most of this code and its comments. I ran and tested it in MATLAB.
%     Function and file names were shortened for this copy; the logic is unchanged.
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%

function [timeaxis, rawsignal,trueactivity]=generateEmgSignal(samplingrate, recordingtime, numsqueezes, noiselevel)
% makes a fake emg signal and the true squeeze times
% inputs: sampling rate (Hz), recording time (s), number of squeezes, size of the sensor noise
% outputs: time values, fake emg signal, true squeezes (1 = squeezing, 0 = resting)
numsamples=samplingrate*recordingtime;
timeaxis= (0:numsamples-1)/samplingrate;
activitylevel=zeros(1, numsamples);

% first second is rest so the program can measure the resting level
resttime= 1;
segmentlength=(recordingtime - resttime)/numsqueezes;
squeezelength=min(1.2, 0.5*segmentlength);

% for loop puts one squeeze in each segment with a random start and strength
for squeezeindex=1:numsqueezes
    segmentstart=resttime+ (squeezeindex - 1)*segmentlength;
    starttime=segmentstart +0.15*segmentlength*rand();
    startindex=round(starttime*samplingrate) + 1;


    endindex=startindex +round(squeezelength*samplingrate) - 1;
    endindex=min(endindex,numsamples);
    squeezestrength=0.85+ 0.3*rand();
    activitylevel(startindex:endindex)=squeezestrength;
end
trueactivity=double(activitylevel > 0);

% muscle signal is random noise kept between 20 and 450 Hz (fftFilter uses the fft)
musclesignal= fftFilter(randn(1,numsamples), samplingrate, 20, 450, 0);
musclesignal=musclesignal/std(musclesignal);

% round off the start and end of each squeeze with a moving average
softenedactivity=movmean(activitylevel, round(0.06*samplingrate));

% sensor noise, 60 Hz hum from wall power, and slow baseline drift
sensornoise =noiselevel*randn(1,numsamples);
powerlinehum= 0.3*sin(2*pi*60 *timeaxis);
baselinedrift=0.5*sin(2*pi*0.3*timeaxis);

% muscle signal only shows up during squeezes, the other parts are always there
rawsignal=softenedactivity.*musclesignal+ sensornoise+powerlinehum +baselinedrift;
end