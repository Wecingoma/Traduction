<?php

namespace App\Repositories;

use App\Models\Transcription;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Model;
use App\Models\User;

class TranscriptionRepository
{
    public function forUser(User $user): Collection|LengthAwarePaginator
    {
        return Transcription::where('user_id', $user->id)
            ->orderByDesc('created_at')
            ->get();
    }

    public function create(array $data): Transcription
    {
        return Transcription::create($data);
    }
}
