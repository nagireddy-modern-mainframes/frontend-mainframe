# CS90 Healthcare Claims – IBM i RPGLE / CLLE Portfolio Demo

A synthetic, non-proprietary IBM i / AS400 healthcare claims example for an interview/GitHub portfolio. This is not actual CS90 Kernel source code and contains no client or patient data.

## Business flow
1. Validate member status.
2. Validate provider status.
3. Validate claim amount.
4. Calculate an illustrative benefit after deductible and copay.
5. Adjudicate and return approval/rejection with a reason.

## Ten source programs

### RPGLE (7)
- `CLAIMMAIN` – orchestration and calls to validation/calculation/adjudication programs.
- `VALMEM` – member status validation.
- `VALPROV` – provider status validation.
- `VALCLM` – claim amount validation.
- `CALCBEN` – illustrative benefit calculation.
- `ADJCLM` – claim decision and reason.
- `CLAIMBATCH` – batch entry point using sample input values.

### CLLE (3)
- `SETUPLIB` – creates the demo library and source files.
- `BUILDALL` – compiles RPGLE programs in dependency order.
- `SUBMITCLM` – submits `CLAIMBATCH` as a batch job.

## Setup and compile
1. Create the library/source files by compiling and calling `SETUPLIB`, or create them manually.
2. Copy RPGLE members into `CS90DEMO/QRPGLESRC`.
3. Copy CLLE members into `CS90DEMO/QCLLESRC`.
4. Compile CLLE members:

```cl
CRTBNCL PGM(CS90DEMO/SETUPLIB) SRCFILE(CS90DEMO/QCLLESRC) SRCMBR(SETUPLIB)
CRTBNCL PGM(CS90DEMO/BUILDALL) SRCFILE(CS90DEMO/QCLLESRC) SRCMBR(BUILDALL)
CRTBNCL PGM(CS90DEMO/SUBMITCLM) SRCFILE(CS90DEMO/QCLLESRC) SRCMBR(SUBMITCLM)
```

5. Call `CS90DEMO/SETUPLIB`, then `CS90DEMO/BUILDALL`, then `CS90DEMO/SUBMITCLM`.

## Important notes
- These examples use parameters and sample values rather than a real DB2 schema.
- The business rules and thresholds are illustrative only; they are not verified CS90 production rules or medical/insurance advice.
- Review compiler diagnostics on your IBM i release. CLLE source is shown in traditional CL format; RPGLE source uses `**FREE`.
- For a real project, add DB2 for i physical/logical files, transaction handling, audit/history records, error logging, security, idempotency and automated regression tests.
- Validate all source and behaviour on your PUB400 environment before describing it as compiled or tested.

## Suggested GitHub description
"Created a synthetic IBM i healthcare claims-processing demonstration using ILE RPG and CLLE. Implemented modular program calls, member/provider/claim validation, benefit calculation, claim adjudication, CLLE build automation and batch submission. Documented business rules and program dependencies. No client or production source code included."
