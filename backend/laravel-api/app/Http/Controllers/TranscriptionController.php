<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreTranscriptionRequest;
use App\Http\Resources\TranscriptionResource;
use App\Models\Transcription;
use App\Repositories\TranscriptionRepository;
use App\Services\WhisperService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Response;

class TranscriptionController extends Controller
{
    public function __construct(
        protected TranscriptionRepository $repository,
        protected WhisperService $whisperService
    ) {
    }

    public function index(Request $request)
    {
        $transcriptions = $this->repository->forUser($request->user());

        return Response::json([
            'success' => true,
            'data' => TranscriptionResource::collection($transcriptions),
        ]);
    }

    public function show(Transcription $transcription)
    {
        $this->authorize('view', $transcription);

        return Response::json([
            'success' => true,
            'data' => new TranscriptionResource($transcription),
        ]);
    }

    public function store(StoreTranscriptionRequest $request)
    {
        $uploadedFile = $request->file('file');
        $filename = time() . '_' . $uploadedFile->getClientOriginalName();
        $audioPath = $uploadedFile->storeAs('transcriptions', $filename, 'public');

        $whisperResponse = $this->whisperService->transcribe($uploadedFile);

        if (($whisperResponse['success'] ?? false) === false || empty($whisperResponse['text'])) {
            Storage::disk('public')->delete($audioPath);

            return Response::json([
                'success' => false,
                'message' => $whisperResponse['error'] ?? 'Aucun texte n’a été retourné par l’API de transcription.',
            ], 502);
        }

        $transcription = $this->repository->create([
            'user_id' => $request->user()->id,
            'original_filename' => $uploadedFile->getClientOriginalName(),
            'audio_path' => $audioPath,
            'transcription_text' => $whisperResponse['text'] ?? '',
            'duration' => $request->input('duration', 0),
            'language' => $request->input('language', 'auto'),
        ]);

        return Response::json([
            'success' => true,
            'data' => new TranscriptionResource($transcription),
        ], 201);
    }

    public function destroy(Transcription $transcription)
    {
        $this->authorize('delete', $transcription);

        if ($transcription->audio_path) {
            Storage::disk('public')->delete($transcription->audio_path);
        }

        $transcription->delete();

        return Response::json([
            'success' => true,
            'message' => 'Transcription supprimée',
        ]);
    }
}
