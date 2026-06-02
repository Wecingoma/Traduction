from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def home():
    return {"message": "API Whisper OK"}# app.py

from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import whisper
import shutil
import os
import uuid

# =========================
# INITIALISATION API
# =========================

app = FastAPI(
    title="Speech Recognition API",
    description="API de reconnaissance vocale avec Whisper",
    version="1.0"
)

# =========================
# CORS
# =========================

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# =========================
# DOSSIER UPLOADS
# =========================

UPLOAD_DIR = "uploads"

if not os.path.exists(UPLOAD_DIR):
    os.makedirs(UPLOAD_DIR)

# =========================
# CHARGEMENT MODELE
# =========================

print("Chargement du modèle Whisper...")

model = whisper.load_model("medium")

print("Modèle chargé avec succès.")

# =========================
# ROUTE TEST
# =========================

@app.get("/")
def home():
    return {
        "message": "API Whisper opérationnelle"
    }

# =========================
# ROUTE TRANSCRIPTION
# =========================

@app.post("/transcribe")
async def transcribe_audio(file: UploadFile = File(...)):

    try:

        # =========================
        # GENERER NOM UNIQUE
        # =========================

        file_extension = file.filename.split(".")[-1]

        filename = f"{uuid.uuid4()}.{file_extension}"

        file_path = os.path.join(UPLOAD_DIR, filename)

        # =========================
        # SAUVEGARDE FICHIER
        # =========================

        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        # =========================
        # TRANSCRIPTION
        # =========================

        result = model.transcribe(
            file_path,
            language="fr"
        )

        # =========================
        # SUPPRESSION FICHIER
        # =========================

        os.remove(file_path)

        # =========================
        # RETOUR RESULTAT
        # =========================

        return {
            "success": True,
            "text": result["text"]
        }

    except Exception as e:

        return {
            "success": False,
            "error": str(e)
        }