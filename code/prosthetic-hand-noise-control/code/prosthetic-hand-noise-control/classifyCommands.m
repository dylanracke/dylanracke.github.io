%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
% classifyCommands.m
% Prosthetic Hand Noise Control (MATLAB)
%
% Description:
%     turns the muscle envelope into open and close commands using two thresholds.
%
% About this copy:
%     Course project, shared here as part of my portfolio. Claude, an AI assistant,
%     wrote most of this code and its comments. I ran and tested it in MATLAB.
%     Function and file names were shortened for this copy; the logic is unchanged.
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
function [handcommands, closethreshold, openthreshold, contrastratio]=classifyCommands(muscleenvelope, samplingrate, thresholdlevel)
% turns the envelope into open and close commands
% inputs: envelope, sampling rate (Hz), threshold level (how far from rest to peak the close threshold sits)
% outputs: commands (1 = close, 0 = open), the two thresholds, peak level divided by rest level

% the first 0.8 seconds are rest, so their average is the resting level
calibrationsamples =round(0.8*samplingrate);
restlevel= mean(muscleenvelope(1:calibrationsamples));

% peak level comes from the sorted envelope (95% point) so one noise spike cannot set it
sortedenvelope=sort(muscleenvelope);
peaklevel= sortedenvelope(round(0.95*length(sortedenvelope)));
contrastratio= peaklevel/ restlevel;

% two thresholds: close at the higher one, open at the lower one, so the command does not flicker
levelrange=peaklevel- restlevel;
closethreshold=restlevel+thresholdlevel* levelrange;
openthreshold=restlevel+ 0.7*thresholdlevel*levelrange;

% nested structure: the loop checks every sample, and the ifs check the hand state and the threshold
handcommands=zeros(1, length(muscleenvelope));
handclosed= false;
for sampleindex= 1:length(muscleenvelope)
    if handclosed ==false
        % hand is open, so close it when the envelope goes above the close threshold
        if muscleenvelope(sampleindex) >closethreshold
            handclosed= true;
        end
    else
        % hand is closed, so open it when the envelope drops below the open threshold
        if muscleenvelope(sampleindex)< openthreshold
            handclosed= false;
        end
    end
    handcommands(sampleindex)=handclosed;
end
end