%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
% extractEnvelope.m
% Prosthetic Hand Noise Control (MATLAB)
%
% Description:
%     filters the raw EMG signal and turns it into a smooth envelope.
%
% About this copy:
%     Course project, shared here as part of my portfolio. Claude, an AI assistant,
%     wrote most of this code and its comments. I ran and tested it in MATLAB.
%     Function and file names were shortened for this copy; the logic is unchanged.
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
function [filteredsignal, rectifiedsignal, muscleenvelope]=extractEnvelope(rawsignal, samplingrate, lowcutoff, highcutoff)
% filters the raw signal and finds its envelope
% inputs: raw EMG signal, sampling rate (Hz), low and high cutoff frequencies (Hz)
% outputs: filtered signal, rectified signal, envelope
% new concept: fft filtering (in fftFilter) and movmean

% keep the frequencies between the cutoffs and remove the 60 Hz hum from wall power
humfrequency= 60;
filteredsignal= fftFilter(rawsignal,samplingrate,lowcutoff ,highcutoff, humfrequency);

% rectify (absolute value) so only the size of the signal matters
rectifiedsignal= abs(filteredsignal);

% moving average over 0.2 seconds smooths the rectified signal into the envelope
windowsamples=round(0.2* samplingrate);
muscleenvelope =movmean(rectifiedsignal,windowsamples);
end
