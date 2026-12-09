<?php

namespace App\Http\Controllers\Guest;

use App\Http\Controllers\Controller;
use App\Models\Glossary;
use App\Models\Post;
use App\Models\Service;
use App\Models\ServiceArea;
use Illuminate\Http\Response;

class SeoController extends Controller
{
    public function sitemap()
    {
        $urls = [];

        $add = function (string $loc, ?string $lastmod = null, string $changefreq = 'weekly', string $priority = '0.7') use (&$urls) {
            $urls[$loc] = [
                'loc' => $loc,
                'lastmod' => $lastmod,
                'changefreq' => $changefreq,
                'priority' => $priority,
            ];
        };

        // Static public pages
        $add(route('web.home'), now()->toDateString(), 'daily', '1.0');
        $add(route('web.services'), now()->toDateString(), 'weekly', '0.9');
        $add(route('web.gallery'), now()->toDateString(), 'weekly', '0.8');
        $add(route('web.roof-design'), now()->toDateString(), 'weekly', '0.8');
        $add(route('web.about'), now()->toDateString(), 'monthly', '0.7');
        $add(route('web.faqs'), now()->toDateString(), 'weekly', '0.8');
        $add(route('web.posts'), now()->toDateString(), 'daily', '0.8');
        $add(route('web.contact'), now()->toDateString(), 'weekly', '0.9');

        // Dynamic pages from DB
        Service::query()
            ->select(['slug', 'updated_at'])
            ->whereNotNull('slug')
            ->get()
            ->each(fn(Service $service) => $add(route('web.service', ['slug' => $service->slug]), optional($service->updated_at)?->toDateString(), 'weekly', '0.8'));

        ServiceArea::query()
            ->select(['slug', 'updated_at'])
            ->whereNotNull('slug')
            ->get()
            ->each(
                fn(ServiceArea $area) => $add(
                    route('web.service-area', ['slug' => $area->slug]),
                    optional($area->updated_at)?->toDateString(),
                    'weekly',
                    '0.8',
                ),
            );

        Post::query()
            ->select(['slug', 'updated_at'])
            ->whereNotNull('slug')
            ->get()
            ->each(fn(Post $post) => $add(route('web.post', ['slug' => $post->slug]), optional($post->updated_at)?->toDateString(), 'weekly', '0.7'));



        $xml = new \XMLWriter();
        $xml->openMemory();
        ob_clean();
        $xml->startDocument('1.0', 'UTF-8');
        $xml->startElement('urlset');
        $xml->writeAttribute('xmlns', 'http://www.sitemaps.org/schemas/sitemap/0.9');

        foreach (array_values($urls) as $entry) {
            $xml->startElement('url');
            $xml->writeElement('loc', $entry['loc']);
            if (!empty($entry['lastmod'])) $xml->writeElement('lastmod', $entry['lastmod']);
            $xml->writeElement('changefreq', $entry['changefreq']);
            $xml->writeElement('priority', $entry['priority']);
            $xml->endElement();
        }

        $xml->endElement();
        $xml->endDocument();

        return response($xml->outputMemory(), Response::HTTP_OK)
            ->header('Content-Type', 'application/xml; charset=UTF-8');
    }

    public function robots()
    {
        $domain = env('APP_URL');
        $url = str_contains($domain, '://') ? $domain : 'https://' . $domain;
        $content = <<<ROBOTS
User-agent: *
Allow: /

# Sitemap location
Sitemap: {$url}/sitemap.xml

# Disallow admin and auth pages
Disallow: /auth
Disallow: /login
Disallow: /admin
Disallow: /dashboard

# Disallow search and filter pages
Disallow: /search
Disallow: /*?*

# Crawl delay for better server performance
Crawl-delay: 1

# Specific rules for major search engines
User-agent: Googlebot
Allow: /
Crawl-delay: 0.5

User-agent: Bingbot
Allow: /
Crawl-delay: 1

User-agent: Slurp
Allow: /
Crawl-delay: 1
ROBOTS;
        return response($content, Response::HTTP_OK)
            ->header('Content-Type', 'text/plain; charset=UTF-8');
    }
}
