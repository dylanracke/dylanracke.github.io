%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
% scoreCommands.m
% Prosthetic Hand Noise Control (MATLAB)
%
% Description:
%     compares the hand commands with the true squeeze times and scores them.
%
% About this copy:
%     Course project, shared here as part of my portfolio. Claude, an AI assistant,
%     wrote most of this code and its comments. I ran and tested it in MATLAB.
%     Function and file names were shortened for this copy; the logic is unchanged.
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
function [accuracypercent, squeezesdetected, closeevents]=scoreCommands(handcommands, trueactivity)
% scores the hand commands against the true squeezes
% inputs: hand commands and true squeezes (both 1 = closed or squeezing, 0 = open or resting)
% outputs: percent of samples that match, squeezes detected, number of times the hand started to close

% accuracy is the percent of samples where the command matches the true squeeze
accuracypercent= 100 *mean(handcommands== trueactivity);

% a close event is each time the command goes from 0 to 1
closeevents= sum(diff([0 handcommands])== 1);

% find the first and last sample of each true squeeze
truestarts=find(diff([0 trueactivity]) ==1);
trueends=find(diff([trueactivity 0])== -1);

% a squeeze counts as detected if the hand was closed for more than half of it
squeezesdetected=0;
for squeezeindex =1:length(truestarts)
    squeezerange=truestarts(squeezeindex):trueends(squeezeindex);
    if mean(handcommands(squeezerange))> 0.5
        squeezesdetected= squeezesdetected +1;
    end
end
end
