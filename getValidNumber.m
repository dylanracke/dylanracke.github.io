%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
% getValidNumber.m
% Prosthetic Hand Noise Control (MATLAB)
%
% Description:
%     asks the user for one number and repeats until it passes the error checks.
%
% About this copy:
%     Course project, shared here as part of my portfolio. Claude, an AI assistant,
%     wrote most of this code and its comments. I ran and tested it in MATLAB.
%     Function and file names were shortened for this copy; the logic is unchanged.
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%

function value=getValidNumber(promptmessage, minvalue, maxvalue, wholeonly)
% asks for a number until it passes every error check
% inputs: question to ask, smallest and largest allowed values, true if only whole numbers are allowed
% output: the number that passed all the checks
value=NaN;
inputisvalid=false;

% while loop keeps asking until the input is valid
while inputisvalid== false
    typedtext=input(promptmessage,'s');
    value=str2double(typedtext);
    if isnan(value) ||~isreal(value)
        % error check 1: what was typed is not a number
        fprintf('Error: "%s" is not a number. Try again.\n',typedtext);
    elseif value <minvalue|| value> maxvalue
        % error check 2: number is outside the allowed range
        fprintf('Error: enter a value from %g to %g. Try again.\n',minvalue, maxvalue);
    elseif wholeonly&& value ~=round(value)
        % error check 3: a whole number is needed but a decimal was typed
        fprintf('Error: enter a whole number. Try again.\n');
    else
        inputisvalid= true;
    end
end
end