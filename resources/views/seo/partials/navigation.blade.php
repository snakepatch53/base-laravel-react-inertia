{{-- Navigation Links for SEO --}}
<nav aria-label="Primary Navigation">
    <ul>
        <li><a href="{{ route('web.home') }}">Home</a></li>
        <li><a href="{{ route('web.services') }}">Services</a></li>
        <li><a href="{{ route('web.gallery') }}">Gallery</a></li>
        <li><a href="{{ route('web.service-areas') }}">Service Areas</a></li>
        <li><a href="{{ route('web.about') }}">About</a></li>
        <li><a href="{{ route('web.faqs') }}">FAQs</a></li>
        <li><a href="{{ route('web.posts') }}">Blog</a></li>
        <li><a href="{{ route('web.contact') }}">Contact</a></li>
    </ul>
</nav>

{{-- Service Areas Quick Links --}}
@if (isset($serviceAreas) && $serviceAreas->count() > 0)
    <nav aria-label="Service Areas">
        <h3>Service Areas</h3>
        <ul>
            @foreach ($serviceAreas as $area)
                <li><a href="{{ route('web.service-area', $area->slug) }}">{{ $area->title }}</a></li>
            @endforeach
        </ul>
    </nav>
@endif

{{-- Main Services Quick Links --}}
@if (isset($parentServices) && $parentServices->count() > 0)
    <nav aria-label="Main Services">
        <h3>Our Services</h3>
        <ul>
            @foreach ($parentServices as $service)
                <li><a href="{{ route('web.service', $service->slug) }}">{{ $service->name }}</a></li>
            @endforeach
        </ul>
    </nav>
@endif
