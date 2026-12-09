{{-- Definimos las etiquetas del Head --}}
@section('seo_tags')
    <title>Top Roofing Solutions | Free Roofing Estimates Pensilvania</title>
    <meta name="description"
        content="Contact Top Roofing Solutions for professional roofing services in Pensilvania. Free estimates, emergency repairs, and expert consultation. Serving Allegheny, Westmoreland, Fayette and Washington counties.">
    <meta property="og:title" content="Contact Top Roofing Solutions | Professional Roofing  Pensilvania">
    <meta property="og:description"
        content="Get in touch with  Pensilvania's trusted roofing contractor. Free estimates, professional consultation, and comprehensive roofing services throughout the region.">
    <meta name="keywords"
        content="contact roofing contractor, free roofing estimate NJ, roofing consultation, Top Roofing Solutions contact,  Pensilvania roofer contact">
    <link rel="canonical" href="{{ route('web.contact') }}">
@endsection

{{-- El contenido del Body para el Bot --}}
<main itemscope itemtype="https://schema.org/LocalBusiness">
    {{-- Hero Section --}}
    <header>
        <h1>Contact Top Roofing Solutions</h1>
        <p>Ready to discuss your roofing needs? Contact Top Roofing Solutions for professional roofing,
            siding, gutter, deck installation services throughout Pensilvania. We provide free estimates, expert
            consultation, and comprehensive roofing solutions for residential and commercial properties.</p>

    </header>

    {{-- Site Navigation --}}
    @include('seo.partials.navigation')

    {{-- Contact Information --}}
    <section>
        <h2>Request Free Estimate</h2>
        <p>Top Roofing Solutions is your trusted partner for all roofing needs in Pensilvania. Whether you
            need emergency repairs, routine maintenance, or a complete roof replacement, our experienced team is ready
            to help.</p>

        @include('seo.partials.contact-info')
    </section>

    {{-- vamos a indexar esta informacion  --}}





    {{-- Frequently Asked Questions --}}
    @if (isset($allServices) && $allServices->filter(fn($s) => $s->faqs && count($s->faqs) > 0)->count() > 0)
        <section>
            <h2>Common Questions Before You Call</h2>
            @php $sampleFaqs = array_slice($allServices->filter(fn($s) => $s->faqs && count($s->faqs) > 0)->first()->faqs, 0, 3); @endphp
            @foreach ($sampleFaqs as $faq)
                <div itemscope itemtype="https://schema.org/Question">
                    <h3 itemprop="name">{{ $faq['question'] }}</h3>
                    <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
                        <div itemprop="text">{{ $faq['answer'] }}</div>
                    </div>
                </div>
            @endforeach
            <p><a href="{{ route('web.faqs') }}">View all frequently asked questions</a></p>
        </section>
    @endif


    {{-- Commitment to Service --}}
    <section>
        <h2>Our Commitment to You</h2>
        <p>When you contact Top Roofing Solutions, you're reaching out to Pensilvania's trusted roofing
            professionals. Our commitment to quality service begins with your first contact and continues through
            project completion and beyond.</p>

        <p>We believe in transparent communication, fair pricing, and quality workmanship. Every interaction with our
            team reflects these values, ensuring you receive the professional service you deserve.</p>
    </section>

    {{-- Ready to Start --}}
    <section>
        <h2>Ready to Start Your Roofing Project?</h2>
        <p>Don't wait to address your roofing needs. Whether you're dealing with an emergency, planning a roof
            replacement, or simply need professional advice, Top Roofing Solutions is here to help.</p>

        <p>Contact us today for your free consultation and estimate. Our experienced team is ready to provide the
            professional roofing services that protect your property and exceed your expectations.</p>

        <p><strong>Call now or send us a message – we look forward to hearing from you!</strong></p>
    </section>

    {{-- Additional SEO Content --}}
    <section>
        <h2>Pensilvania's Trusted Roofing Contractor</h2>
        <p>Top Roofing Solutions has built a reputation as one of Pensilvania's most trusted roofing
            contractors through consistent quality work, fair pricing, and exceptional customer service. When you
            contact us, you're reaching out to professionals who understand your roofing needs and have the expertise to
            deliver superior results.</p>

        <p>From the initial phone call to project completion, we maintain the highest standards of professionalism and
            workmanship. Contact us today to experience the Top Roofing Solutions difference.</p>
    </section>
</main>
