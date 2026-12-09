<?php

namespace App\Http\Controllers\Guest;

use App\Http\Controllers\Controller;
use App\Models\ClaimType;
use App\Models\Milestone;
use App\Models\Partner;
use App\Models\Post;
use App\Models\Project;
use App\Models\Schedule;
use App\Models\Service;
use App\Models\ServiceArea;
use App\Models\Slide;
use App\Models\Social;
use App\Services\Common\InfoFormatService;
use Inertia\Inertia;
use App\Helpers\GeneralHelpers;
use Illuminate\Support\Facades\Schema;

class WebController extends Controller
{
    private function load_common_web_layout($serviceWiths = [])
    {
        [, $info] = InfoFormatService::format();
        $socials = Social::all();
        $schedules = Schedule::all();
        $serviceAreas = ServiceArea::all();
        $columns = array_diff(Schema::getColumnListing((new Post)->getTable()), ['content']);
        $paginate_posts = Post::with(['image'])->select($columns)->latest()->paginate();
        $allServices = Service::with(array_unique(array_merge(['image'], $serviceWiths)))->get();
        $parentServices = $allServices->whereNull('parent_service_id')->values();
        $shareds = compact('info', 'socials', 'schedules', 'serviceAreas', 'allServices', 'parentServices', 'paginate_posts');
        Inertia::share($shareds);
        return $shareds;
    }
    public function home()
    {
        $shareds = $this->load_common_web_layout();
        $slides = Slide::with(['image'])->get();
        $partners = Partner::all();
        $posts = Post::with(['image'])->get();
        $shareds = array_merge($shareds, compact('slides', 'partners', 'posts'));
        return inertia('guest/home', [...$shareds, ...GeneralHelpers::seo('seo.home', $shareds)]);
    }
    public function about()
    {
        $shareds = $this->load_common_web_layout();
        $milestones = Milestone::all();
        $partners = Partner::all();
        $shareds = array_merge($shareds, compact('milestones', 'partners'));
        return inertia('guest/about', [...$shareds, ...GeneralHelpers::seo('seo.about', $shareds)]);
    }
    public function posts()
    {
        $shareds = $this->load_common_web_layout();
        $columns = array_diff(Schema::getColumnListing((new Post)->getTable()), ['content']);
        $posts = Post::with(['image'])->select($columns)->latest()->get();
        $shareds = array_merge($shareds, compact('posts'));
        return inertia('guest/posts', [...$shareds, ...GeneralHelpers::seo('seo.posts', $shareds)]);
    }
    public function post(string $slug)
    {
        $shareds = $this->load_common_web_layout();
        $columns = array_diff(Schema::getColumnListing((new Post)->getTable()), ['content']);
        $posts = Post::with(['image'])->select($columns)->latest()->limit(6)->get();
        $post = Post::with(['image'])->where('slug', $slug)->firstOrFail();
        $shareds = array_merge($shareds, compact('posts', 'post'));
        return inertia('guest/post', [...$shareds, ...GeneralHelpers::seo('seo.post', $shareds)]);
    }
    public function contact()
    {
        $shareds = $this->load_common_web_layout();
        return inertia('guest/contact', [...$shareds, ...GeneralHelpers::seo('seo.contact', $shareds)]);
    }
}
