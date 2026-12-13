import requests
import time

BASE_URL = "https://skillaura-api.onrender.com/api/v1"
email = f"teststudent_{int(time.time())}@skillaura.com"

# 1. Create a test student
resp = requests.post(f"{BASE_URL}/auth/register", json={"name": "Test Student", "email": email, "password": "password123"})
print("Student Register:", resp.status_code)

# 2. Login as student
resp = requests.post(f"{BASE_URL}/auth/login", json={"email": email, "password": "password123"})
student_token = resp.json().get("data", {}).get("access_token")

# 3. Login as admin
resp = requests.post(f"{BASE_URL}/auth/login", json={"email": "admin@skillaura.com", "password": "admin123"})
admin_token = resp.json().get("data", {}).get("access_token")

# 4. Broadcast announcement
resp = requests.post(f"{BASE_URL}/admin/announcements", json={"message": "Test announcement 2"}, headers={"Authorization": f"Bearer {admin_token}"})
print("Broadcast:", resp.status_code)

# 5. Fetch notifications for student
resp = requests.get(f"{BASE_URL}/notifications", headers={"Authorization": f"Bearer {student_token}"})
print("Student Notifications:", resp.status_code, resp.text)

# 4. Login as student
resp = requests.post(f"{BASE_URL}/auth/login", json={"email": email, "password": "password123"})
print("Student Login:", resp.status_code, resp.json())
student_token = resp.json().get("data", {}).get("access_token")

# 5. Fetch notifications for student
resp = requests.get(f"{BASE_URL}/notifications", headers={"Authorization": f"Bearer {student_token}"})
print("Student Notifications:", resp.status_code, resp.text)
