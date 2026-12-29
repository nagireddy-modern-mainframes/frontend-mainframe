**FREE
ctl-opt dftactgrp(*no) actgrp(*caller) option(*srcstmt:*nodebugio);

// Synthetic healthcare claims demo orchestrator. No production data.
dcl-pi *n;
  memberStatus   char(1) const;
  providerStatus char(1) const;
  claimAmount    packed(9:2) const;
  deductible     packed(9:2) const;
  copayRate      packed(3:2) const;
  approvedAmount packed(9:2);
  claimStatus    char(10);
end-pi;

dcl-s memberEligible ind inz(*off);
dcl-s providerValid  ind inz(*off);
dcl-s claimValid     ind inz(*off);
dcl-s reason         char(50);

dcl-pr ValidateMember extpgm('VALMEM');
  statusCode char(1) const;
  eligible ind;
end-pr;
dcl-pr ValidateProvider extpgm('VALPROV');
  statusCode char(1) const;
  valid ind;
end-pr;
dcl-pr ValidateClaim extpgm('VALCLM');
  amount packed(9:2) const;
  valid ind;
end-pr;
dcl-pr CalculateBenefit extpgm('CALCBEN');
  grossAmount packed(9:2) const;
  deductible packed(9:2) const;
  copayRate packed(3:2) const;
  payable packed(9:2);
end-pr;
dcl-pr AdjudicateClaim extpgm('ADJCLM');
  memberEligible ind const;
  providerValid ind const;
  claimValid ind const;
  payable packed(9:2) const;
  claimStatus char(10);
  reason char(50);
end-pr;

approvedAmount = 0;
claimStatus = 'PENDING';
reason = *blanks;

callp ValidateMember(memberStatus: memberEligible);
callp ValidateProvider(providerStatus: providerValid);
callp ValidateClaim(claimAmount: claimValid);

if memberEligible and providerValid and claimValid;
  callp CalculateBenefit(claimAmount: deductible: copayRate: approvedAmount);
endif;

callp AdjudicateClaim(memberEligible: providerValid: claimValid:
                      approvedAmount: claimStatus: reason);

dsply ('Claim status: ' + %trim(claimStatus));
dsply ('Reason: ' + %trim(reason));
dsply ('Approved amount: ' + %char(approvedAmount));
*inlr = *on;
return;
