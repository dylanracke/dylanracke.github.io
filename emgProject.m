%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
% emgProject.m
% Prosthetic Hand Noise Control (MATLAB)
%
% Description:
%     main program. simulates a noisy muscle (EMG) signal, cleans it up, and
%     decides whether a prosthetic hand should open or close.
%
% About this copy:
%     Course project, shared here as part of my portfolio. Claude, an AI assistant,
%     wrote most of this code and its comments. I ran and tested it in MATLAB.
%     Function and file names were shortened for this copy; the logic is unchanged.
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%

clear; clc; close all;

% recording and filter settings
samplingrate=2000;
recordingtime=10;
lowcutoff=20;
highcutoff=450;

% fixed random seed so every run gives the same signal
randomseed=13;
rng(randomseed);

% ask for three inputs (each one is error checked in getValidNumber)
disp('EMG hand simulator');
noiselevel=getValidNumber('Noise level (0.05 to 3): ',0.05, 3, false);


numsqueezes=getValidNumber('Number of squeezes (1 to 8): ', 1,8, true);
thresholdlevel=getValidNumber('Threshold level (0.2 to 0.8): ',0.2, 0.8,false);

% make the fake emg signal
[timeaxis, rawsignal, trueactivity]=generateEmgSignal(samplingrate,recordingtime, numsqueezes, noiselevel);

% filter the signal and find the envelope
[filteredsignal,rectifiedsignal,muscleenvelope]=extractEnvelope(rawsignal, samplingrate, lowcutoff, highcutoff);

% decide open or close
[handcommands, closethreshold,openthreshold,contrastratio]=classifyCommands(muscleenvelope, samplingrate, thresholdlevel);

% error check on the data: warn if squeezes barely stand out from rest
if contrastratio < 1.5
    fprintf('Warning: squeezes are only %.2f times stronger than rest\n', contrastratio);
end

% score the commands against the true squeezes
[accuracypercent, squeezesdetected,closeevents]=scoreCommands(handcommands, trueactivity);
extraevents=max(0,closeevents- squeezesdetected);

% pick a result message from the accuracy
if accuracypercent >=95
    resulttext='Excellent';
elseif accuracypercent>= 85
    resulttext='Usable';
else
    resulttext='Poor';
end

% print the results
fprintf('\nAccuracy: %.1f%%\n', accuracypercent);
fprintf('Squeezes detected: %d of %d\n', squeezesdetected,numsqueezes);
fprintf('Extra close events: %d\n', extraevents);
fprintf('Close threshold: %.3f, open threshold: %.3f\n',closethreshold, openthreshold);
fprintf('Result: %s\n', resulttext);

% stress test: run all the steps again at different noise levels
testnoiselevels=[0.1 0.5 1 1.5 2 2.5 3];
trialspernoise=5;
averageaccuracy=zeros(1, length(testnoiselevels));
disp('Running stress test...');

% nested for loops: outer loop picks the noise level, inner loop repeats the trial
for noiseindex=1:length(testnoiselevels)
    accuracytotal=0;
    for trialindex=1:trialspernoise
        [~, trialrawsignal,trialtrueactivity]= generateEmgSignal(samplingrate, recordingtime, numsqueezes, testnoiselevels(noiseindex));
        [~, ~, trialenvelope]=extractEnvelope(trialrawsignal, samplingrate, lowcutoff, highcutoff);
        trialcommands=classifyCommands(trialenvelope, samplingrate, thresholdlevel);
        accuracytotal=accuracytotal + scoreCommands(trialcommands, trialtrueactivity);
    end
    averageaccuracy(noiseindex)=accuracytotal/trialspernoise;
end

% print the average accuracy at each noise level
fprintf('\nStress test\n');
for noiseindex=1:length(testnoiselevels)
    fprintf('Noise %.2f: accuracy %.1f%%\n', testnoiselevels(noiseindex), averageaccuracy(noiseindex));
end

% plots of every step
figure('Position', [100 100 1100 800]);

% plot 1: raw signal and the true squeezes
subplot(3, 2, 1);
plot(timeaxis, rawsignal,'Color',[0.6 0.6 0.6]);
hold on;
plot(timeaxis,trueactivity*max(abs(rawsignal)), 'r', 'LineWidth', 1.5);
hold off;
title('Raw EMG and True Squeezes');
xlabel('time (s)');
ylabel('amplitude');

% plot 2: signal after filtering
subplot(3, 2, 2);
plot(timeaxis, filteredsignal,'Color', [0.2 0.4 0.8]);
title('Filtered EMG');
xlabel('time (s)');
ylabel('amplitude');

% plot 3: rectified signal, envelope, and the two thresholds
subplot(3, 2, 3);
plot(timeaxis, rectifiedsignal, 'Color', [0.8 0.8 0.8]);
hold on;
plot(timeaxis, muscleenvelope,'b', 'LineWidth', 1.5);


plot([timeaxis(1) timeaxis(end)],[closethreshold closethreshold], 'r--', 'LineWidth', 1.2);
plot([timeaxis(1) timeaxis(end)], [openthreshold openthreshold], 'g--', 'LineWidth', 1.2);
hold off;
ylim([0 2.2*max(muscleenvelope)]);
title('Envelope and Thresholds');
xlabel('time (s)');
ylabel('amplitude');

% plot 4: hand commands next to the true squeezes
subplot(3, 2, 4);
plot(timeaxis,trueactivity,'r--','LineWidth', 1.5);
hold on;
plot(timeaxis,handcommands, 'b', 'LineWidth',1);
hold off;
ylim([-0.2 1.7]);
yticks([0 1]);
yticklabels({'OPEN','CLOSE'});
title(sprintf('Hand Command (%.1f%% accurate)',accuracypercent));
xlabel('time (s)');
legend('true squeeze','program command');

% plot 5: accuracy at each noise level from the stress test
subplot(3, 2, [5 6]);
plot(testnoiselevels,averageaccuracy, '-o', 'LineWidth', 1.5);
ylim([40 100]);

grid on;
title('Accuracy vs Noise');
xlabel('noise level');
ylabel('accuracy (%)');