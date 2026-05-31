<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('matches', function (Blueprint $table) {
            $table->id();
            $table->foreignId('utilizador_a_id')->constrained('utilizadores')->cascadeOnDelete();
            $table->foreignId('utilizador_b_id')->constrained('utilizadores')->cascadeOnDelete();
            $table->timestamps();

            // utilizador_a_id é sempre o menor ID para evitar duplicados (ex: match(1,2) e match(2,1))
            $table->unique(['utilizador_a_id', 'utilizador_b_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('matches');
    }
};
