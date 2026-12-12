<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Project;

class ProjectController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index() // exibe TODOS os registros / GET
    {
        $projects = Project::latest()->get(); //o all() retornaria do mais velho para o mais novo
        return response()->json($projects, 200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request) // INSERE 1 novo projeto no banco / POST
    {
        $validatedData = $request->validate([
            "title" => ['required', 'string', 'max:255'],
            "description" => ['required', 'string', 'min:10'],
            "stack" => ['required', 'string', 'max:255'],
            "img_path" => ['nullable', 'string', 'max:255'],
            "repository" => ['nullable', 'url', "starts_with:https://github.com/", 'max:255'],
            "url" => ['nullable', 'url', 'max:255']
        ]);
        $project = Project::create($validatedData);
        return response()->json($project, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id) // BUSCA 1 projeto no banco especifico pelo ID / GET
    {
        $project = Project::findOrFail($id);
        return response()->json($project, 200);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id) // ATUALIZA 1 projeto POR VEZ pelo ID / PUT ou PATCH
    {
        $project = Project::findOrFail($id);
        $validatedData = $request->validate([
            "title" => ['sometimes', 'required', 'string', 'max:255'],
            "description" => ['sometimes', 'required', 'string', 'min:10'],
            "stack" => ['sometimes', 'required', 'string', 'max:255'],
            "img_path" => ['nullable', 'string', 'max:255'],
            "repository" => ['nullable', 'url', "starts_with:https://github.com/", 'max:255'],
            "url" => ['nullable', 'url', 'max:255']
        ]);
        $project->update($validatedData);
        return response()->json($project, 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id) // Remove um projeto pelo ID / DELETE
    {
        $project = Project::findOrFail($id);
        $project->delete();
        return response()->noContent();
    }
}
