<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// ─── Páginas ────────────────────────────────────────────────────────────────

Route::get('/', function () {
    return Inertia::render('discover/mainpage');
});

Route::get('/detailsprofile', function () {
    return Inertia::render('detailsprofile/travelerprofile');
});

Route::get('/matches', function () {
    return Inertia::render('messages/matchesevents');
});

// ─── Login ──────────────────────────────────────────────────────────────────

Route::get('/login', function () {
    return Inertia::render('login');
});

Route::post('/login', function (Request $request) {
    $request->validate([
        'email'    => 'required|string|max:15',
        'password' => 'required|string|max:15',
    ]);

    $utilizador = DB::table('utilizadores')
        ->where('email', $request->email)
        ->first();

    if (! $utilizador || ! Hash::check($request->password, $utilizador->password)) {
        return back()->withErrors(['email' => 'Email ou password incorretos.']);
    }

    session(['utilizador_id' => $utilizador->id, 'utilizador_nome' => $utilizador->nome]);

    return redirect('/');
});

// ─── Registo ────────────────────────────────────────────────────────────────

Route::get('/register', function () {
    return Inertia::render('register');
});

Route::post('/register', function (Request $request) {
    $request->validate([
        'nome'           => 'required|string|max:15',
        'email'          => 'required|string|max:15|unique:utilizadores,email',
        'password'       => 'required|string|min:6|max:15',
        'fotos.*'        => 'nullable|file|mimes:jpeg,jpg,png,webp|max:5120', // máx 5MB por foto
        'hobbies'        => 'nullable|string|max:50',
        'localizacao'    => 'nullable|string|max:50',
        'tempo_estadia'  => 'nullable|integer|min:1|max:999',
        'descricao'      => 'nullable|string|max:200',
    ]);

    // Guarda as fotos e recolhe os caminhos
    $fotoPaths = [];
    if ($request->hasFile('fotos')) {
        foreach ($request->file('fotos') as $foto) {
            $fotoPaths[] = $foto->store('fotos', 'public');
        }
    }

    DB::table('utilizadores')->insert([
        'nome'          => $request->nome,
        'email'         => $request->email,
        'password'      => Hash::make($request->password),
        'fotos'         => json_encode($fotoPaths),
        'hobbies'       => $request->hobbies,
        'localizacao'   => $request->localizacao,
        'tempo_estadia' => $request->tempo_estadia,
        'descricao'     => $request->descricao,
        'matches'       => json_encode([]),
        'created_at'    => now(),
        'updated_at'    => now(),
    ]);

    return redirect('/login');
});
