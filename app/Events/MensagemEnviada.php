<?php

namespace App\Events;

use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class MensagemEnviada implements ShouldBroadcast
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public array $mensagem;

    public function __construct(array $mensagem)
    {
        // A mensagem que vai ser transmitida para o frontend
        $this->mensagem = $mensagem;
    }

    public function broadcastOn(): array
    {
        // Canal público com o ID do match — ex: "chat.3"
        // Em produção deveria ser PrivateChannel com autenticação
        return [
            new Channel('chat.' . $this->mensagem['match_id']),
        ];
    }

    public function broadcastAs(): string
    {
        // Nome do evento que o frontend vai ouvir
        return 'MensagemEnviada';
    }
}
