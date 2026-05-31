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
        Schema::create('utilizadores', function (Blueprint $table) {
            $table->id();
            $table->string('nome', 15);
            $table->string('email', 150)->unique();          // validação max:15 feita no formulário
            $table->string('password');                       // armazenada como hash bcrypt
            $table->json('fotos')->nullable();                // array de caminhos de ficheiros
            $table->string('hobbies', 50)->nullable();
            $table->string('localizacao', 50)->nullable();
            $table->unsignedSmallInteger('tempo_estadia')->nullable(); // dias, máx 999
            $table->string('descricao', 200)->nullable();
            $table->json('matches')->nullable();              // array de IDs de perfis com match
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('utilizadores');
    }
};
