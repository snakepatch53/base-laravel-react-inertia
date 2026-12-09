{{-- Definimos las etiquetas del Head --}}
@section('seo_tags')
    <title>Top Roofing Solutions | Licensed Roofing Contractor New Pensilvania | Our Story</title>
    <meta name="description"
        content="Learn about Top Roofing Solutions - licensed roofing contractor serving New Pensilvania since [year]. Our experienced team, mission, and commitment to quality roofing services.">
    <meta property="og:title" content="About Top Roofing Solutions | Licensed Roofing Contractor New Pensilvania">
    <meta property="og:description"
        content="Discover the Top Roofing Solutions story. Professional roofing services, experienced team, and commitment to excellence in New Pensilvania roofing.">
    <meta name="keywords"
        content="about Top Roofing Solutions, roofing contractor New Pensilvania, licensed roofer Pensilvania, roofing company history, professional roofing team">
    <link rel="canonical" href="{{ route('web.about') }}">
@endsection

{{-- El contenido del Body para el Bot --}}
<main itemscope itemtype="https://schema.org/LocalBusiness">
    {{-- Hero Section --}}
    <header>
        <h1 itemprop="name">About Top Roofing Solutions</h1>
        <p itemprop="description">Top Roofing Solutions is a trusted, licensed roofing contractor serving
            New Pensilvania with professional roofing services. Our experienced team is committed to delivering
            exceptional
            quality and customer satisfaction on every project.</p>

        <nav aria-label="Breadcrumb">
            <ol>
                <li><a href="{{ route('web.home') }}">Home</a></li>
                <li>About</li>
            </ol>
        </nav>
    </header>

    {{-- Site Navigation --}}
    @include('seo.partials.navigation')

    {{-- Company Overview --}}
    <section>
        <h2>Our Company</h2>
        <p>Top Roofing Solutions was founded in 2014 with a simple mission: to provide New Pensilvania
            homeowners with honest, professional, and high-quality home renovation services. What started as a small
            roofing company has grown into a full-service home improvement contractor serving thousands of satisfied
            customers throughout the state.</p>

        <p>Our founder, Luis Morocho, recognized that homeowners deserved better than the typical contractor experience.
            They wanted transparent pricing, reliable timelines, quality craftsmanship, and respectful service. These
            principles became the foundation of our company and continue to guide every project we undertake.</p>
        <p>Today,Top Roofing Solutions specializes in roofing, siding, windows, doors, gutters, decks,
            and complete interior remodeling. Our team of licensed and insured professionals brings decades of combined
            experience to every project, ensuring superior results that stand the test of time.</p>
        <p>We're proud to have completed over 500 residential renovation projects across New Pensilvania, maintaining an
            A+
            rating with the Better Business Bureau and earning numerous industry certifications. But our greatest
            achievement is the trust we've built with our customers - evidenced by the many referrals and repeat
            business we receive..</p>
    </section>




    {{-- Mission & Values --}}
    <section>


        <div>
            <h3>Our Core Values</h3>
            <ul>
                <li><strong>Quality Craftsmanship:</strong> We use only premium materials and employ skilled
                    professionals to ensure every project meets the highest standards of quality and durability.</li>
                <li><strong>Customer First:</strong> Your satisfaction is our priority. We maintain open communication,
                    respect your property, and work diligently to exceed your expectations on every project.</li>
                <li><strong>Professional Excellence:</strong> Our team consists of licensed, insured, and certified
                    contractors with extensive training in the latest home improvement techniques and technologies.</li>
                <li><strong>Continuous Improvement:</strong> We stay current with industry trends, building codes, and
                    innovative solutions to provide you with the most effective and efficient renovation services.</li>

            </ul>
        </div>
    </section>

    {{-- Company Milestones --}}
    {{-- @if (isset($milestones) && $milestones->count() > 0)
        <section>
            <h2>Our Journey & Milestones</h2>
            <ul>
                @foreach ($milestones as $milestone)
                    <li>
                        <h3>{{ $milestone->year ?? $milestone->date }}</h3>
                        <p><strong>{{ $milestone->title }}</strong></p>
                        @if ($milestone->description)
                            <p>{{ $milestone->description }}</p>
                        @endif
                    </li>
                @endforeach
            </ul>
        </section>
    @endif --}






    {{-- Certifications & Credentials --}}
    <h2>Licenses & Certifications</h2>

    <section>
        <ul>
            <li>Licensed General Contractor - State of Pensilvania</li>
            <li>Fully Insured with General Liability and Workers' Compensation</li>
            <li>BBB A+ Accredited Business</li>
            <li>James Hardie Preferred Contractor</li>
            <li>OSHA Safety Certified</li>
            <li>Fully Insured - General Liability & Workers Compensation</li>
            <li>CertainTeed SELECT ShingleMaster Certified</li>
            <li>GAF Master Elite Roofing Contractor</li>
            <li>Lead-Safe Certified Firm - EPA</li>

        </ul>
    </section>


    <section>
        <h1>What our customers say</h1>
        @if (isset($testimonials) && $testimonials->count() > 0)
            <ul>
                @foreach ($testimonials as $testimonial)
                    <li>
                        <p><strong>{{ $testimonial->customer_name }}</strong> - {{ $testimonial->location }}</p>
                        <p>"{{ $testimonial->feedback }}"</p>
                    </li>
                @endforeach
            </ul>
        @endif
    </section>

    {{-- Contact Information --}}
    @include('seo.partials.contact-info')

    {{-- Additional SEO Content --}}
    <section>
        <h2>Ready to Work with New Pensilvania Trusted Roofing Contractor?</h2>
        <p>When you choose Top Roofing Solutions, you are choosing a roofing contractor with a proven
            track record of excellence in New Pensilvania. Our commitment to quality, integrity, and customer
            satisfaction
            sets us apart in the roofing industry.</p>

        <p>Whether you need emergency repairs, a complete roof replacement, or consultation on a new construction
            project, our experienced team is ready to provide the professional service you deserve. Contact us today to
            learn more about how we can help protect and enhance your property.</p>
    </section>
</main>
