{{-- Definimos las etiquetas del Head para Service Areas --}}
@section('seo_tags')
    <title>Service Areas in PA | Roofing, Siding & Remodeling | Top Roofing Solutions</title>
    <meta name="description"
        content="Top Roofing Solutions proudly serves Allegheny, Westmoreland, Fayette and Washington counties, and surrounding PA areas. Professional roofing, siding, deck installation, and bathroom remodeling near you.">

    {{-- Open Graph para Redes Sociales --}}
    <meta property="og:title" content="Our PA Service Areas | Top Roofing Solutions">
    <meta property="og:description"
        content="Expert home improvement services across Pennsylvania. We bring quality roofing, siding, and deck construction to your local community.">
    <meta property="og:image" content="{{ asset('path-to-your-local-area-map-or-work-image.jpg') }}">

    {{-- Keywords Geográficas --}}
    <meta name="keywords"
        content="roofing Westwood NJ, siding installation Allegheny PA, deck builders Westmoreland PA, bathroom remodeling Fayette PA, local roofing contractor Washington PA, home improvement service areas">

    <link rel="canonical" href="{{ route('web.service-areas') }}">
@endsection

{{-- El contenido del Body para el Bot --}}
<main itemscope itemtype="https://schema.org/LocalBusiness">
    {{-- Hero Section --}}
    <header>
        <h1 itemprop="name">Professional Services in Pennsylvania</h1>
        <p itemprop="description">
            {{ $serviceArea->description ?? 'Top Roofing Solutions provides comprehensive roofing services in ' . ($serviceArea->title ?? 'Pennsylvania') . '. Our licensed team offers expert roof repair, replacement, and emergency services for residential and commercial properties.' }}
        </p>

        <nav aria-label="Breadcrumb">
            <ol>
                <li><a href="{{ route('web.home') }}">Home</a></li>
                <li><a href="{{ route('web.services') }}">Services</a></li>
                <li>{{ $serviceArea->title ?? 'Service Area' }}</li>
            </ol>
        </nav>
    </header>

    {{-- Site Navigation --}}
    @include('seo.partials.navigation')

    {{-- Service Area Overview --}}
    <section>
        <h2>Cities We serve</h2>
        {{-- aqui vamos a hacer un for each para imprimir las ciudades que tenemos en la base de datos, cada una con un link a su pagina de servicio --}}
        <ul>
            @foreach ($serviceAreas as $area)
                <h2>{{ $area->title }}</h2>
                <p>{{ $area->description ?? 'Learn more about our services in ' . $area->title }}</p>
                <a href="{{ route('web.service-area', $area->slug) }}">Explore Services in {{ $area->title }}</a>
                <a href="tel:(412) 722-2008">Call us for roofing services in {{ $area->title }}</a>
            @endforeach
        </ul>

    </section>
    {{-- Why Choose Us --}}
    <section>
        <h2>Why Choose Top Roofing Solutions?</h2>
        <ul>
            <li><strong>Licensed & Insured:</strong> Fully licensed roofing contractor in Pennsylvania</li>
            <li><strong>Quality Materials:</strong> We only use premium roofing materials from trusted suppliers</li>
            <li><strong>Extended Warranties:</strong> We stand behind our work with solid guarantees</li>
            <li><strong>Certified Team:</strong> Professional and trained roofing technicians</li>
            <li><strong>Competitive Pricing:</strong> Fair and transparent pricing for all services</li>
            <li><strong>Emergency Service:</strong> 24/7 emergency roofing services available</li>
        </ul>
    </section>

    {{-- Customer Testimonials Section --}}
    <section>
        <h2>What {{ $serviceArea->title ?? 'Local' }} Customers Say</h2>
        <p>Top Roofing Solutions has earned the trust of property owners throughout
            {{ $serviceArea->title ?? 'the area' }}
            through consistent quality work and exceptional customer service.</p>
        <blockquote>
            <p>"Professional service, quality work, and fair pricing. Top Roofing Solutions exceeded our
                expectations on
                our roof replacement project."</p>
            <cite>- {{ $serviceArea->title ?? 'Local' }} Homeowner</cite>
        </blockquote>
    </section>

    <section>
        <h2>Emergency Services Available
        </h2>
        <p>
            Need immediate assistance with roof leaks, storm damage, or other urgent home repairs? We offer same-day
            emergency services throughout our service area.
        </p>
        <a href="tel:(412) 722-2008">(412) 722-2008</a>
    </section>


    {{-- Contact Information --}}
    @include('seo.partials.contact-info')

    {{-- Additional SEO Content --}}
    <section>
        <h2>Contact Your Local {{ $serviceArea->title ?? 'Area' }} Roofing Experts</h2>
        <p>When you need professional roofing services in {{ $serviceArea->title ?? 'your area' }}, Top Roofing
            Solutions
            is your trusted local partner. Our commitment to quality workmanship and customer satisfaction has made us
            the preferred choice for roofing projects throughout the region.</p>

        <p>Contact us today for a free consultation and estimate. Whether you need emergency repairs, routine
            maintenance, or a complete roof replacement, our experienced team is ready to provide the professional
            service you deserve.</p>
    </section>
</main>
