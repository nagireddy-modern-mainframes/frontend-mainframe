**FREE
ctl-opt dftactgrp(*no) actgrp(*caller);
// Demo rule: status A means active/approved provider.
dcl-pi *n;
  statusCode char(1) const;
  valid ind;
end-pi;
valid = (statusCode = 'A');
return;
