from typing import Protocol


class ProfileNotFoundError(Exception):
    pass


class ProfileStore(Protocol):
    def lookup(self, user_id: str) -> str: ...


def display_name(store: ProfileStore, user_id: str) -> str:
    raise NotImplementedError
