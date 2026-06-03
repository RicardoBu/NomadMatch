<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Like extends Model
{
    protected $fillable = ['utilizador_a_id', 'utilizador_b_id'];

    // Quem deu o like
    public function remetente()
    {
        return $this->belongsTo(Utilizador::class, 'utilizador_a_id');
    }

    // Quem recebeu o like
    public function destinatario()
    {
        return $this->belongsTo(Utilizador::class, 'utilizador_b_id');
    }
}
