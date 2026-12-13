import requests

BASE_URL = "https://skillaura-api.onrender.com/api/v1"

# Create a test student to get a token
email = "slashtest@skillaura.com"
requests.post(f"{BASE_URL}/auth/register", json={"name": "Test", "email": email, "password": "password123"})
resp = requests.post(f"{BASE_URL}/auth/login", json={"email": email, "password": "password123"})
token = resp.json().get("data", {}).get("access_token")

# Test without trailing slash
resp1 = requests.get(f"{BASE_URL}/notifications", headers={"Authorization": f"Bearer {token}"}, allow_redirects=False)
print("Without slash:", resp1.status_code, resp1.text[:100])

# Test with trailing slash
resp2 = requests.get(f"{BASE_URL}/notifications/", headers={"Authorization": f"Bearer {token}"}, allow_redirects=False)
print("With slash:", resp2.status_code, resp2.text[:100])
