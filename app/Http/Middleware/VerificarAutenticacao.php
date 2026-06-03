<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class VerificarAutenticacao
{
    public function handle(Request $request, Closure $next): Response
    {
        if (! session('utilizador_id')) {
            return redirect('/login');
        }

        return $next($request);
    }
}
