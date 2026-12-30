"""Python rewrite of WARRCLM. Line numbers refer to legacy/WARRCLM.rpgle."""
from decimal import Decimal


def assess(vin: str, months: int, km: int, cost: Decimal, vehicles: set, claims: list) -> str:
    if vin not in vehicles:                # chain / %found
        status = "R"
    elif months > 36 or km > 100_000:
        status = "R"
    elif cost > Decimal("5000"):
        status = "M"
    else:
        status = "A"
    claims.append((vin, cost, status))     # write CLMREC
    return status
