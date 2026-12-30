"""Expected values are read from the RPG source, not captured from IBM i."""
import unittest
from decimal import Decimal as D
from modern.warranty import assess

VIN = "TESTVIN0000000001"
CASES = [  # vin, months, km, cost, expected
    (VIN, 36, 100000, "5000.00", "A"),
    (VIN, 37, 10, "1.00", "R"),
    (VIN, 1, 100001, "1.00", "R"),
    (VIN, 1, 1, "5000.01", "M"),
    ("UNKNOWN", 1, 1, "1.00", "R"),
]


class Equivalence(unittest.TestCase):
    def test_cases(self):
        for vin, m, km, cost, want in CASES:
            claims = []
            with self.subTest(vin=vin, months=m, km=km, cost=cost):
                self.assertEqual(assess(vin, m, km, D(cost), {VIN}, claims), want)
                self.assertEqual(claims, [(vin, D(cost), want)])
