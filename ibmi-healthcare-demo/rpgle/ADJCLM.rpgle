**FREE
ctl-opt dftactgrp(*no) actgrp(*caller);
// Simplified claim decision; no database persistence in this demo.
dcl-pi *n;
  memberEligible ind const;
  providerValid ind const;
  claimValid ind const;
  payable packed(9:2) const;
  claimStatus char(10);
  reason char(50);
end-pi;
claimStatus = 'REJECTED';
reason = *blanks;
if not memberEligible;
  reason = 'Member is not active';
elseif not providerValid;
  reason = 'Provider is not active';
elseif not claimValid;
  reason = 'Claim amount outside allowed range';
elseif payable <= 0;
  reason = 'No payable benefit amount';
else;
  claimStatus = 'APPROVED';
  reason = 'Claim passed demo validation';
endif;
return;
