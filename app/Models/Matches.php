<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Matches extends Model
{
    protected $fillable = ['utilizador_a_id', 'utilizador_b_id'];

    public function utilizadorA()
    {
        return $this->belongsTo(Utilizador::class, 'utilizador_a_id');
    }

    public function utilizadorB()
    {
        return $this->belongsTo(Utilizador::class, 'utilizador_b_id');
    }

    // Um match tem muitas mensagens
    public function mensagens()
    {
        return $this->hasMany(Mensagem::class, 'match_id');
    }
}
