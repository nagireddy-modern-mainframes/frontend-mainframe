import pathlib
import tempfile
import unittest

from agent import analyse


def run(name, text):
    with tempfile.TemporaryDirectory() as tmp:
        path = pathlib.Path(tmp) / name
        path.write_text(text)
        return analyse({path.stem: path})


class Analyse(unittest.TestCase):
    def statuses(self, text):
        return [r[3] for r in run("A.rpgle", text)[1]]

    def test_status_per_branch(self):
        self.assertEqual(self.statuses("if x;\n pStatus = 'R';\nelse;\n pStatus = 'A';\nendif;\n"), ["R", "A"])

    def test_assignment_after_endif_is_ignored(self):
        self.assertEqual(self.statuses("if x;\nendif;\npStatus = 'Z';\n"), [""])

    def test_nested_blocks_are_left_blank(self):
        text = "if a;\n if b;\n  pStatus = 'R';\n endif;\n pStatus = 'M';\nendif;\n"
        self.assertEqual(self.statuses(text), ["", ""])

    def test_override(self):
        found = run("C.clle", "OVRDBF FILE(VEHMAST) TOFILE(PRODLIB/VEHMAST)\n")[2]
        self.assertEqual(found, [("C", "VEHMAST", "PRODLIB/VEHMAST")])
