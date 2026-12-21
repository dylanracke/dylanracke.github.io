%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
% fftFilter.m
% Prosthetic Hand Noise Control (MATLAB)
%
% Description:
%     removes unwanted frequencies from a signal using the fft.
%
% About this copy:
%     Course project, shared here as part of my portfolio. Claude, an AI assistant,
%     wrote most of this code and its comments. I ran and tested it in MATLAB.
%     Function and file names were shortened for this copy; the logic is unchanged.
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
function filteredsignal=fftFilter(inputsignal, samplingrate, lowcutoff, highcutoff, notchfrequency)
% keeps only the wanted frequencies of a signal
% inputs: signal, sampling rate (Hz), low and high cutoff frequencies (Hz), frequency to remove (Hz, 0 means none)
% output: the signal with only the wanted frequencies left
% new concept: fft and ifft (filtering in the frequency domain)
numsamples =length(inputsignal);

% fft changes the signal from time into frequencies
spectrum= fft(inputsignal);

% frequency of each fft value (the second half is a mirror of the first half)
frequencies=(0:numsamples-1)* samplingrate/ numsamples;
frequencies= min(frequencies,samplingrate- frequencies);

% mark the frequencies between the two cutoffs as the ones to keep
keepfrequency=(frequencies >=lowcutoff) & (frequencies<= highcutoff);

% if there is a notch frequency, also remove everything within 1 Hz of it
if notchfrequency >0
    keepfrequency=keepfrequency & (abs(frequencies -notchfrequency) >1);
end

% set the unwanted frequencies to zero, then ifft changes the signal back into time
spectrum(~keepfrequency)= 0;
filteredsignal= real(ifft(spectrum));
end
