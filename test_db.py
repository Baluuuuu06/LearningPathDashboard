import requests

BASE_URL = "https://skillaura-api.onrender.com/api/v1"

# 1. Login as admin
resp = requests.post(f"{BASE_URL}/auth/login", json={"email": "admin@skillaura.com", "password": "admin123"})
admin_token = resp.json().get("data", {}).get("access_token")

# 2. Get all users (we added this to admin API)
resp = requests.get(f"{BASE_URL}/admin/users", headers={"Authorization": f"Bearer {admin_token}"})
users = resp.json().get("data", {}).get("users", [])

# Let's see if the admin has notifications? 
resp_notif = requests.get(f"{BASE_URL}/notifications", headers={"Authorization": f"Bearer {admin_token}"})
print(f"Admin Notifications: {resp_notif.json()}")
