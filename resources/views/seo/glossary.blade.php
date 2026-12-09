{{-- Definimos las etiquetas del Head --}}
@section('seo_tags')
    <title>{{ $glossary->name ?? 'Glossary' }} - Roofing Terminology | ABC Contractor LLC</title>
    <meta name="description" content="{{ $glossary->description ?? 'Professional roofing terminology and definitions. Learn about ' . ($glossary->name ?? 'roofing terms') . ' from New Jersey roofing experts at ABC Contractor LLC.' }}">
    <meta property="og:title" content="{{ $glossary->name ?? 'Glossary' }} - Roofing Terminology | ABC Contractor LLC">
    <meta property="og:description" content="{{ Str::limit($glossary->description ?? 'roofing terminology definition', 160) }}">
    <meta name="keywords" content="{{ strtolower($glossary->name ?? 'roofing terminology') }}, roofing glossary, roofing definitions, roofing terms New Jersey">
    <link rel="canonical" href="{{ route('web.glossary', $glossary->slug ?? '#') }}">
@endsection

{{-- El contenido del Body para el Bot --}}
<main itemscope itemtype="https://schema.org/DefinedTerm">
    {{-- Hero Section --}}
    <header>
        <h1 itemprop="name">{{ $glossary->name ?? 'Roofing Term' }}</h1>
        <p itemprop="description">{{ $glossary->description ?? 'Professional roofing terminology definition from ABC Contractor LLC, New Jersey\'s trusted roofing experts.' }}</p>
        
        <nav aria-label="Breadcrumb">
            <ol>
                <li><a href="{{ route('web.home') }}">Home</a></li>
                <li><a href="{{ route('web.glossary', 'index') }}">Glossary</a></li>
                <li>{{ $glossary->name ?? 'Term' }}</li>
            </ol>
        </nav>
    </header>

    {{-- Site Navigation --}}
    @include('seo.partials.navigation')

    {{-- Term Definition --}}
    <section>
        <h2>Definition</h2>
        <div itemprop="definition">
            @if($glossary->description ?? false)
                <p>{{ $glossary->description }}</p>
            @else
                <p>This roofing term is part of our comprehensive glossary of professional roofing terminology. ABC Contractor LLC uses industry-standard definitions to help New Jersey property owners understand roofing concepts and communicate effectively about their roofing needs.</p>
            @endif
        </div>
    </section>

    {{-- Professional Context --}}
    <section>
        <h2>Professional Context</h2>
        <p>Understanding roofing terminology like "{{ $glossary->name ?? 'this term' }}" helps property owners communicate more effectively with roofing contractors and make informed decisions about their roofing projects.</p>
        
        <p>At ABC Contractor LLC, we ensure our clients understand all aspects of their roofing projects. We explain technical terms and concepts in plain language while maintaining professional accuracy.</p>
    </section>

    {{-- Related Terms --}}
    @if(isset($glossaries) && $glossaries->count() > 1)
        <section>
            <h2>Related Roofing Terms</h2>
            <p>Explore other roofing terminology in our comprehensive glossary:</p>
            <ul>
                @foreach($glossaries->where('id', '!=', $glossary->id ?? 0)->take(10) as $relatedTerm)
                    <li>
                        <h3><a href="{{ route('web.glossary', $relatedTerm->slug) }}">{{ $relatedTerm->name }}</a></h3>
                        @if($relatedTerm->description)
                            <p>{{ Str::limit($relatedTerm->description, 100) }}</p>
                        @endif
                    </li>
                @endforeach
            </ul>
        </section>
    @endif

    {{-- Practical Application --}}
    <section>
        <h2>How This Applies to Your Roof</h2>
        <p>When working with ABC Contractor LLC on your roofing project in New Jersey, understanding terms like "{{ $glossary->name ?? 'roofing terminology' }}" helps ensure clear communication throughout the process.</p>
        
        <p>Our experienced team takes time to explain all relevant terminology and concepts, ensuring you're fully informed about your roofing project from initial consultation through completion.</p>
    </section>

    {{-- Common Usage --}}
    <section>
        <h2>Common Usage in Roofing</h2>
        <p>This term is commonly used in the following roofing contexts:</p>
        <ul>
            <li><strong>Inspections:</strong> During professional roof assessments and evaluations</li>
            <li><strong>Estimates:</strong> In detailed project proposals and cost breakdowns</li>
            <li><strong>Installation:</strong> Throughout the roofing installation process</li>
            <li><strong>Maintenance:</strong> During routine maintenance and repair services</li>
            <li><strong>Warranty:</strong> In warranty documentation and service agreements</li>
        </ul>
    </section>

    {{-- Professional Services --}}
    <section>
        <h2>Expert Roofing Services</h2>
        <p>ABC Contractor LLC brings professional expertise to every roofing project in New Jersey. Our comprehensive understanding of roofing terminology and techniques ensures quality results:</p>
        
        <ul>
            <li><strong>Professional Assessment:</strong> Detailed evaluation using industry terminology</li>
            <li><strong>Clear Communication:</strong> Explaining all terms and concepts in understandable language</li>
            <li><strong>Quality Installation:</strong> Applying professional standards and best practices</li>
            <li><strong>Warranty Support:</strong> Comprehensive coverage with clear documentation</li>
        </ul>
    </section>

    {{-- Service Areas --}}
    <section>
        <h2>Professional Roofing Throughout New Jersey</h2>
        <p>Our team provides expert roofing services with professional terminology understanding throughout:</p>
        <ul>
            <li><strong>Irvington, NJ</strong> - Expert roofing services with clear communication</li>
            <li><strong>Newark, NJ</strong> - Professional roofing with industry expertise</li>
            <li><strong>Union, NJ</strong> - Comprehensive roofing services and education</li>
            <li><strong>Elizabeth, NJ</strong> - Quality roofing with professional terminology</li>
        </ul>
    </section>

    {{-- Educational Commitment --}}
    <section>
        <h2>Commitment to Education</h2>
        <p>ABC Contractor LLC believes in educating our clients about roofing terminology and concepts. Our glossary provides accurate, professional definitions that help property owners make informed decisions.</p>
        
        <p>We maintain this educational resource as part of our commitment to transparency and clear communication with New Jersey property owners.</p>
    </section>

    {{-- Browse More Terms --}}
    <section>
        <h2>Explore Our Complete Roofing Glossary</h2>
        <p>Continue expanding your roofing knowledge by exploring our complete glossary of professional roofing terminology. Each term includes professional definitions and practical applications.</p>
        
        @if(isset($glossaries) && $glossaries->count() > 5)
            <p>Browse {{ $glossaries->count() }} roofing terms and definitions in our comprehensive glossary.</p>
        @endif
    </section>

    {{-- Contact Information --}}
    @include('seo.partials.contact-info')

    {{-- Additional SEO Content --}}
    <section>
        <h2>Professional Roofing Knowledge and Service</h2>
        <p>Understanding roofing terminology is just the beginning. When you need professional roofing services that apply this knowledge with quality workmanship, ABC Contractor LLC is New Jersey's trusted choice.</p>
        
        <p>Our team combines deep professional knowledge with clear communication to deliver exceptional roofing results. Contact us today to discuss your roofing needs with experts who speak your language.</p>
    </section>
</main>