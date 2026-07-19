<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Inertia\Inertia;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void {}

    public function boot(): void
    {

    // Se o site não estiver a correr no teu PC local, força o HTTPS
        // if (config('app.env') !== 'local') {
        //     URL::forceScheme('https');
        // }
        // Partilha os dados do utilizador logado com todas as páginas Inertia
        Inertia::share([
            'utilizador_nome' => fn () => session('utilizador_nome'),
            'utilizador_id'   => fn () => session('utilizador_id'),
        ]);
    }
}
