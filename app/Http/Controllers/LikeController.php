<?php

namespace App\Http\Controllers;

use App\Models\Like;
use App\Models\Matches;
use Illuminate\Http\Request;

class LikeController extends Controller
{
    public function adicionarLike(Request $request)
    {
        $request->validate(['perfil_id' => 'required|integer|exists:utilizadores,id']);

        $utilizadorId = session('utilizador_id');
        $perfilId     = $request->perfil_id;

        // Não pode dar like em si próprio
        if ($utilizadorId === $perfilId) {
            return response()->json(['match' => false]);
        }

        // Evita like duplicado
        $jaExiste = Like::where('utilizador_a_id', $utilizadorId)
                        ->where('utilizador_b_id', $perfilId)
                        ->exists();

        if ($jaExiste) {
            return response()->json(['match' => false]);
        }

        Like::create([
            'utilizador_a_id' => $utilizadorId,
            'utilizador_b_id' => $perfilId,
        ]);

        $temMatch = $this->haMatch($utilizadorId, $perfilId);

        if ($temMatch) {
            // Guarda sempre o ID menor em utilizador_a para evitar duplicados
            $a = min($utilizadorId, $perfilId);
            $b = max($utilizadorId, $perfilId);

            Matches::firstOrCreate([
                'utilizador_a_id' => $a,
                'utilizador_b_id' => $b,
            ]);
        }

        return response()->json(['match' => $temMatch]);
    }

    // Verifica se o outro utilizador já deu like de volta
    private function haMatch(int $utilizadorId, int $perfilId): bool
    {
        return Like::where('utilizador_a_id', $perfilId)
                   ->where('utilizador_b_id', $utilizadorId)
                   ->exists();
    }
}
