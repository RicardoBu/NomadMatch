<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Mensagem extends Model
{
    protected $fillable = ['match_id', 'remetente_id', 'conteudo', 'lida'];

    // A mensagem pertence a um match
    public function match()
    {
        return $this->belongsTo(Matches::class, 'match_id');
    }

    // A mensagem pertence ao utilizador que a enviou
    public function remetente()
    {
        return $this->belongsTo(Utilizador::class, 'remetente_id');
    }
}
