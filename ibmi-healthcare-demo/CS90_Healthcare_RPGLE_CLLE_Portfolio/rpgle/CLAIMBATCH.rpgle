**FREE
ctl-opt dftactgrp(*no) actgrp(*caller);
// Batch entry point with sample values. Replace with approved input source.
dcl-s memberStatus char(1) inz('A');
dcl-s providerStatus char(1) inz('A');
dcl-s claimAmount packed(9:2) inz(1250.00);
dcl-s deductible packed(9:2) inz(100.00);
dcl-s copayRate packed(3:2) inz(.20);
dcl-s approvedAmount packed(9:2) inz(0);
dcl-s claimStatus char(10) inz(*blanks);

dcl-pr ClaimMain extpgm('CLAIMMAIN');
  memberStatus char(1) const;
  providerStatus char(1) const;
  claimAmount packed(9:2) const;
  deductible packed(9:2) const;
  copayRate packed(3:2) const;
  approvedAmount packed(9:2);
  claimStatus char(10);
end-pr;

callp ClaimMain(memberStatus: providerStatus: claimAmount: deductible:
                copayRate: approvedAmount: claimStatus);
dsply ('Batch completed: ' + %trim(claimStatus));
*inlr = *on;
return;
