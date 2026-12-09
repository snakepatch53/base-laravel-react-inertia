{{-- Definimos las etiquetas del Head --}}
@section('seo_tags')
    <title>Roofing Gallery & Portfolio | Top Roofing Solutions | Pensilvania Roofing, Windows, siding,
        gutter, deck Projects</title>
    <meta name="description"
        content="View our roofing gallery showcasing completed projects throughout Pensilvania. Quality workmanship in New Jersey. Licensed roofing contractor.">
    <meta property="og:title" content="Roofing Gallery & Portfolio | Top Roofing Solutions | Pensilvania Roofing Projects">
    <meta property="og:description"
        content="Browse our portfolio of roofing projects in Pensilvania. See the quality craftsmanship and professional installations by Top Roofing Solutions.">
    <meta name="keywords"
        content="roofing gallery NJ, roofing portfolio, roofing projects Whashington, roof installation gallery, Pensilvania roofer portfolio">
    <link rel="canonical" href="{{ route('web.gallery') }}">
@endsection

{{-- El contenido del Body para el Bot --}}
<main itemscope itemtype="https://schema.org/ImageGallery">
    {{-- Hero Section --}}
    <header>
        <h1 itemprop="name">Roofing Gallery & Portfolio</h1>
        <p itemprop="description">Explore our extensive gallery of completed roofing projects throughout Pensilvania.
            See
            firsthand the quality workmanship and professional installations that make Top Roofing Solutions the trusted
            choice for residential and commercial roofing.</p>

        <nav aria-label="Breadcrumb">
            <ol>
                <li><a href="{{ route('web.home') }}">Home</a></li>
                <li>Gallery</li>
            </ol>
        </nav>
    </header>

    {{-- Site Navigation --}}
    @include('seo.partials.navigation')

    {{-- Gallery Introduction --}}
    <section>
        <h2>Our Roofing Work Throughout Pensilvania</h2>
        <p>Top Roofing Solutions takes pride in delivering exceptional roofing solutions across Pensilvania. Our gallery
            showcases a variety of projects, from residential roof installations to commercial roofing systems,
            demonstrating our commitment to quality and attention to detail.</p>

        <p>Each project represents our dedication to using premium materials, employing skilled craftsmen, and ensuring
            customer satisfaction. Browse through our completed works to see the difference professional roofing makes.
        </p>
    </section>

    {{-- Service Images Gallery --}}
    @if (isset($allServices) && $allServices->whereNotNull('image')->count() > 0)
        <section>
            <h2>Our Professional Roofing Services Gallery</h2>
            <p>See examples of our professional roofing work across different service categories:</p>

            @foreach ($allServices->whereNotNull('image') as $service)
                <div itemscope itemtype="https://schema.org/ImageObject">
                    <h3>{{ $service->name }}</h3>
                    @if ($service->image)
                        <img style="max-width: 300px; width:100%;" itemprop="contentUrl"
                            src="{{ $service->image->url }}"
                            alt="{{ $service->name }} - Professional roofing services by Michael's Renovation Improvement Inc in New Jersey"
                            loading="lazy">
                    @endif
                    @if ($service->description)
                        <p itemprop="caption">{{ $service->description }}</p>
                    @endif

                    {{-- Sub-services with images --}}
                    {{-- @if ($service->sub_services && $service->sub_services->whereNotNull('image')->count() > 0)
                        <div>
                            <h4>{{ $service->name }} Specialties:</h4>
                            @foreach ($service->sub_services->whereNotNull('image') as $subService)
                                <div itemscope itemtype="https://schema.org/ImageObject">
                                    <h5>{{ $subService->name }}</h5>
                                    @if ($subService->image)
                                        <img style="max-width: 300px; width:100%;" itemprop="contentUrl"
                                            src="{{ $subService->image->url }}"
                                            alt="{{ $subService->name }} - {{ $service->name }} services in New Jersey"
                                            loading="lazy">
                                    @endif
                                    @if ($subService->description)
                                        <p itemprop="caption">{{ $subService->description }}</p>
                                    @endif
                                </div>
                            @endforeach
                        </div>
                    @endif --}}
                </div>
            @endforeach
        </section>
    @endif

    {{-- Project Categories --}}
    <section>
        <h2>Our Core Specialized Projects</h2>
        <p>At Michael’s Renovation, we transform your home's exterior and interior with expert craftsmanship and
            high-quality materials.</p>

        <ul>
            <li>
                <h3>Professional Roofing Installation</h3>
                <p>From asphalt shingles to metal roofing, we provide complete installation and replacement for
                    single-family homes, townhomes, and multi-unit residential properties, ensuring long-lasting
                    protection.</p>
            </li>
            <li>
                <h3>Professional Roofing Repair</h3>
                <p>From minor leaks to major damage, our team provides comprehensive repair services to restore your
                    roof's integrity and extend its lifespan.</p>
            </li>
            <li>
                <h3>Premium Siding Installations</h3>
                <p>Enhance your home's curb appeal and energy efficiency. We install durable vinyl, fiber cement, and
                    wood siding for residential and commercial facilities throughout Pensilvania.</p>
            </li>
            <li>
                <h3>Custom Deck Installation</h3>
                <p>Expand your living space with a beautiful, custom-built deck. We specialize in pressure-treated wood
                    and low-maintenance composite materials designed to withstand the Tri-State climate.</p>
            </li>

            <li>
                <h3>Gutter & Downspout Systems</h3>
                <p>Protect your foundation with seamless gutter installations. We provide custom-fit systems and leaf
                    protection to keep your home safe from water damage year-round.</p>
            </li>
            <li>
                <h3>Storm Damage & Emergency Repairs</h3>
                <p>Quick response for urgent roof leaks, siding damage, or gutter failure caused by severe weather,
                    ensuring your property is secured and restored efficiently.</p>
            </li>
        </ul>
    </section>


    {{-- Why Our Work Stands Out --}}
    <section>
        <h2>What Sets Our Roofing Work Apart</h2>
        <p>When you view our gallery, you'll notice the attention to detail and craftsmanship that distinguishes
            Michael's Renovation Improvement Inc from other roofing companies in New Jersey. Our commitment to
            excellence is evident in every project we complete.</p>

        <p>From proper preparation and installation techniques to final cleanup and inspection, we maintain the highest
            standards throughout the entire roofing process. This dedication to quality has earned us a reputation as
            one of New Jersey's most trusted roofing contractors.</p>
    </section>

    {{-- Contact Information --}}
    @include('seo.partials.contact-info')

    {{-- Additional SEO Content --}}
    <section>
        <h2>Start Your Transformation Today</h2>
        <p>Ready to transform your home like these projects? Contact us for a free estimate.</p>
    </section>
</main>
