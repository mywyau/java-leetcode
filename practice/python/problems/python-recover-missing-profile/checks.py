from unittest import TestCase
from unittest.mock import Mock

from solution import ProfileNotFoundError, display_name


class Checks(TestCase):
    def test_returns_the_store_result_and_passes_the_id(self):
        store = Mock()
        store.lookup.return_value = "Ari"
        self.assertEqual(display_name(store, "ari-42"), "Ari")
        store.lookup.assert_called_once_with("ari-42")

    def test_missing_profile_uses_guest(self):
        store = Mock()
        store.lookup.side_effect = ProfileNotFoundError("missing")
        self.assertEqual(display_name(store, "missing"), "Guest")
        store.lookup.assert_called_once_with("missing")

    def test_unexpected_failure_propagates(self):
        store = Mock()
        offline = RuntimeError("Store is offline")
        store.lookup.side_effect = offline
        with self.assertRaises(RuntimeError) as caught:
            display_name(store, "ari-42")
        self.assertIs(caught.exception, offline)
        store.lookup.assert_called_once_with("ari-42")
