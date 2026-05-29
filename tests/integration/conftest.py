import pytest


@pytest.fixture(scope="session")
def integration_enabled():
    return True
