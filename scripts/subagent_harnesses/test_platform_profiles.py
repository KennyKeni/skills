# /// script
# requires-python = ">=3.12"
# dependencies = [
#   "jinja2>=3.1,<4",
#   "pyyaml>=6,<7",
# ]
# ///

from __future__ import annotations

import importlib.util
import sys
import unittest
from pathlib import Path
from unittest.mock import patch

sys.dont_write_bytecode = True

import generation
from catalog import load_lead_profiles


REPOSITORY_DIR = Path(__file__).resolve().parent.parent.parent
GENERATOR_PATH = (
    REPOSITORY_DIR / "scripts" / "subagent-routing" / "generate_references.py"
)


def load_generator():
    spec = importlib.util.spec_from_file_location("routing_generator", GENERATOR_PATH)
    if spec is None or spec.loader is None:
        raise RuntimeError(f"cannot load generator: {GENERATOR_PATH}")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


class PlatformProfileTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        generator = load_generator()
        cls.outputs, _ = generator.render([], load_lead_profiles())

    def generated(self, relative_path: str) -> str:
        return self.outputs[REPOSITORY_DIR / relative_path]

    def test_linux_profiles_omit_aerospace(self) -> None:
        for relative_path in (
            "global/generated/codex/linux/CODEX.md",
            "global/generated/omp/linux/AGENTS.md",
        ):
            with self.subTest(relative_path=relative_path):
                self.assertNotIn("AeroSpace", self.generated(relative_path))

    def test_macos_omp_profile_includes_aerospace(self) -> None:
        self.assertIn(
            "AeroSpace", self.generated("global/generated/omp/macos/AGENTS.md")
        )

    def test_codex_and_claude_profiles_use_only_shared_instructions(self) -> None:
        profiles = load_lead_profiles()
        for profile_id in ("codex-linux", "codex-macos", "claude"):
            with self.subTest(profile_id=profile_id):
                self.assertEqual(profiles[profile_id]["fragments"], [])

    def test_profiles_require_user_action_for_authentication_blockers(self) -> None:
        for relative_path in (
            "global/generated/codex/linux/CODEX.md",
            "global/generated/codex/macos/CODEX.md",
            "global/generated/omp/linux/AGENTS.md",
            "global/generated/omp/macos/AGENTS.md",
        ):
            with self.subTest(relative_path=relative_path):
                instructions = self.generated(relative_path)
                self.assertIn(
                    "Do not open or control Chrome or any other browser",
                    instructions,
                )
                self.assertIn(
                    "Ask the user to complete the required authentication",
                    instructions,
                )


class TrashCommandTests(unittest.TestCase):
    def test_prefers_trash_command_when_available(self) -> None:
        with patch.object(
            generation.shutil,
            "which",
            side_effect=lambda command: "/usr/local/bin/trash"
            if command == "trash"
            else "/usr/bin/gio",
        ):
            self.assertEqual(
                generation._trash_command(), ["/usr/local/bin/trash"]
            )

    def test_falls_back_to_gio_trash(self) -> None:
        with patch.object(
            generation.shutil,
            "which",
            side_effect=lambda command: "/usr/bin/gio" if command == "gio" else None,
        ):
            self.assertEqual(generation._trash_command(), ["/usr/bin/gio", "trash"])


if __name__ == "__main__":
    unittest.main()
