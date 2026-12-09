{{-- Definimos las etiquetas del Head --}}
@section('seo_tags')
    <title>{{ $service->name }} Services in Pennsylvania | Top Roofing Solutions</title>
    <meta name="description"
        content="{{ $service->description ?? $service->name . ' services in Pennsylvania. Professional roofing contractor serving Allegheny, Westmoreland, Fayette & Washington with expert ' . strtolower($service->name) . ' solutions.' }}">
    <meta property="og:title" content="{{ $service->name }} Services | Top Roofing Solutions">
    <meta property="og:description"
        content="{{ Str::limit($service->description ?? 'Expert ' . $service->name . ' services throughout Pennsylvania with quality materials and professional installation.', 160) }}">
    <meta name="keywords"
        content="{{ strtolower($service->name) }} PA, {{ strtolower($service->name) }} contractor, {{ strtolower($service->name) }} Westmoreland, {{ strtolower($service->name) }} Allegheny, {{ strtolower($service->name) }} Fayette, {{ strtolower($service->name) }} Washington, roofing services Pennsylvania">
    <link rel="canonical" href="{{ route('web.service', $service->slug) }}">
@endsection

{{-- El contenido del Body para el Bot --}}
<main itemscope itemtype="https://schema.org/Service">
    {{-- Hero Section --}}
    <header>
        <h1 itemprop="name">{{ $service->name }} Services in Pennsylvania</h1>
        <p itemprop="description">
            {{ $service->description ?? 'Professional ' . $service->name . ' services throughout Pennsylvania. Top Roofing Solutions provides expert solutions with quality materials and guaranteed workmanship.' }}
        </p>

        <nav aria-label="Breadcrumb">
            <ol>
                <li><a href="{{ route('web.home') }}">Home</a></li>
                <li><a href="{{ route('web.services') }}">Services</a></li>
                @if ($service->parent_service_id && $service->parent_service)
                    <li><a
                            href="{{ route('web.service', $service->parent_service->slug) }}">{{ $service->parent_service->name }}</a>
                    </li>
                @endif
                <li>{{ $service->name }}</li>
            </ol>
        </nav>
    </header>

    {{-- Site Navigation --}}
    @include('seo.partials.navigation')

    {{-- Main Service Content --}}
    <section>
        <h2>About Our {{ $service->name }} Services</h2>

        @if ($service->page)
            {{-- Render the service page content (markdown) as HTML for SEO --}}
            <div itemprop="serviceOutput">
                {!! $service->page !!}
            </div>
        @else
            <p>Top Roofing Solutions specializes in professional {{ $service->name }} services throughout
                Pennsylvania. Our
                experienced team provides high-quality solutions for residential and commercial properties in
                Pittsburgh,
                Allegheny, Westmoreland, Fayette, and surrounding areas.</p>

            <p>We use only premium materials and proven techniques to ensure lasting results. Every
                {{ $service->name }} project is backed by our comprehensive warranty and commitment to customer
                satisfaction.</p>
        @endif

        {{-- Service Details --}}
        @if ($service->image)
            <div>
                <h3>Professional {{ $service->name }} Solutions</h3>
                <p>Our {{ $service->name }} services are designed to meet the unique needs of each property. We provide
                    detailed assessments, quality materials, and expert installation.</p>
            </div>
        @endif
    </section>

    {{-- Sub-Services Section --}}
    {{-- @if ($service->sub_services && $service->sub_services->count() > 0)
        <section>
            <h2>{{ $service->name }} Specialties</h2>
            <p>Our {{ $service->name }} services include the following specialties:</p>
            <ul>
                @foreach ($service->sub_services as $subService)
                    <li>
                        <h3><a href="{{ route('web.service', $subService->slug) }}"
                                itemprop="serviceType">{{ $subService->name }}</a></h3>
                        @if ($subService->description)
                            <p>{{ $subService->description }}</p>
                        @endif
                    </li>
                @endforeach
            </ul>
        </section>
    @endif --}}

    {{-- Related Services Section --}}
    @if ($service->parent_service_id && $service->parent_service && $service->parent_service->sub_services)
        <section>
            <h2>Related {{ $service->parent_service->name }} Services</h2>
            <p>In addition to {{ $service->name }}, we also provide these related services:</p>
            <ul>
                @foreach ($service->parent_service->sub_services as $relatedService)
                    @if ($relatedService->id !== $service->id)
                        <li>
                            <a
                                href="{{ route('web.service', $relatedService->slug) }}">{{ $relatedService->name }}</a>
                            @if ($relatedService->description)
                                - {{ Str::limit($relatedService->description, 100) }}
                            @endif
                        </li>
                    @endif
                @endforeach
            </ul>
        </section>
    @elseif(!$service->parent_service_id && isset($parentServices))
        <section>
            <h2>Our Complete Range of Services</h2>
            <p>Along with {{ $service->name }}, Top Roofing Solutions provides a full range of
                professional roofing
                services:</p>
            <ul>
                @foreach ($parentServices as $parentService)
                    @if ($parentService->id !== $service->id)
                        <li>
                            <a href="{{ route('web.service', $parentService->slug) }}">{{ $parentService->name }}</a>
                            @if ($parentService->description)
                                - {{ Str::limit($parentService->description, 100) }}
                            @endif
                        </li>
                    @endif
                @endforeach
            </ul>
        </section>
    @endif

    {{-- FAQs Section --}}
    @if ($service->faqs && count($service->faqs) > 0)
        <section>
            <h2>Frequently Asked Questions About {{ $service->name }}</h2>
            @foreach ($service->faqs as $faq)
                <div itemscope itemtype="https://schema.org/Question">
                    <h3 itemprop="name">{{ $faq['question'] }}</h3>
                    <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
                        <div itemprop="text">{{ $faq['answer'] }}</div>
                    </div>
                </div>
            @endforeach
        </section>
    @endif
    {{-- process section --}}
    <section>
        <h2>Our Simple 4-Step Process</h2>
        <span>From initial consultation to project completion - we make home renovation easy</span>
        <div>
            <h3>Free estimate</h3>
            <span>On-site or virtual estimate within 24 hours. Photo report, line-item quote, no obligation.</span>
        </div>
        <div>
            <h3>Sign & schedule</h3>
            <span>Approve the quote and we lock your install date. Most projects start within 1 – 2 weeks.

            </span>
        </div>
        <div>
            <h3>We build</h3>
            <span>Our in-house crew arrives on time, every day. Daily progress photos texted to you.</span>
        </div>
        <div>
            <h3>Warranty & sign-off</h3>
            <span>Final walk-through, jobsite cleanup, and your labour & material warranties in hand.</span>
        </div>
    </section>

    {{-- Contact Section --}}
    @include('seo.partials.contact-info')

    {{-- Additional SEO Content --}}
    <section>
        <h2>Professional {{ $service->name }} You Can Trust</h2>
        <p>When you need reliable {{ $service->name }} services in Pennsylvania, choose Top Roofing Solutions. Our team
            brings years of specialized experience and a commitment to quality that sets us apart from other
            contractors.</p>

        <p>We understand that every {{ $service->name }} project is unique, which is why we take the time to assess
            your specific needs and provide customized solutions. From the initial consultation to project completion,
            you can count on us for professional service and exceptional results.</p>

        <p>Don't trust your {{ $service->name }} needs to just anyone. Contact Top Roofing Solutions today and discover
            why property owners throughout Pittsburgh, Allegheny, Westmoreland, Fayette, and surrounding Pennsylvania
            communities
            choose us for their {{ $service->name }} services.</p>
    </section>
</main>
