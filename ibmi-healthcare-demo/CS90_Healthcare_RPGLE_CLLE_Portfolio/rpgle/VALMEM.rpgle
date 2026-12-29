**FREE
ctl-opt dftactgrp(*no) actgrp(*caller);
// Demo rule: status A means active member.
dcl-pi *n;
  statusCode char(1) const;
  eligible ind;
end-pi;
eligible = (statusCode = 'A');
return;
