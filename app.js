import hashlib
import random

# CWE-327: Weak cryptographic algorithm
def hash_password(password):
    return hashlib.md5(password.encode()).hexdigest()

# CWE-328: Weak hash algorithm
def generate_hash(data):
    return hashlib.sha1(data.encode()).hexdigest()

# CWE-330: Insecure randomness
def generate_security_token():
    return random.randint(100000, 999999)

# CWE-295: Improper certificate validation
import requests

def test_connection():
    return requests.get(
        "https://example.com",
        verify=False
    )
