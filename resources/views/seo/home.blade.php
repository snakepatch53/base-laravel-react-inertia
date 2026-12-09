{{-- Definimos las etiquetas del Head --}}
@section('seo_tags')
    <title>Transform Your Home with Professional Renovation Services | Top Roofing Solutions</title>
    <meta name="description"
        content="Top Roofing Solutions provides professional roof repair, roof replacement, storm damage and emergency roofing services in Allegheny, Westmoreland, Fayette and Washington counties. Licensed & insured roofing contractor.">
    <meta property="og:title"
        content="Roof Repair & Roofing Contractor in Allegheny, Westmoreland, Fayette and Washington  | Top Roofing Solutions">
    <meta property="og:description"
        content="Professional roofing services in Pensilvania. Licensed & insured contractor Allegheny, Westmoreland, Fayette and Washington with expert roof repair and replacement.">
    <meta name="keywords"
        content="roof repair PA, roofing contractor PA, roofing services PA, emergency roofing PA, storm damage roofing PA, roof replacement PA, licensed roofer PA, insured roofing contractor PA">
    <link rel="canonical" href="{{ route('web.home') }}">
@endsection

{{-- El contenido del Body para el Bot --}}
<main itemscope itemtype="https://schema.org/LocalBusiness">
    {{-- Hero Section --}}
    <header>
        <h1 itemprop="name">{{ $info[1]['name'] ?? 'Top Roofing Solutions' }} - Professional Roofing
            Contractor in Pensilvania</h1>
        <p itemprop="description">Licensed and insured roofing contractor serving Allegheny, Westmoreland, Fayette and
            Washington with professional roof installation,siding installation, roof replacement, and
            emergency roofing services.
        </p>

        @if (isset($info[1]['address']))
            <address itemprop="address" itemtype="https://schema.org/PostalAddress">{{ $info[1]['address'] }}</address>
        @endif

        @if (isset($info[1]['phone']))
            <p>Teléfono: <span itemprop="telephone">{{ $info[1]['phone'] }}</span></p>
        @endif

        @if (isset($info[1]['email']))
            <p>Email: <span itemprop="email">{{ $info[1]['email'] }}</span></p>
        @endif
    </header>

    {{-- Site Navigation --}}
    @include('seo.partials.navigation')
    {{-- Stats Section --}}
    <section>

        <div>
            <span>12+ Years of Experience</span>
            <span>846+ Projects Completed</span>
            <span>98% Customer Satisfaction</span>
            <span>A+ BBB Rating</span>
        </div>
    </section>

    {{-- banner section  --}}

    <section>
        <h2>Need Expert Home Renovation Services?
        </h2>
        <span>Contact us today for a free, no-obligation estimate on your project</span>
    </section>

    {{-- Services Section --}}
    <section>
        <h2>Our Services</h2>
        @if (isset($parentServices) && $parentServices->count() > 0)
            <ul>
                @foreach ($parentServices as $service)
                    <li>
                        <h3>{{ $service->name }}</h3>
                        <p>{{ $service->description ?? 'Servicio profesional de alta calidad.' }}</p>

                        {{-- @if ($service->sub_services && $service->sub_services->count() > 0)
                            <ul>
                                @foreach ($service->sub_services as $subService)
                                    <li>{{ $subService->name }}</li>
                                @endforeach
                            </ul>
                        @endif --}}
                    </li>
                @endforeach
            </ul>
        @else
            <ul>
                <li>
                    <h3>Roof Repair Services</h3>
                    <p>Fast and effective roof repairs for residential and commercial properties</p>
                </li>
                <li>
                    <h3>Roof Replacement</h3>
                    <p>Complete roof replacement with premium materials and extended warranties</p>
                </li>
                <li>
                    <h3>Emergency Roofing</h3>
                    <p>24/7 emergency roofing services for storm damage and urgent repairs</p>
                </li>
                <li>
                    <h3>Roof Inspections</h3>
                    <p>Detailed roof inspections to assess condition and identify potential issues</p>
                </li>
            </ul>
        @endif
    </section>

    {{-- Why Choose Us --}}
    <section>
        <h2>Why Choose Top Roofing Solutions?</h2>
        <ul>
            <li><strong>Licensed & Insured:</strong> Fully licensed roofing contractor in New Jersey</li>
            <li><strong>Quality Materials:</strong> We only use premium roofing materials from trusted suppliers</li>
            <li><strong>Extended Warranties:</strong> We stand behind our work with solid guarantees</li>
            <li><strong>Certified Team:</strong> Professional and trained roofing technicians</li>
            <li><strong>Competitive Pricing:</strong> Fair and transparent pricing for all services</li>
            <li><strong>Emergency Service:</strong> 24/7 emergency roofing services available</li>
        </ul>
    </section>



    <section>
        <h2>Our Simple 4-Step Process</h2>
        <span>From initial consultation to project completion - we make home renovation easy</span>
        <div>
            <h3>Call Us</h3>
            <span>Call us or fill out our online form. We'll schedule a convenient time for your free
                consultation.</span>
        </div>
        <div>
            <h3>Free Estimate</h3>
            <span>Our experts visit your home, assess your needs, and provide a detailed, no-obligation quote.</span>
        </div>
        <div>
            <h3>Project Planning</h3>
            <span>We finalize designs, select materials, and create a detailed timeline for your project.</span>
        </div>
        <div>
            <h3>Expert Installation</h3>
            <span>Our skilled team completes your project on time with quality craftsmanship and final
                walkthrough.</span>
        </div>
    </section>

    {{-- About Section --}}
    <section>
        <h2>About Top Roofing Solutions </h2>
        <p>With over 12+ years of experience serving homeowners throughout Pensilvania, we've built our reputation on
            quality craftsmanship, honest pricing, and exceptional customer service.</p>
        <p>WOur team of licensed and insured professionals specializes in comprehensive home renovation services
            including roofing, siding, windows, doors, decks, and complete kitchen and bathroom remodeling. We pride
            ourselves on using only premium materials and delivering results that exceed expectations.</p>
        <div>
            <span>12+ Years of Experience</span>
            <span>846+ Projects Completed</span>
            <span>98% Customer Satisfaction</span>
            <span>A+ BBB Rating</span>
        </div>
    </section>

    <section>
        <h2>Transform Your Home Today
        </h2>
        <span>Over 900 satisfied homeowners trust us with their renovation projects</span>
    </section>

    {{-- section Blog --}}
    {{-- Recent Posts --}}
    @if (isset($paginate_posts) && $paginate_posts->count() > 0)
        <section>
            <h2>Latest Roofing Articles</h2>
            @foreach ($paginate_posts as $post)
                <article itemscope itemtype="https://schema.org/BlogPosting">
                    <h3 itemprop="headline">
                        <a href="{{ route('web.post', $post->slug) }}" itemprop="url">{{ $post->title }}</a>
                    </h3>

                    @if ($post->excerpt)
                        <p itemprop="description">{{ $post->excerpt }}</p>
                    @endif

                    <div>
                        @if ($post->created_at)
                            <time itemprop="datePublished" datetime="{{ $post->created_at->toISOString() }}">
                                Published: {{ $post->created_at->format('F j, Y') }}
                            </time>
                        @endif

                        @if ($post->category)
                            <span itemprop="articleSection">Category: {{ $post->category }}</span>
                        @endif
                    </div>

                    @if ($post->tags)
                        <div>
                            <strong>Tags:</strong>
                            @foreach (explode(',', $post->tags) as $tag)
                                <span itemprop="keywords">{{ trim($tag) }}</span>{{ !$loop->last ? ', ' : '' }}
                            @endforeach
                        </div>
                    @endif
                </article>
            @endforeach

            {{-- Pagination Information --}}
            @if ($paginate_posts->hasPages())
                <div>
                    <p>Page {{ $paginate_posts->currentPage() }} of {{ $paginate_posts->lastPage() }}</p>
                    @if ($paginate_posts->hasMorePages())
                        <p><a href="{{ $paginate_posts->nextPageUrl() }}">View More Articles</a></p>
                    @endif
                </div>
            @endif
        </section>
    @endif



    {{-- FAQ Section --}}
    {{-- @if (isset($allServices))
        <section>
            <h2>Preguntas Frecuentes</h2>
            @php $hasServiceFaqs = $allServices->filter(fn($s) => $s->faqs && $s->faqs->count() > 0); @endphp

            @if ($hasServiceFaqs->count() > 0)
                @foreach ($hasServiceFaqs as $service)
                    @foreach ($service->faqs as $faq)
                        <div itemscope itemtype="https://schema.org/Question">
                            <h3 itemprop="name">{{ $faq->question }}</h3>
                            <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
                                <div itemprop="text">{{ $faq->answer }}</div>
                            </div>
                        </div>
                    @endforeach
                @endforeach
            @else
                <div itemscope itemtype="https://schema.org/Question">
                    <h3 itemprop="name">¿What type of metal roofs do you install?</h3>
                    <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
                        <div itemprop="text">We install various types of metal roofs, including standing seam,
                            corrugated, and ribbed panels.</div>
                    </div>
                </div>
            @endif
        </section>
    @endif --}}

    {{-- Partners Section --}}
    {{-- @if (isset($partners) && $partners->count() > 0)
        <section>
            <h2>Nuestros Socios Comerciales</h2>
            <p>Trabajamos con las mejores marcas y proveedores de la industria:</p>
            <ul>
                @foreach ($partners as $partner)
                    <li>{{ $partner->name }}{{ $partner->description ? ' - ' . $partner->description : '' }}</li>
                @endforeach
            </ul>
        </section>
    @endif --}}

    {{-- Contact Information --}}
    @include('seo.partials.contact-info')

    {{-- Glossary Terms for SEO --}}
    {{-- @if (isset($glossaries) && $glossaries->count() > 0)
        <section>
            <h2>Glosario de Términos</h2>
            <ul>
                @foreach ($glossaries->take(10) as $term)
                    <li>
                        <a href={{ route('web.glossary', $term->slug) }}>{{ $term->title }}</a>
                    </li>
                @endforeach
            </ul>
        </section>
    @endif --}}
</main>
