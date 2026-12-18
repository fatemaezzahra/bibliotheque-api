<?php

namespace App\DTOs;

class UpdateLivreDTO
{
    public function __construct(
        public readonly ?string $titre = null,
        public readonly ?string $auteur = null,
        public readonly ?float $prix = null,
        public readonly ?int $quantite = null,
    ) {}

    public function toArray(): array
    {
        // On garde tout ce qui n'est pas null, donc la valeur 0 est conservée
        return array_filter([
            'titre'    => $this->titre,
            'auteur'   => $this->auteur,
            'prix'     => $this->prix,
            'quantite' => $this->quantite,
        ], fn ($valeur) => $valeur !== null);
    }
}