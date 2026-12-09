<?php

namespace App\Http\Controllers\Guest;

use App\Http\Controllers\Controller;
use App\Models\Post;
use App\Services\Common\InfoFormatService;
use App\Services\Guest\DocsService;
use Inertia\Inertia;
use Inertia\Response;

class DocsController extends Controller
{
    public function __construct(private readonly DocsService $docs) {}

    /**
     * @return array<string, mixed>
     */
    private function info(): array
    {
        [, $info] = InfoFormatService::format();

        return ['info' => $info];
    }

    public function home(): Response
    {
        return Inertia::render('guest/home', [
            ...$this->info(),
            'groups' => $this->docs->grouped(),
            'posts' => Post::with('image')->latest()->take(3)->get(),
        ]);
    }

    public function index(): Response
    {
        return Inertia::render('guest/docs/index', [
            ...$this->info(),
            'groups' => $this->docs->grouped(),
        ]);
    }

    public function show(string $slug): Response
    {
        $doc = $this->docs->find($slug);

        abort_if($doc === null, 404);

        return Inertia::render('guest/docs/show', [
            ...$this->info(),
            'doc' => $doc,
            'groups' => $this->docs->grouped(),
            ...$this->docs->adjacent($slug),
        ]);
    }
}
