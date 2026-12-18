<?php

namespace App\Services;

use App\DTOs\CreateLivreDTO;
use App\DTOs\UpdateLivreDTO;
use App\Models\Livre;
use Illuminate\Database\Eloquent\Collection;

class LivreService
{
    public function getAll(): Collection
    {
        return Livre::all();
    }

    public function getById(int $id): Livre
    {
        return Livre::findOrFail($id);
    }

    public function create(CreateLivreDTO $dto): Livre
    {
        return Livre::create($dto->toArray());
    }

    public function update(int $id, UpdateLivreDTO $dto): Livre
    {
        $livre = Livre::findOrFail($id);
        $livre->update($dto->toArray());

        return $livre->refresh();
    }

    public function delete(int $id): void
    {
        Livre::findOrFail($id)->delete();
    }
}