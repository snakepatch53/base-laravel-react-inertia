{{-- Definimos las etiquetas del Head --}}
@section('seo_tags')
    <title>Professional Roofing Services NJ | siding, gutter system, deck installation, bathroom remodeling | Top Roofing
        Solutions</title>
    <meta name="description"
        content="Comprehensive roofing services in Pennsylvania including roof repair, replacement, installation, and emergency services. Licensed contractor serving Allegheny, Westmoreland, Fayette & Washington counties. Quality workmanship with extended warranties. Contact us for expert roofing solutions near you.">
    <meta property="og:title" content="Professional Roofing Services PA | Top Roofing Solutions">
    <meta property="og:description"
        content="Expert roofing services throughout Pennsylvania. From repairs to complete roof replacement, we provide quality workmanship with extended warranties.">
    <meta name="keywords"
        content="roofing services PA, roof repair Pittsburgh, roof replacement Allegheny, roofing contractor Allegheny, Harrisburg PA roofer, emergency roofing services">
    <link rel="canonical" href="{{ route('web.services') }}">
@endsection

{{-- El contenido del Body para el Bot --}}
<main itemscope itemtype="https://schema.org/LocalBusiness">
    {{-- Hero Section --}}
    <header>
        <h1 itemprop="name">Professional Roofing Services in Pennsylvania</h1>
        <p itemprop="description"> Top Roofing Solutions offers comprehensive roofing services throughout
            Pennsylvania
            including roof repair, replacement, installation, and emergency services in Pittsburgh, Philadelphia,
            Harrisburg, and
            surrounding areas.</p>

        <nav aria-label="Breadcrumb">
            <ol>
                <li><a href="{{ route('web.home') }}">Home</a></li>
                <li>Services</li>
            </ol>
        </nav>
    </header>

    {{-- Site Navigation --}}
    @include('seo.partials.navigation')

    {{-- Services Section --}}
    <section>
        <h2>Our Comprehensive Roofing Services</h2>
        <p> Top Roofing Solutions provides a full range of professional roofing services for residential
            and commercial
            properties throughout Pennsylvania. Our experienced team uses only the highest quality materials and proven
            techniques.</p>

        @if (isset($parentServices) && $parentServices->count() > 0)
            @foreach ($parentServices as $service)
                <article itemscope itemtype="https://schema.org/Service">
                    <h3 itemprop="name">{{ $service->name }}</h3>
                    <p itemprop="description">
                        {{ $service->description ?? 'Professional roofing service with quality materials and expert installation.' }}
                    </p>

                    {{-- @if ($service->sub_services && $service->sub_services->count() > 0)
                        <div>
                            <h4>Service Specialties:</h4>
                            <ul>
                                @foreach ($service->sub_services as $subService)
                                    <li itemprop="serviceType">{{ $subService->name }}</li>
                                @endforeach
                            </ul>
                        </div>
                    @endif --}}

                    @if ($service->faqs && count($service->faqs) > 0)
                        <div>
                            <h4>Frequently Asked Questions about {{ $service->name }}:</h4>
                            @foreach ($service->faqs as $faq)
                                <div itemscope itemtype="https://schema.org/Question">
                                    <h5 itemprop="name">{{ $faq['question'] }}</h5>
                                    <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
                                        <div itemprop="text">{{ $faq['answer'] }}</div>
                                    </div>
                                </div>
                            @endforeach
                        </div>
                    @endif
                </article>
            @endforeach
        @else
            {{-- Default services if no database services --}}
            <article itemscope itemtype="https://schema.org/Service">
                <h3 itemprop="name">Roof Repair Services</h3>
                <p itemprop="description">Expert roof repairs for all types of roofing systems. We handle everything
                    from minor leaks to major storm damage repairs throughout Pennsylvania.</p>
                <ul>
                    <li itemprop="serviceType">Leak Repairs</li>
                    <li itemprop="serviceType">Shingle Replacement</li>
                    <li itemprop="serviceType">Storm Damage Repair</li>
                    <li itemprop="serviceType">Flashing Repairs</li>
                </ul>
            </article>

            <article itemscope itemtype="https://schema.org/Service">
                <h3 itemprop="name">Roof Replacement</h3>
                <p itemprop="description">Complete roof replacement services using premium materials. Our experienced
                    team provides efficient installation with extended warranties for residential and commercial
                    properties.</p>
                <ul>
                    <li itemprop="serviceType">Asphalt Shingle Roofing</li>
                    <li itemprop="serviceType">Metal Roofing Installation</li>
                    <li itemprop="serviceType">Flat Roof Systems</li>
                    <li itemprop="serviceType">Tile Roof Installation</li>
                </ul>
            </article>

            <article itemscope itemtype="https://schema.org/Service">
                <h3 itemprop="name">Emergency Roofing Services</h3>
                <p itemprop="description">24/7 emergency roofing services for urgent repairs. Storm damage, severe
                    leaks, and other roofing emergencies require immediate attention to prevent further property damage.
                </p>
                <ul>
                    <li itemprop="serviceType">Emergency Leak Repair</li>
                    <li itemprop="serviceType">Storm Damage Assessment</li>
                    <li itemprop="serviceType">Temporary Roof Protection</li>
                    <li itemprop="serviceType">Insurance Claim Assistance</li>
                </ul>
            </article>

            <article itemscope itemtype="https://schema.org/Service">
                <h3 itemprop="name">Roof Inspection & Maintenance</h3>
                <p itemprop="description">Regular roof inspections and preventive maintenance help extend the life of
                    your roof and identify potential issues before they become major problems.</p>
                <ul>
                    <li itemprop="serviceType">Annual Roof Inspections</li>
                    <li itemprop="serviceType">Preventive Maintenance</li>
                    <li itemprop="serviceType">Gutter Cleaning & Repair</li>
                    <li itemprop="serviceType">Roof Cleaning Services</li>
                </ul>
            </article>
        @endif
    </section>

    {{-- Service Areas Section --}}
    @if (isset($serviceAreas) && $serviceAreas->count() > 0)
        <section>
            <h2>Areas We Serve in Pennsylvania</h2>
            <p>Our professional roofing services are available throughout the following Pennsylvania communities:</p>
            <ul>
                @foreach ($serviceAreas as $area)
                    <li><strong>{{ $area->name }}</strong> -
                        {{ $area->description ?? 'Complete roofing services available' }}</li>
                @endforeach
            </ul>
        </section>
    @else
        <section>
            <h2>Service Areas in Pennsylvania</h2>
            <p> Top Roofing Solutions proudly serves the following communities with professional roofing
                services:</p>
            <ul>
                <li><strong>Westwood, PA</strong> - Complete roofing repair and replacement services</li>
                <li><strong>Verona, PA</strong> - Emergency roofing and storm damage repair</li>
                <li><strong>North Caldwell, PA</strong> - Residential and commercial roofing services</li>
                <li><strong>Livingston, PA</strong> - Professional roof installation and maintenance</li>
                <li><strong>Wayne, PA</strong> - Professional deck remodeling services</li>
                <li><strong>Clifton, PA</strong> -Professional kitchen remodeling services</li>
            </ul>
        </section>
    @endif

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

    {{-- Service Statistics Section --}}
    <section>
        <h2>Our Track Record</h2>
        <p>Top Roofing Solutions has built a reputation for excellence in the Pennsylvania roofing industry:</p>
        <ul>
            <li>Hundreds of satisfied customers across Pennsylvania</li>
            <li>Years of experience in residential and commercial roofing</li>
            <li>Licensed and insured roofing contractor</li>
            <li>A+ rating with the Better Business Bureau</li>
            <li>Manufacturer-certified installation team</li>
            <li>Comprehensive warranties on all services</li>
        </ul>
    </section>

    {{-- Contact Information Section --}}
    @include('seo.partials.contact-info')

    {{-- Additional SEO Content --}}
    <section>
        <h2>Professional Roofing Services You Can Trust</h2>
        <p>When it comes to protecting your property, don't trust your roof to just anyone. Top Roofing Solutions brings
            years of experience, professional expertise, and a commitment to quality that sets us apart from other
            roofing contractors in Pennsylvania.</p>

        <p>Whether you need emergency roof repair after a storm, want to upgrade to a new energy-efficient roofing
            system, or require routine maintenance to extend your roof's lifespan, our team has the skills and
            experience to get the job done right.</p>

        <p>We understand that roofing work is a significant investment, which is why we're committed to providing
            transparent pricing, detailed estimates, and clear communication throughout every project. From the initial
            inspection to project completion, you can count on Top Roofing Solutions for professional service and
            exceptional results.</p>
    </section>
</main>
