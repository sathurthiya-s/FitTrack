
from fastapi import APIRouter
from fastapi.responses import RedirectResponse
import requests
import time
import os

# Load .env without requiring python-dotenv
def load_env_file():
    env_path = os.path.abspath(
        os.path.join(os.path.dirname(__file__), "..", "..", ".env")
    )

    if os.path.exists(env_path):
        with open(env_path, "r", encoding="utf-8") as file:
            for line in file:
                line = line.strip()

                if line and not line.startswith("#") and "=" in line:
                    key, value = line.split("=", 1)
                    os.environ[key.strip()] = (
                        value.strip().strip('"').strip("'")
                    )


load_env_file()

router = APIRouter()

# Google OAuth credentials from backend/.env
CLIENT_ID = os.getenv("GOOGLE_CLIENT_ID")
CLIENT_SECRET = os.getenv("GOOGLE_CLIENT_SECRET")
REDIRECT_URI = os.getenv(
    "GOOGLE_REDIRECT_URI",
    "http://localhost:8000/auth/google/callback"
)

AUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth"
TOKEN_URL = "https://oauth2.googleapis.com/token"

SCOPES = "https://www.googleapis.com/auth/fitness.activity.read"


# Step 1: Redirect to Google
@router.get("/auth/google")
def auth_google():
    if not CLIENT_ID:
        return {"error": "Google Client ID is not configured"}

    url = (
        f"{AUTH_URL}?client_id={CLIENT_ID}"
        f"&redirect_uri={REDIRECT_URI}"
        f"&response_type=code"
        f"&scope={SCOPES}"
        f"&access_type=offline"
        f"&prompt=consent"
    )
    return RedirectResponse(url)


# Step 2: Google OAuth callback
@router.get("/auth/google/callback")
def google_callback(code: str = None, error: str = None):

    if error:
        return {"error": error}

    if not CLIENT_ID or not CLIENT_SECRET:
        return {"error": "Google OAuth credentials are not configured"}

    token_res = requests.post(
        TOKEN_URL,
        data={
            "client_id": CLIENT_ID,
            "client_secret": CLIENT_SECRET,
            "code": code,
            "grant_type": "authorization_code",
            "redirect_uri": REDIRECT_URI
        },
        timeout=30
    )

    token_json = token_res.json()
    access_token = token_json.get("access_token")

    if not access_token:
        return {"error": "Google authentication failed"}

    return RedirectResponse(
        url=f"http://localhost:5173/google-fit?token={access_token}"
    )


# Step 3: Get Google Fit steps
@router.get("/google/steps")
def get_steps(access_token: str):

    url = "https://www.googleapis.com/fitness/v1/users/me/dataset:aggregate"

    end = int(time.time() * 1000)
    start = end - (7 * 86400000)

    body = {
        "aggregateBy": [{
            "dataTypeName": "com.google.step_count.delta"
        }],
        "bucketByTime": {"durationMillis": 86400000},
        "startTimeMillis": start,
        "endTimeMillis": end
    }

    headers = {
        "Authorization": f"Bearer {access_token}"
    }

    res = requests.post(
        url,
        json=body,
        headers=headers,
        timeout=30
    )

    data = res.json()

    total_steps = 0

    try:
        for bucket in data.get("bucket", []):
            for dataset in bucket.get("dataset", []):
                for point in dataset.get("point", []):
                    for value in point.get("value", []):
                        total_steps += value.get("intVal", 0)
    except (TypeError, ValueError):
        total_steps = 0

    return {"steps": total_steps}
