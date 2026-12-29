**FREE
ctl-opt dftactgrp(*no) actgrp(*caller);
// Demo formula: plan payment = max(gross - deductible, 0) * (1 - copay).
dcl-pi *n;
  grossAmount packed(9:2) const;
  deductible packed(9:2) const;
  copayRate packed(3:2) const;
  payable packed(9:2);
end-pi;
dcl-s eligibleAmount packed(9:2);
eligibleAmount = grossAmount - deductible;
if eligibleAmount < 0;
  eligibleAmount = 0;
endif;
if copayRate < 0 or copayRate > 1;
  payable = 0;
else;
  payable = eligibleAmount * (1 - copayRate);
endif;
return;
