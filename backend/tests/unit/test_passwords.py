from catalog_api.passwords import hash_password, verify_password


def test_hash_and_verify_roundtrip():
    stored = hash_password("correct-horse-battery-staple")
    assert stored != "correct-horse-battery-staple"
    assert verify_password("correct-horse-battery-staple", stored) is True


def test_verify_rejects_wrong_password():
    stored = hash_password("correct-horse-battery-staple")
    assert verify_password("wrong-password", stored) is False
