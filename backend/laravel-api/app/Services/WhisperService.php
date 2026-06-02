<?php

namespace App\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class WhisperService
{
    public function transcribe(UploadedFile $file): array
    {
        try {
            $response = Http::timeout(60)
                ->attach('file', file_get_contents($file->getRealPath()), $file->getClientOriginalName())
                ->post(config('services.whisper.url'));

            if ($response->failed()) {
                Log::error('Whisper API failed', ['status' => $response->status(), 'body' => $response->body()]);
                return [
                    'success' => false,
                    'text' => '',
                    'error' => 'L’API Python de transcription a répondu avec une erreur.',
                ];
            }

            $payload = $response->json();

            if (($payload['success'] ?? true) === false) {
                Log::error('Whisper API returned an error', ['payload' => $payload]);

                return [
                    'success' => false,
                    'text' => '',
                    'error' => $payload['error'] ?? 'La transcription Python a échoué.',
                ];
            }

            return [
                'success' => true,
                'text' => $payload['text'] ?? '',
            ];
        } catch (\Exception $exception) {
            Log::error('Whisper service exception', ['message' => $exception->getMessage()]);

            return [
                'success' => false,
                'text' => '',
                'error' => 'Impossible de joindre l’API Python de transcription.',
            ];
        }
    }
}
