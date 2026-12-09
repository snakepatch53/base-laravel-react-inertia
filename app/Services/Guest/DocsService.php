<?php

namespace App\Services\Guest;

use Illuminate\Support\Str;

class DocsService
{
    private const PATH = 'docs';

    /**
     * @return array<int, array<string, mixed>>
     */
    public function all(): array
    {
        $files = glob(base_path(self::PATH . '/*.md')) ?: [];

        $docs = array_map(function (string $file): array {
            return $this->parse($file, basename($file, '.md'));
        }, $files);

        usort($docs, fn (array $a, array $b): int => $a['order'] <=> $b['order']);

        return $docs;
    }

    /**
     * @return array<int, array{title: string, docs: array<int, array{slug: string, title: string, description: string}>}>
     */
    public function grouped(): array
    {
        $groups = [];

        foreach ($this->all() as $doc) {
            $groups[$doc['group']] ??= ['title' => $doc['group'], 'docs' => []];
            $groups[$doc['group']]['docs'][] = [
                'slug' => $doc['slug'],
                'title' => $doc['title'],
                'description' => $doc['description'],
            ];
        }

        return array_values($groups);
    }

    /**
     * @return array<string, mixed>|null
     */
    public function find(string $slug): ?array
    {
        if (! preg_match('/^[a-z0-9-]+$/', $slug)) {
            return null;
        }

        $path = base_path(self::PATH . '/' . $slug . '.md');

        if (! is_file($path)) {
            return null;
        }

        return $this->parse($path, $slug);
    }

    /**
     * @return array{prev: array{slug: string, title: string}|null, next: array{slug: string, title: string}|null}
     */
    public function adjacent(string $slug): array
    {
        $docs = $this->all();
        $index = array_search($slug, array_column($docs, 'slug'), true);

        if ($index === false) {
            return ['prev' => null, 'next' => null];
        }

        $prev = $docs[$index - 1] ?? null;
        $next = $docs[$index + 1] ?? null;

        return [
            'prev' => $prev ? ['slug' => $prev['slug'], 'title' => $prev['title']] : null,
            'next' => $next ? ['slug' => $next['slug'], 'title' => $next['title']] : null,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    private function parse(string $path, string $slug): array
    {
        $raw = (string) file_get_contents($path);
        $meta = [];
        $content = $raw;

        if (preg_match('/^---\s*\n(.*?)\n---\s*\n(.*)$/s', $raw, $matches)) {
            foreach (preg_split('/\r?\n/', $matches[1]) as $line) {
                if (preg_match('/^([a-zA-Z_]+):\s*(.*)$/', $line, $pair)) {
                    $meta[$pair[1]] = trim($pair[2], " \t\"'");
                }
            }

            $content = $matches[2];
        }

        $title = $meta['title'] ?? Str::headline($slug);

        return [
            'slug' => $slug,
            'title' => $title,
            'group' => $meta['group'] ?? 'General',
            'order' => (int) ($meta['order'] ?? 999),
            'description' => $meta['description'] ?? '',
            'content' => $content,
            'toc' => $this->toc($content),
        ];
    }

    /**
     * @return array<int, array{id: string, title: string, level: int}>
     */
    private function toc(string $content): array
    {
        preg_match_all('/^(##|###)\s+(.+)$/m', $content, $matches, PREG_SET_ORDER);

        return array_map(fn (array $match): array => [
            'id' => Str::slug($match[2]),
            'title' => trim($match[2]),
            'level' => strlen($match[1]),
        ], $matches);
    }
}
