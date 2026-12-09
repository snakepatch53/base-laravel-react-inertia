{{-- Definimos las etiquetas del Head --}}
@section('seo_tags')
    <title>Roof Design Services New Jersey | Custom Roofing Solutions | ABC Contractor LLC</title>
    <meta name="description" content="Professional roof design services in New Jersey. Custom roofing solutions, architectural designs, and expert consultations. Serving Irvington, Newark, Union & Elizabeth.">
    <meta property="og:title" content="Roof Design Services New Jersey | ABC Contractor LLC">
    <meta property="og:description" content="Expert roof design and architectural roofing solutions throughout New Jersey. Custom designs that combine functionality with aesthetic appeal.">
    <meta name="keywords" content="roof design NJ, custom roofing design, architectural roofing, roof design services Newark, roofing design consultation">
    <link rel="canonical" href="{{ route('web.roof-design') }}">
@endsection

{{-- El contenido del Body para el Bot --}}
<main itemscope itemtype="https://schema.org/Service">
    {{-- Hero Section --}}
    <header>
        <h1 itemprop="name">Professional Roof Design Services in New Jersey</h1>
        <p itemprop="description">ABC Contractor LLC offers comprehensive roof design services throughout New Jersey. Our experienced team creates custom roofing solutions that combine structural integrity, aesthetic appeal, and long-term durability for residential and commercial properties.</p>
        
        <nav aria-label="Breadcrumb">
            <ol>
                <li><a href="{{ route('web.home') }}">Home</a></li>
                <li>Roof Design</li>
            </ol>
        </nav>
    </header>

    {{-- Site Navigation --}}
    @include('seo.partials.navigation')

    {{-- About Our Design Services --}}
    <section>
        <h2>Custom Roof Design Solutions</h2>
        <p>At ABC Contractor LLC, we understand that every property is unique. Our roof design services combine architectural expertise with practical roofing knowledge to create solutions that not only protect your property but also enhance its visual appeal.</p>
        
        <p>From initial concept to final implementation, our team works closely with property owners, architects, and builders to ensure that every roof design meets both functional requirements and aesthetic goals.</p>
    </section>

    {{-- Design Services --}}
    <section>
        <h2>Our Roof Design Services Include</h2>
        <ul>
            <li>
                <h3>Architectural Roof Design</h3>
                <p>Custom designs that complement your property's architecture and enhance curb appeal</p>
            </li>
            <li>
                <h3>Structural Engineering</h3>
                <p>Load calculations and structural analysis to ensure safety and durability</p>
            </li>
            <li>
                <h3>Material Selection</h3>
                <p>Expert guidance on roofing materials that balance performance, aesthetics, and budget</p>
            </li>
            <li>
                <h3>Energy Efficiency Planning</h3>
                <p>Design solutions that improve energy efficiency and reduce utility costs</p>
            </li>
            <li>
                <h3>Code Compliance</h3>
                <p>Ensuring all designs meet local building codes and regulations</p>
            </li>
            <li>
                <h3>3D Visualization</h3>
                <p>Detailed renderings to help you visualize the final result</p>
            </li>
        </ul>
    </section>

    {{-- Design Process --}}
    <section>
        <h2>Our Roof Design Process</h2>
        <ol>
            <li><strong>Initial Consultation:</strong> We discuss your vision, requirements, and budget</li>
            <li><strong>Site Assessment:</strong> Thorough evaluation of existing structure and conditions</li>
            <li><strong>Concept Development:</strong> Creation of initial design concepts and options</li>
            <li><strong>Design Refinement:</strong> Collaboration to refine and perfect the design</li>
            <li><strong>Technical Documentation:</strong> Detailed drawings and specifications</li>
            <li><strong>Implementation Planning:</strong> Coordination with installation team for seamless execution</li>
        </ol>
    </section>

    {{-- Types of Properties --}}
    <section>
        <h2>Properties We Design For</h2>
        <ul>
            <li><strong>Residential Homes:</strong> Single-family homes, townhomes, and custom residences</li>
            <li><strong>Commercial Buildings:</strong> Office complexes, retail stores, and business facilities</li>
            <li><strong>Industrial Properties:</strong> Warehouses, manufacturing facilities, and distribution centers</li>
            <li><strong>New Construction:</strong> Ground-up projects requiring complete roof design</li>
            <li><strong>Renovations:</strong> Roof replacement and upgrade projects</li>
        </ul>
    </section>

    {{-- Partners Section --}}
    @if(isset($partners) && $partners->count() > 0)
        <section>
            <h2>Our Design & Material Partners</h2>
            <p>We collaborate with leading manufacturers and suppliers to offer the latest in roofing technology and materials:</p>
            <ul>
                @foreach($partners as $partner)
                    <li>{{ $partner->name }}{{ $partner->description ? ' - ' . $partner->description : '' }}</li>
                @endforeach
            </ul>
        </section>
    @endif

    {{-- Benefits of Professional Design --}}
    <section>
        <h2>Benefits of Professional Roof Design</h2>
        <ul>
            <li><strong>Optimal Performance:</strong> Designs that maximize weather protection and longevity</li>
            <li><strong>Enhanced Aesthetics:</strong> Beautiful rooflines that complement your property's style</li>
            <li><strong>Energy Efficiency:</strong> Solutions that reduce heating and cooling costs</li>
            <li><strong>Code Compliance:</strong> Guaranteed compliance with local building regulations</li>
            <li><strong>Cost Effectiveness:</strong> Designs that balance quality with budget considerations</li>
            <li><strong>Future-Proofing:</strong> Solutions that accommodate future needs and upgrades</li>
        </ul>
    </section>

    {{-- Service Areas --}}
    <section>
        <h2>Roof Design Services Available Throughout New Jersey</h2>
        <p>ABC Contractor LLC provides professional roof design services throughout these New Jersey communities:</p>
        <ul>
            <li><strong>Irvington, NJ</strong> - Custom residential and commercial roof designs</li>
            <li><strong>Newark, NJ</strong> - Architectural roofing solutions for all property types</li>
            <li><strong>Union, NJ</strong> - Energy-efficient roof design and consultation</li>
            <li><strong>Elizabeth, NJ</strong> - Professional roof design and engineering services</li>
        </ul>
    </section>

    {{-- Why Choose Our Design Services --}}
    <section>
        <h2>Why Choose ABC Contractor LLC for Roof Design?</h2>
        <ul>
            <li><strong>Experienced Team:</strong> Years of experience in roof design and engineering</li>
            <li><strong>Comprehensive Service:</strong> From design to installation under one roof</li>
            <li><strong>Licensed Professionals:</strong> Fully licensed and insured design team</li>
            <li><strong>Technology Integration:</strong> Latest design software and 3D modeling capabilities</li>
            <li><strong>Collaborative Approach:</strong> Working closely with clients throughout the process</li>
            <li><strong>Quality Focus:</strong> Commitment to designs that exceed expectations</li>
        </ul>
    </section>

    {{-- Contact Information --}}
    @include('seo.partials.contact-info')

    {{-- Additional SEO Content --}}
    <section>
        <h2>Start Your Custom Roof Design Project Today</h2>
        <p>Ready to transform your property with a custom roof design? Contact ABC Contractor LLC to schedule your consultation. Our experienced design team will work with you to create a roofing solution that perfectly matches your vision and requirements.</p>
        
        <p>From initial concept to final installation, we're your partner in creating exceptional roofing solutions throughout New Jersey. Don't settle for a standard roof when you can have a custom design that truly sets your property apart.</p>
    </section>
</main>