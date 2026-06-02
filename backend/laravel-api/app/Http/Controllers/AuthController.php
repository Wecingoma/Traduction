<?php

namespace App\Http\Controllers;

use App\Http\Requests\LoginRequest;
use App\Http\Requests\RegisterRequest;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Response;

class AuthController extends Controller
{
    public function register(RegisterRequest $request)
    {
        $tokenPlain = bin2hex(random_bytes(40));

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'api_token' => hash('sha256', $tokenPlain),
        ]);

        return Response::json([
            'success' => true,
            'data' => [
                'user' => $user,
                'token' => $tokenPlain,
            ],
        ], 201);
    }

    public function login(LoginRequest $request)
    {
        $user = User::where('email', $request->email)->first();

        if (! $user || ! Hash::check($request->password, $user->password)) {
            return Response::json([
                'success' => false,
                'message' => 'Identifiants invalides',
            ], 401);
        }

        $tokenPlain = bin2hex(random_bytes(40));
        $user->api_token = hash('sha256', $tokenPlain);
        $user->save();

        return Response::json([
            'success' => true,
            'data' => [
                'user' => $user,
                'token' => $tokenPlain,
            ],
        ]);
    }

    public function user(Request $request)
    {
        return Response::json([
            'success' => true,
            'data' => $request->user(),
        ]);
    }

    public function logout(Request $request)
    {
        $user = $request->user();

        if ($user) {
            $user->api_token = null;
            $user->save();
        }

        return Response::json([
            'success' => true,
            'message' => 'Déconnexion réussie',
        ]);
    }
}
