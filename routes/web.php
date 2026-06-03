<?php

use App\Events\MensagemEnviada;
use App\Http\Controllers\LikeController;
use App\Http\Middleware\VerificarAutenticacao;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// ─── Rotas públicas (sem autenticação) ──────────────────────────────────────

Route::get('/login', function () {
    return Inertia::render('login');
});

Route::post('/login', function (Request $request) {
    $request->validate([
        'email'    => 'required|email|max:150',
        'password' => 'required|string|max:100',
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

Route::get('/register', function () {
    return Inertia::render('register');
});

Route::post('/register', function (Request $request) {
    $request->validate([
        'nome'          => 'required|string|max:15',
        'email'         => 'required|email|max:150|unique:utilizadores,email',
        'password'      => 'required|string|min:6|max:100',
        'fotos.*'       => 'nullable|file|mimes:jpeg,jpg,png,webp|max:5120',
        'hobbies'       => 'nullable|string|max:50',
        'localizacao'   => 'nullable|string|max:50',
        'tempo_estadia' => 'nullable|integer|min:1|max:999',
        'descricao'     => 'nullable|string|max:200',
    ]);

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
        'created_at'    => now(),
        'updated_at'    => now(),
    ]);

    return redirect('/login');
});

// ─── Rotas protegidas (requerem autenticação) ────────────────────────────────

Route::middleware(VerificarAutenticacao::class)->group(function () {

    Route::get('/', function () {
        return Inertia::render('discover/mainpage');
    });

    Route::get('/profile', function () {
        return Inertia::render('profile/travelerprofile');
    });

    Route::get('/matches', function () {
        $userId = session('utilizador_id'); // ID do utilizador logado

        // Busca todos os matches onde o utilizador é o A ou o B
        $matches = DB::table('matches')
            ->where('utilizador_a_id', $userId)
            ->orWhere('utilizador_b_id', $userId)
            ->get()
            ->map(function ($match) use ($userId) {

                // Descobre qual dos dois IDs é o "outro" utilizador
                $outroId = $match->utilizador_a_id == $userId
                    ? $match->utilizador_b_id
                    : $match->utilizador_a_id;

                // Vai buscar os dados do outro utilizador à BD
                $outro = DB::table('utilizadores')
                    ->select('id', 'nome', 'fotos', 'localizacao')
                    ->where('id', $outroId)
                    ->first();

                // fotos está guardado como JSON — pega a primeira foto ou null
                $fotos = json_decode($outro->fotos ?? '[]', true);
                $foto  = !empty($fotos) ? asset('storage/' . $fotos[0]) : null;

                // Última mensagem deste match (para mostrar na lista)
                $ultimaMensagem = DB::table('mensagens')
                    ->where('match_id', $match->id)
                    ->orderByDesc('created_at')
                    ->first();

                return [
                    'id'               => $match->id,
                    'outro_id'         => $outro->id,
                    'outro_nome'       => $outro->nome,
                    'outro_foto'       => $foto,
                    'outro_localizacao'=> $outro->localizacao,
                    'ultima_mensagem'  => $ultimaMensagem
                        ? [
                            'conteudo'     => $ultimaMensagem->conteudo,
                            'created_at'   => $ultimaMensagem->created_at,
                            'lida'         => (bool) $ultimaMensagem->lida,
                            'remetente_id' => $ultimaMensagem->remetente_id,
                          ]
                        : null,
                ];
            });

        // Passa os dados como props para o componente React
        return Inertia::render('messages/matchesevents', [
            'matches' => $matches,
        ]);
    });

    Route::get('/events', function () {
        return Inertia::render('messages/justevents');
    });

    Route::get('/chat/{matchId}', function (int $matchId) {
        $userId = session('utilizador_id');

        // Verifica que este utilizador pertence ao match (segurança)
        $match = DB::table('matches')
            ->where('id', $matchId)
            ->where(function ($q) use ($userId) {
                $q->where('utilizador_a_id', $userId)
                  ->orWhere('utilizador_b_id', $userId);
            })
            ->first();

        if (! $match) {
            return redirect('/matches'); // não pertence a este match
        }

        // Descobre o ID do outro utilizador
        $outroId = $match->utilizador_a_id == $userId
            ? $match->utilizador_b_id
            : $match->utilizador_a_id;

        // Dados do outro utilizador
        $outro = DB::table('utilizadores')
            ->select('id', 'nome', 'fotos', 'localizacao')
            ->where('id', $outroId)
            ->first();

        $fotos = json_decode($outro->fotos ?? '[]', true);
        $foto  = !empty($fotos) ? asset('storage/' . $fotos[0]) : null;

        // Todas as mensagens deste match, ordenadas da mais antiga para a mais recente
        $mensagens = DB::table('mensagens')
            ->where('match_id', $matchId)
            ->orderBy('created_at', 'asc')
            ->get()
            ->map(fn($m) => [
                'id'           => $m->id,
                'conteudo'     => $m->conteudo,
                'remetente_id' => $m->remetente_id,
                'created_at'   => $m->created_at,
                'lida'         => (bool) $m->lida,
            ]);

        return Inertia::render('messages/chat', [
            'matchId'   => $matchId,
            'outro'     => [
                'id'         => $outro->id,
                'nome'       => $outro->nome,
                'foto'       => $foto,
                'localizacao'=> $outro->localizacao,
            ],
            'mensagens' => $mensagens,
        ]);
    });

    Route::post('/mensagens', function (Request $request) {
        $request->validate(['match_id' => 'required|integer', 'conteudo' => 'required|string|max:1000']);

        $userId = session('utilizador_id');

        // Verifica que o utilizador pertence ao match antes de guardar
        $pertence = DB::table('matches')
            ->where('id', $request->match_id)
            ->where(function ($q) use ($userId) {
                $q->where('utilizador_a_id', $userId)
                  ->orWhere('utilizador_b_id', $userId);
            })
            ->exists();

        if (! $pertence) {
            return response()->json(['error' => 'Não autorizado'], 403);
        }

        $id = DB::table('mensagens')->insertGetId([
            'match_id'     => $request->match_id,
            'remetente_id' => $userId,
            'conteudo'     => $request->conteudo,
            'lida'         => false,
            'created_at'   => now(),
            'updated_at'   => now(),
        ]);

        $mensagem = DB::table('mensagens')->find($id);

        $payload = [
            'id'           => $mensagem->id,
            'match_id'     => $mensagem->match_id,
            'conteudo'     => $mensagem->conteudo,
            'remetente_id' => $mensagem->remetente_id,
            'created_at'   => $mensagem->created_at,
            'lida'         => false,
        ];

        // Dispara o evento — Reverb transmite para todos os clientes a ouvir este canal
        MensagemEnviada::dispatch($payload);

        return response()->json($payload);
    });

    Route::post('/likes', [LikeController::class, 'adicionarLike']);

    Route::post('/logout', function () {
        session()->flush();
        return redirect('/login');
    });

});
