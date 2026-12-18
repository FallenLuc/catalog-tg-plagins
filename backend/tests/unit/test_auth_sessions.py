from hashlib import sha256

from catalog_api.auth_sessions import hash_session_token


def test_hash_session_token_is_sha256_hexdigest():
    assert hash_session_token("abc") == sha256(b"abc").hexdigest()


def test_hash_session_token_is_deterministic():
    assert hash_session_token("token") == hash_session_token("token")


def test_hash_session_token_differs_for_different_tokens():
    assert hash_session_token("a") != hash_session_token("b")
