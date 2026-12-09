<?php

namespace App\Http\Controllers;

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
use App\Services\InfoFormatService;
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
        return inertia('web/home', [...$shareds, ...GeneralHelpers::seo('seo.home', $shareds)]);
    }
    public function services()
    {
        $shareds = $this->load_common_web_layout();
        return inertia('web/services', [...$shareds, ...GeneralHelpers::seo('seo.services', $shareds)]);
    }
    public function service(string $slug)
    {
        $shareds = $this->load_common_web_layout(['parent_service']);
        extract($shareds);
        $service = $allServices->firstWhere('slug', $slug);
        if (!$service) abort(404);
        $shareds = array_merge($shareds, compact('service'));
        return inertia('web/service', [...$shareds, ...GeneralHelpers::seo('seo.service', $shareds)]);
    }
    public function claim_type(string $slug)
    {
        $shareds = $this->load_common_web_layout();
        extract($shareds);
        $claimType = $claimTypes->firstWhere('slug', $slug);
        if (!$claimType) abort(404);
        $shareds = array_merge($shareds, compact('claimType'));
        return inertia('web/claim-type', [...$shareds, ...GeneralHelpers::seo('seo.claim-type', $shareds)]);
    }
    public function service_areas()
    {
        $shareds = $this->load_common_web_layout();
        $serviceAreas = ServiceArea::all();
        $shareds = array_merge($shareds, compact('serviceAreas'));
        return inertia('web/service-areas', [...$shareds, ...GeneralHelpers::seo('seo.service-areas', $shareds)]);
    }
    public function service_area(string $slug)
    {
        $shareds = $this->load_common_web_layout();
        $serviceArea = ServiceArea::firstWhere('slug', $slug);
        if (!$serviceArea) abort(404);
        $shareds = array_merge($shareds, compact('serviceArea'));
        return inertia('web/service-area', [...$shareds, ...GeneralHelpers::seo('seo.service-area', $shareds)]);
    }
    public function gallery()
    {
        $shareds = $this->load_common_web_layout();
        $partners = Partner::all();
        $projects = Project::with(['image_before', 'image_after'])->get();
        $shareds = array_merge($shareds, compact('partners', 'projects'));
        return inertia('web/gallery', [...$shareds, ...GeneralHelpers::seo('seo.gallery', $shareds)]);
    }
    public function faqs()
    {
        $shareds = $this->load_common_web_layout();
        $partners = Partner::all();
        $shareds = array_merge($shareds, compact('partners'));
        return inertia('web/faqs', [...$shareds, ...GeneralHelpers::seo('seo.faqs', $shareds)]);
    }
    public function about()
    {
        $shareds = $this->load_common_web_layout();
        $milestones = Milestone::all();
        $partners = Partner::all();
        $shareds = array_merge($shareds, compact('milestones', 'partners'));
        return inertia('web/about', [...$shareds, ...GeneralHelpers::seo('seo.about', $shareds)]);
    }
    public function posts()
    {
        $shareds = $this->load_common_web_layout();
        $columns = array_diff(Schema::getColumnListing((new Post)->getTable()), ['content']);
        $posts = Post::with(['image'])->select($columns)->latest()->get();
        $shareds = array_merge($shareds, compact('posts'));
        return inertia('web/posts', [...$shareds, ...GeneralHelpers::seo('seo.posts', $shareds)]);
    }
    public function post(string $slug)
    {
        $shareds = $this->load_common_web_layout();
        $columns = array_diff(Schema::getColumnListing((new Post)->getTable()), ['content']);
        $posts = Post::with(['image'])->select($columns)->latest()->limit(6)->get();
        $post = Post::with(['image'])->where('slug', $slug)->firstOrFail();
        $shareds = array_merge($shareds, compact('posts', 'post'));
        return inertia('web/post', [...$shareds, ...GeneralHelpers::seo('seo.post', $shareds)]);
    }
    public function contact()
    {
        $shareds = $this->load_common_web_layout();
        return inertia('web/contact', [...$shareds, ...GeneralHelpers::seo('seo.contact', $shareds)]);
    }
    public function privacy_policy()
    {
        $shareds = $this->load_common_web_layout();
        return inertia('web/privacy-policy', [...$shareds, ...GeneralHelpers::seo('seo.privacy-policy', $shareds)]);
    }
    public function terms_and_conditions()
    {
        $shareds = $this->load_common_web_layout();
        return inertia('web/terms-and-conditions', [...$shareds, ...GeneralHelpers::seo('seo.terms-and-conditions', $shareds)]);
    }
}
