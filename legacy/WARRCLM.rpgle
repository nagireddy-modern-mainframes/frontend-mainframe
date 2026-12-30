**FREE
// Synthetic sample: warranty claim approval. Not client code.
ctl-opt dftactgrp(*no);
dcl-f VEHMAST keyed usage(*input);
dcl-f CLAIMS usage(*output);
dcl-pi *n;
  pVin char(17);
  pMonths packed(3:0);
  pKm packed(7:0);
  pCost packed(9:2);
  pStatus char(1);
end-pi;

chain pVin VEHMAST;
if not %found(VEHMAST);
  pStatus = 'R';
elseif pMonths > 36 or pKm > 100000;
  pStatus = 'R';
elseif pCost > 5000;
  pStatus = 'M';
else;
  pStatus = 'A';
endif;
CLMVIN = pVin;
CLMCOST = pCost;
CLMSTS = pStatus;
write CLMREC;
*inlr = *on;
