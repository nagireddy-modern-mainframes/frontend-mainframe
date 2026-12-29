**FREE
ctl-opt dftactgrp(*no) actgrp(*caller);
// Illustrative amount limits only; replace with approved plan rules.
dcl-pi *n;
  amount packed(9:2) const;
  valid ind;
end-pi;
valid = (amount > 0 and amount <= 50000);
return;
