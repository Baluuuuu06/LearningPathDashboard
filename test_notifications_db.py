import os
from pymongo import MongoClient

# Get the DB URI from backend/.env (using a quick parse or just assuming it's the standard local one, but Render uses remote)
# Let's read it from c:\LPD\backend\.env
with open('c:\\LPD\\backend\\.env', 'r') as f:
    for line in f:
        if line.startswith('MONGO_URI='):
            mongo_uri = line.strip().split('=', 1)[1]
            break

client = MongoClient(mongo_uri)
db = client.get_database() # default db

unread_count = db.notifications.count_documents({"read": False})
print(f"Total unread notifications in DB: {unread_count}")

# Print a few of them
unreads = list(db.notifications.find({"read": False}).limit(5))
print("Sample unread notifications:")
for n in unreads:
    print(n)
