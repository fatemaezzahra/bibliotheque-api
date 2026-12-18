<?php

namespace App\Http\Controllers;

use App\DTOs\CreateLivreDTO;
use App\DTOs\UpdateLivreDTO;
use App\Http\Requests\StoreLivreRequest;
use App\Http\Requests\UpdateLivreRequest;
use App\Http\Resources\LivreResource;
use App\Services\LivreService;

class LivreController extends Controller
{
    public function __construct(private LivreService $service) {}

    public function index()
    {
        return LivreResource::collection($this->service->getAll());
    }

    public function show(int $id)
    {
        return new LivreResource($this->service->getById($id));
    }

    public function store(StoreLivreRequest $request)
    {
        $data = $request->validated();

        $dto = new CreateLivreDTO(
            $data['titre'],
            $data['auteur'],
            (float) $data['prix'],
            (int) $data['quantite'],
        );

        $livre = $this->service->create($dto);

        return (new LivreResource($livre))->response()->setStatusCode(201);
    }

    public function update(UpdateLivreRequest $request, int $id)
    {
        $data = $request->validated();

        $dto = new UpdateLivreDTO(
            $data['titre'] ?? null,
            $data['auteur'] ?? null,
            isset($data['prix']) ? (float) $data['prix'] : null,
            isset($data['quantite']) ? (int) $data['quantite'] : null,
        );

        return new LivreResource($this->service->update($id, $dto));
    }

    public function destroy(int $id)
    {
        $this->service->delete($id);

        return response()->noContent();
    }
}