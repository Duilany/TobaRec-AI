import requests

SERVER_URL = "https://burseraceous-patrina-unquietly.ngrok-free.dev"


def create_user(name: str, email: str, password: str):
    res = requests.post(
        f"{SERVER_URL}/auth/register",
        json={
            "name": name,
            "email": email,
            "password": password
        }
    )

    if res.status_code != 200:
        raise Exception(res.text)

    return res.json()

def authenticate_user(email: str, password: str):
    try:
        res = requests.post(
            f"{SERVER_URL}/auth/login",
            json={
                "email": email,
                "password": password
            }
        )

        # ❌ jika status bukan 200 → gagal
        if res.status_code != 200:
            print("LOGIN GAGAL:", res.text)
            return None

        data = res.json()

        # ❌ jika tidak ada id → bukan user valid
        if "id" not in data:
            print("INVALID RESPONSE:", data)
            return None

        return data

    except Exception as e:
        print("AUTH ERROR:", str(e))
        return None

def save_chat(user_id: str, session_id: str, role: str, message: str):
    requests.post(
        f"{SERVER_URL}/chat",
        json={
            "user_id": user_id,
            "session_id": session_id,
            "role": role,
            "message": message
        }
    )


def get_chat_history(user_id: str, session_id: str = None):
    params = {
        "user_id": user_id
    }

    # 🔥 INI KUNCI PERBAIKAN
    if session_id:
        params["session_id"] = session_id

    res = requests.get(
        f"{SERVER_URL}/chat",
        params=params
    )

    return res.json().get("history", [])

def get_sessions(user_id: str):
    res = requests.get(
        f"{SERVER_URL}/chat/sessions",
        params={"user_id": user_id}
    )
    return res.json().get("sessions", [])

def get_profile(user_id: str):
    res = requests.get(
        f"{SERVER_URL}/auth/profile/{user_id}"
    )

    if res.status_code != 200:
        raise Exception(res.text)

    return res.json()