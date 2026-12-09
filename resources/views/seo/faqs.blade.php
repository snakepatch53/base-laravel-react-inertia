{{-- Definimos las etiquetas del Head --}}
@section('seo_tags')
    <title>Roofing FAQs | Common Questions About Roofing Services | Top Roofing Solutions</title>
    <meta name="description"
        content="Find answers to common roofing questions. Professional roofing contractor in Pensilvania answers FAQs about roof repair, replacement, and maintenance services.">
    <meta property="og:title" content="Roofing FAQs | Top Roofing Solutions Pensilvania">
    <meta property="og:title" content="Roofing FAQs | Top Roofing Solutions Pensilvania">
    <meta property="og:description"
        content="Find answers to common roofing questions. Professional roofing contractor in Pensilvania answers FAQs about roof repair, replacement, and maintenance services.">
    <meta name="keywords"
        content="roofing FAQs, roofing questions, roof repair cost, roofing contractor questions, Pensilvania roofing FAQ">
    <link rel="canonical" href="{{ route('web.faqs') }}">

    <meta property="og:description"
        content="Get answers to frequently asked questions about roofing services, materials, costs, and maintenance from New Jersey's trusted roofing experts.">
    <meta name="keywords"
        content="roofing FAQs, roofing questions, roof repair cost, roofing contractor questions, New Jersey roofing FAQ">
    <link rel="canonical" href="{{ route('web.faqs') }}">
@endsection

{{-- El contenido del Body para el Bot --}}
<main itemscope itemtype="https://schema.org/FAQPage">
    {{-- Hero Section --}}
    <header>
        <h1>Frequently Asked Questions About Roofing Services</h1>
        <p>Top Roofing Solutions answers the most common questions about roofing services in Pensilvania.
            Find helpful
            information about roof installations, replacement, materials, costs, and maintenance.</p>

        <nav aria-label="Breadcrumb">
            <ol>
                <li><a href="{{ route('web.home') }}">Home</a></li>
                <li>FAQs</li>
            </ol>
        </nav>
    </header>

    {{-- Site Navigation --}}
    @include('seo.partials.navigation')

    {{-- Service-Specific FAQs --}}
    @if (isset($allServices) && $allServices->filter(fn($s) => $s->faqs && count($s->faqs) > 0)->count() > 0)
        @foreach ($allServices->filter(fn($s) => $s->faqs && count($s->faqs) > 0) as $service)
            <section>
                <h2>{{ $service->name }} FAQs</h2>
                @foreach ($service->faqs as $faq)
                    <div itemscope itemtype="https://schema.org/Question">
                        <h3 itemprop="name">{{ $faq['question'] }}</h3>
                        <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
                            <div itemprop="text">{{ $faq['answer'] }}</div>
                        </div>
                    </div>
                @endforeach
            </section>
        @endforeach
    @endif

    {{-- General Roofing FAQs --}}
    <section>
        <h2>Expert Home Improvement FAQ</h2>

        <!-- Question 1: Roof & Siding Health -->
        <div itemscope itemtype="https://schema.org/Question">
            <h3 itemprop="name">How do I know if my home needs new roofing or siding?</h3>
            <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
                <div itemprop="text">
                    Key warning signs include visible leaks, missing shingles, cracked or warping siding boards, and a
                    sudden increase in energy bills. If your roof is over 20 years old or your siding shows mold and
                    moisture damage, it's time for an upgrade. We offer free professional inspections in Pensilvania to
                    evaluate your home's exterior.
                </div>
            </div>
        </div>

        <!-- Question 2: Project Timelines -->
        <div itemscope itemtype="https://schema.org/Question">
            <h3 itemprop="name">How long does a typical exterior renovation take?</h3>
            <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
                <div itemprop="text">
                    Most residential roofing or siding replacements take 1-3 days. Deck installations or complex gutter
                    systems may vary based on design and materials. We provide a detailed project timeline during your
                    estimate to ensure minimal disruption to your daily routine.
                </div>
            </div>
        </div>

        <!-- Question 3: Recommended Materials -->
        <div itemscope itemtype="https://schema.org/Question">
            <h3 itemprop="name">Which materials are best for the Pensilvania climate?</h3>
            <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
                <div itemprop="text">
                    For the Tri-State area's harsh winters and humid summers, we recommend high-grade asphalt shingles
                    for roofing, vinyl or fiber cement for siding, and seamless aluminum for gutters. For decks,
                    pressure-treated wood or composite materials offer the best durability against snow and rain.
                </div>
            </div>
        </div>

        <!-- Question 4: Emergency Support -->
        <div itemscope itemtype="https://schema.org/Question">
            <h3 itemprop="name">Do you offer emergency repairs for storm damage?</h3>
            <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
                <div itemprop="text">
                    Yes, Michael’s Renovation provides 24/7 emergency services. Whether it's a severe roof leak, fallen
                    gutters, or storm-damaged siding, our team responds quickly to secure your property and prevent
                    further water damage.
                </div>
            </div>
        </div>

        <!-- Question 5: Licensing & Trust -->
        <div itemscope itemtype="https://schema.org/Question">
            <h3 itemprop="name">Are you a licensed and insured contractor in New Jersey?</h3>
            <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
                <div itemprop="text">
                    Absolutely. Michael’s Renovation is fully licensed and carries comprehensive general liability and
                    workers' compensation insurance. We prioritize safety and professionalism on every job site, from
                    small gutter repairs to full deck constructions.
                </div>
            </div>
        </div>

        <!-- Question 6: Warranties -->
        <div itemscope itemtype="https://schema.org/Question">
            <h3 itemprop="name">What kind of warranties do you provide on labor and materials?</h3>
            <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
                <div itemprop="text">
                    We back our work with solid workmanship warranties in addition to the standard manufacturer
                    warranties on materials like GAF shingles or high-end siding. We ensure your investment in your
                    roof, deck, or siding is protected for years to come.
                </div>
            </div>
        </div>

        <!-- Question 7: Insurance Assistance -->
        <div itemscope itemtype="https://schema.org/Question">
            <h3 itemprop="name">Can you help me navigate my insurance claim?</h3>
            <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
                <div itemprop="text">
                    Yes. We have extensive experience working with insurance adjusters for roofing and siding claims. We
                    provide the necessary documentation, photos, and detailed estimates required to help you get the
                    coverage you deserve after storm or hail damage.
                </div>
            </div>
        </div>

        <!-- Question 8: Service Areas -->
        <div itemscope itemtype="https://schema.org/Question">
            <h3 itemprop="name">Which areas do you serve?</h3>
            <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
                <div itemprop="text">
                    We proudly serve residential and commercial clients in Irvington, Newark, Union, Elizabeth, and
                    throughout Northern New Jersey and parts of New York. Contact us to see if we are available in your
                    specific zip code.
                </div>
            </div>
        </div>

        <!-- Question 9: Gutter & Deck Maintenance -->
        <div itemscope itemtype="https://schema.org/Question">
            <h3 itemprop="name">How often should I clean my gutters or maintain my deck?</h3>
            <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
                <div itemprop="text">
                    Gutters should be cleaned at least twice a year (spring and fall) to prevent roof and foundation
                    damage. Decks should be inspected annually and resealed every 2-3 years to maintain structural
                    integrity and wood health.
                </div>
            </div>
        </div>
    </section>



    {{-- Contact for More Questions --}}
    <section>
        <h2>Still Have Questions?</h2>
        <p>Our team is ready to answer any questions you have about your home renovation project.</p>

        <div itemscope itemtype="https://schema.org/Question">
            <h3 itemprop="name">How can I get a free roofing estimate?</h3>
            <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
                <div itemprop="text">Contact Top Roofing Solutions by phone or email to schedule your
                    free roofing
                    estimate. We'll arrange a convenient time to assess your roofing needs and provide a detailed
                    written estimate with no obligation.</div>
            </div>
            <span>call: (412) 722-2008</span>
        </div>
    </section>

    {{-- Contact Information --}}
    @include('seo.partials.contact-info')

    {{-- Additional SEO Content --}}
    <section>
        <h2>Ready to Start Your Project?</h2>
        <p>Contact us today for a free consultation and estimate on your home renovation project</p>


    </section>
</main>
