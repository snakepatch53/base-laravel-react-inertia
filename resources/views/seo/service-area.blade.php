{{-- Definimos las etiquetas del Head --}}
@section('seo_tags')
    <title>{{ $serviceArea->title ?? 'Service Area' }} Roofing Services | Top Roofing Solutions</title>
    <meta name="description"
        content="Professional roofing services in {{ $serviceArea->title ?? 'Pensilvania' }}. Licensed contractor providing roof repair, replacement & emergency services. {{ $serviceArea->description ?? 'Quality roofing solutions for residential and commercial properties.' }}">
    <meta property="og:title" content="{{ $serviceArea->title ?? 'Service Area' }} Roofing Services | Top Roofing Solutions">
    <meta property="og:description"
        content="{{ Str::limit($serviceArea->description ?? 'Expert roofing services in ' . ($serviceArea->title ?? 'Pensilvania') . ' with quality materials and professional installation.', 160) }}">
    <meta name="keywords"
        content="roofing {{ strtolower($serviceArea->title ?? 'Pensilvania') }}, roof repair {{ strtolower($serviceArea->title ?? '') }}, roofing contractor {{ strtolower($serviceArea->title ?? '') }}, {{ strtolower($serviceArea->title ?? '') }} roofer">
    <link rel="canonical" href="{{ route('web.service-area', $serviceArea->slug ?? '#') }}">
@endsection

{{-- El contenido del Body para el Bot --}}
<main itemscope itemtype="https://schema.org/LocalBusiness">
    {{-- Hero Section --}}
    <header>
        <h1 itemprop="name">Professional Roofing Services in {{ $serviceArea->title ?? 'Pensilvania' }}</h1>
        <p itemprop="description">
            {{ $serviceArea->description ?? 'Top Roofing Solutions provides comprehensive roofing services in ' . ($serviceArea->title ?? 'Pensilvania') . '. Our licensed team offers expert roof repair, replacement, and emergency services for residential and commercial properties.' }}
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
        <h2>Roofing Services in {{ $serviceArea->title ?? 'Your Area' }}</h2>
        <p>Top Roofing Solutions is proud to serve property owners in
            {{ $serviceArea->title ?? 'this area' }} with
            comprehensive roofing solutions. Our experienced team understands the unique challenges and requirements of
            roofing in this region.</p>

        @if ($serviceArea->description ?? false)
            <p>{{ $serviceArea->description }}</p>
        @endif

        <p>We provide reliable, professional roofing services including emergency repairs, complete roof replacements,
            new construction roofing, and preventive maintenance programs.</p>
    </section>

    {{-- Local Projects --}}
    @if (isset($projectLocations) && $projectLocations->count() > 0)
        <section>
            <h2>Our Projects in {{ $serviceArea->title ?? 'the Area' }}</h2>
            <p>We have successfully completed numerous roofing projects throughout
                {{ $serviceArea->title ?? 'this service area' }}:</p>
            <ul>
                @foreach ($projectLocations as $location)
                    <li>
                        <strong>{{ $location->address }}</strong>{{ $location->latitude . ', ' . $location->longitude }}
                    </li>
                @endforeach
            </ul>
        </section>
    @endif

    {{-- Services Offered --}}
    <section>
        <h2>Our Roofing Services in {{ $serviceArea->title ?? 'Your Area' }}</h2>

        <ul>
            <li>
                <h3>Roofing Installation</h3>
                <p>New-build and replacement installs with full underlayment and ice-and-water shield.</p>
            </li>
            <li>
                <h3>Residential Roofing</h3>
                <p>Asphalt shingle, architectural and designer profiles for single-family homes.</p>
            </li>
            <li>
                <h3>Commercial Roofing</h3>
                <p>Low-slope and flat systems for offices, retail and warehouse properties.</p>
            </li>
            <li>
                <h3>Roof Restoration</h3>
                <p>Bring an aging roof back to spec — sealing, flashing and selective replacement.</p>
            </li>
            <li>
                <h3>Roof Replacement</h3>
                <p>Full tear-off, deck repair, new underlayment and shingles.</p>
            </li>
            <li>
                <h3>Skylight Installation</h3>
                <p>Velux and custom skylights with flashing kits for leak-free integration.</p>
            </li>
            <li>
                <h3>Attic Inspection</h3>
                <p>Ventilation, insulation and moisture audit included with every roof inspection.</p>
            </li>
            <li>
                <h3>Shingles Colors</h3>
                <p>40+ color options across GAF and Owens Corning architectural shingles.</p>
            </li>
        </ul>

        <h2>Roofing Repair</h2>
        <ul>
            <li>
                <h3>Storm Damage</h3>
                <p>Wind, hail and debris damage — documented for your insurance claim.</p>
            </li>
            <li>
                <h3>Wind Damage</h3>
                <p>Lifted shingles, ridge cap repair and re-securing of compromised sections.</p>
            </li>
            <li>
                <h3>Hail Damage</h3>
                <p>Comprehensive hail-strike assessment with drone imagery for adjusters.</p>
            </li>
            <li>
                <h3>Fire Damage</h3>
                <p>Post-fire structural and surface repair, working with restoration teams.</p>
            </li>
            <li>
                <h3>Snow And Ice Damage</h3>
                <p>Ice-dam removal, leak repair, and prevention for Pittsburgh winters.</p>
            </li>
            <li>
                <h3>Tree Damage</h3>
                <p>Fallen-limb damage, deck repair and emergency tarping the same day.</p>
            </li>
            <li>
                <h3>Roof Leak Repair</h3>
                <p>Find-and-fix leak service. Most leaks identified and patched in one visit.</p>
            </li>
            <li>
                <h3>Roof Inspections</h3>
                <p>21-point inspection with photo report — free, no obligation.</p>
            </li>
            <li>
                <h3>Emergency Roof Repair</h3>
                <p>Same-day emergency tarping and protection. Available 7 days a week.</p>
            </li>
            <li>
                <h3>Chimney Repair</h3>
                <p>Flashing, crown sealing and brickwork for masonry and prefab chimneys.</p>
            </li>
        </ul>

        <h2>Rubber Roof</h2>
        <ul>
            <li>
                <h3>EPDM Installation</h3>
                <p>Single-ply EPDM rubber membrane for flat and low-slope applications.</p>
            </li>
            <li>
                <h3>TPO Roofing</h3>
                <p>Energy-efficient white membrane that reflects heat — lowers cooling costs.</p>
            </li>
            <li>
                <h3>Flat Roof Replacement</h3>
                <p>Complete tear-off and new membrane install with full warranty.</p>
            </li>
            <li>
                <h3>Flat Roof Repair</h3>
                <p>Seam repair, puncture patching and ponding-water correction.</p>
            </li>
            <li>
                <h3>Garage / Porch Roofs</h3>
                <p>Specialized rubber install for residential add-ons and detached structures.</p>
            </li>
            <li>
                <h3>Commercial Flat Roofs</h3>
                <p>Large-scale membrane systems for warehouses, retail and offices.</p>
            </li>
        </ul>

        <h2>Our Siding Services in {{ $serviceArea->title ?? 'Your Area' }}</h2>
        <ul>
            <li>
                <h3>Siding Installation</h3>
                <p>New construction and complete tear-off installs with insulated backing.</p>
            </li>
            <li>
                <h3>Siding Replacement</h3>
                <p>Full house re-siding with house-wrap upgrade and trim refresh.</p>
            </li>
            <li>
                <h3>Vinyl Siding</h3>
                <p>Low-maintenance, weather-resistant vinyl in 30+ profiles and colors.</p>
            </li>
            <li>
                <h3>Fiber Cement (Hardie)</h3>
                <p>James Hardie boards — fire-resistant, hail-rated, 30-year finish warranty.</p>
            </li>
            <li>
                <h3>Wood & Cedar Shake</h3>
                <p>Traditional cedar shake and clapboard installs with stain or paint finish.</p>
            </li>
            <li>
                <h3>Common Siding Problems</h3>
                <p>Buckling, cracking, fade and moisture damage — diagnosed and fixed.</p>
            </li>
            <li>
                <h3>Soffit & Fascia Repair</h3>
                <p>Often paired with siding work — see our Gutters service for details.</p>
            </li>
        </ul>

        <h2>Our Window Services in {{ $serviceArea->title ?? 'Your Area' }}</h2>
        <ul>
            <li>
                <h3>Window Installation</h3>
                <p>New-construction and retrofit installs with insulated frames and flashing.</p>
            </li>
            <li>
                <h3>Window Replacement</h3>
                <p>Tear-out and replace existing windows — typically same-day per window.</p>
            </li>
            <li>
                <h3>Double-Hung Windows</h3>
                <p>Classic Pittsburgh-style double-hung in vinyl, wood and clad-wood.</p>
            </li>
            <li>
                <h3>Casement & Awning</h3>
                <p>Side-hinged and top-hinged operable windows for ventilation control.</p>
            </li>
            <li>
                <h3>Sliders & Picture</h3>
                <p>Large fixed and sliding windows for modern light and view.</p>
            </li>
            <li>
                <h3>Custom Shapes</h3>
                <p>Arched, circular and trapezoid custom orders for architectural detail.</p>
            </li>
            <li>
                <h3>Common Window Problems</h3>
                <p>Drafts, condensation, broken seals and stuck sashes — diagnosed free.</p>
            </li>
        </ul>

        <h2>Our Gutters System in {{ $serviceArea->title ?? 'Your Area' }}</h2>
        <ul>
            <li>
                <h3>Seamless Gutter Install</h3>
                <p>On-site formed aluminum and copper gutters in 5" and 6" K-style profiles.</p>
            </li>
            <li>
                <h3>Gutter Repair</h3>
                <p>Pitch correction, hanger repair and joint sealing for existing gutters.</p>
            </li>
            <li>
                <h3>Leaf Guards</h3>
                <p>Micro-mesh and reverse-curve guards — keep gutters clear year-round.</p>
            </li>
            <li>
                <h3>Gutter Cleaning</h3>
                <p>Full debris removal and downspout flush, with photos of the work.</p>
            </li>
            <li>
                <h3>Downspout Repair</h3>
                <p>Replace damaged or clogged downspouts, add splash blocks and extensions.</p>
            </li>
            <li>
                <h3>Soffit Installation</h3>
                <p>Vented and solid soffit panels in vinyl and aluminum, integrated with siding.</p>
            </li>
            <li>
                <h3>Fascia Replacement</h3>
                <p>Wood and aluminum fascia board replacement — paired with gutter rebuilds.</p>
            </li>
        </ul>
    </section>


    {{-- Why Choose Us --}}
    <section>
        <h2>Why Choose Top Roofing Solutions?</h2>
        <ul>
            <li><strong>Licensed & Insured:</strong> Fully licensed roofing contractor in Pensilvania</li>
            <li><strong>Quality Materials:</strong> We only use premium roofing materials from trusted suppliers</li>
            <li><strong>Extended Warranties:</strong> We stand behind our work with solid guarantees</li>
            <li><strong>Certified Team:</strong> Professional and trained roofing technicians</li>
            <li><strong>Competitive Pricing:</strong> Fair and transparent pricing for all services</li>
            <li><strong>Emergency Service:</strong> 24/7 emergency roofing services available</li>
        </ul>
    </section>

    {{-- Weather Considerations --}}
    <section>
        <h2>Roofing Considerations for {{ $serviceArea->title ?? 'Your Area' }}</h2>
        <p>Pensilvania's climate presents unique challenges for roofing systems. Our team understands the specific
            requirements for roofs in {{ $serviceArea->title ?? 'this region' }}:</p>
        <ul>
            <li><strong>Weather Resistance:</strong> Materials and installation techniques designed for local weather
                patterns</li>
            <li><strong>Seasonal Maintenance:</strong> Preventive care programs tailored to regional needs</li>
            <li><strong>Energy Efficiency:</strong> Roofing solutions that improve energy efficiency in local climate
            </li>
            <li><strong>Durability:</strong> Long-lasting materials that withstand regional environmental factors</li>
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
        <h2>Ready to Start Your Westwood Renovation Project?
        </h2>
        <p>
            Call us today for a free estimate and discover why Westwood homeowners trust Michael's Renovation
            Improvement INC
        </p>
        <a href="tel:(973) 640-9785">(973) 640-9785</a>
    </section>


    {{-- Contact Information --}}
    @include('seo.partials.contact-info')

    {{-- Additional SEO Content --}}
    <section>
        <h2>Contact Your Local {{ $serviceArea->title ?? 'Area' }} Roofing Experts</h2>
        <p>When you need professional roofing services in {{ $serviceArea->title ?? 'your area' }}, Michael's
            Renovation Improvement Inc
            is your trusted local partner. Our commitment to quality workmanship and customer satisfaction has made us
            the preferred choice for roofing projects throughout the region.</p>

        <p>Contact us today for a free consultation and estimate. Whether you need emergency repairs, routine
            maintenance, or a complete roof replacement, our experienced team is ready to provide the professional
            service you deserve.</p>
    </section>
</main>
