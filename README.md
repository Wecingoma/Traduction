# Transcription Whisper Platform

Application web complète de reconnaissance vocale avec :
- Frontend React Vite + Tailwind CSS
- Backend Laravel 12 API
- Authentification Sanctum
- Base PostgreSQL
- Intégration Whisper via API FastAPI

## Architecture
- `backend/laravel-api` : Laravel API REST
- `frontend/web-app` : React Vite frontend
- `docker-compose.yml` : conteneurs PostgreSQL + Laravel + frontend

## Prérequis Linux Ubuntu
1. Installer Docker et Docker Compose
2. Installer PHP 8.3+, Composer, Node.js 20+ et npm
3. Installer PostgreSQL local si besoin

## Installation

### Backend Laravel
```bash
cd backend/laravel-api
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
``` 

### Frontend React
```bash
cd frontend/web-app
npm install
npm run dev
```

### Avec Docker
```bash
docker compose up -d --build
```

## Configuration
- Backend utilise `WHISPER_API_URL` pour appeler l’API FastAPI.
  - En local hors Docker : `http://127.0.0.1:8000/transcribe`
  - Dans Docker Compose : `http://whisper:8000/transcribe`
- Frontend utilise `VITE_API_BASE_URL` pour faire les appels vers l’API Laravel.

## Connexion
- Endpoint `/api/auth/register`
- Endpoint `/api/auth/login`

## Notes
- Formats audio acceptés : `wav`, `mp3`, `m4a`, `ogg`, `webm`
- Limite de taille upload : 20 Mo
- Routes protégées par Sanctum
# Traduction
