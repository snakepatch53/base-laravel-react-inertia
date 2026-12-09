{{-- Definimos las etiquetas del Head --}}
@section('seo_tags')
    <title>Roofing Blog & News | Professional Tips & Updates | Top Roofing Solutions</title>
    <meta name="description"
        content="Read our roofing blog for professional tips, industry news, maintenance advice, and updates from Top Roofing Solutions. Expert insights on roofing in Pensilvania.">
    <meta property="og:title" content="Roofing Blog & News | Top Roofing Solutions">
    <meta property="og:description"
        content="Expert roofing advice, tips, and industry news from Pensilvania's trusted roofing professionals. Stay informed about roofing best practices.">
    <meta property="og:type" content="website">
    <meta property="og:description"
        content="Expert roofing advice, tips, and industry news from Pensilvania's trusted roofing professionals. Stay informed about roofing best practices.">
    <meta name="keywords"
        content="roofing blog, roofing tips, roofing news, roof maintenance advice, Pensilvania roofing blog, roofing articles">
    <link rel="canonical" href="{{ route('web.posts') }}">
@endsection

{{-- El contenido del Body para el Bot --}}
<main itemscope itemtype="https://schema.org/Blog">
    {{-- Hero Section --}}
    <header>
        <h1 itemprop="name">Roofing Blog & Professional Insights</h1>
        <p itemprop="description">Stay informed with the latest roofing tips, industry news, and professional insights
            from Top Roofing Solutions. Our blog provides valuable information for Pensilvania property
            owners about
            Roofing Services
            Roof Repair
            Siding Installation
            Window Replacement
            Rubber Roof
            Gutter Installation




            .</p>

        <nav aria-label="Breadcrumb">
            <ol>
                <li><a href="{{ route('web.home') }}">Home</a></li>
                <li>Blog</li>
            </ol>
        </nav>
    </header>

    {{-- Site Navigation --}}
    @include('seo.partials.navigation')

    {{-- Blog Introduction --}}
    <section>
        <h2>Expert Roofing Knowledge</h2>
        <p>The Top Roofing Solutions blog is your resource for professional roofing information. Our
            experienced team shares insights on roof maintenance, seasonal preparation, material selection, and industry
            developments that affect Pensilvania property owners.</p>

        <p>Whether you're a homeowner looking to extend your roof's lifespan or a business owner planning a commercial
            roofing project, our articles provide the knowledge you need to make informed decisions.</p>
    </section>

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

    {{-- Blog Categories --}}
    <section>
        <h2>Popular posts</h2>
        <p>Our blog covers a wide range of roofing topics to help Pensilvania property owners:</p>
        <ul>
            <li><strong>Roof Maintenance:</strong> Seasonal care tips and preventive maintenance guides</li>
            <li><strong>Material Selection:</strong> Comparing roofing materials for Pensilvania climate</li>
            <li><strong>Weather Protection:</strong> Preparing your roof for storms and severe weather</li>
            <li><strong>Energy Efficiency:</strong> Roofing solutions that reduce energy costs</li>
            <li><strong>Emergency Repairs:</strong> What to do when roofing emergencies strike</li>
            <li><strong>Cost Considerations:</strong> Understanding roofing project costs and budgeting</li>
            <li><strong>Industry News:</strong> Latest developments in roofing technology and materials</li>
        </ul>
    </section>

    {{-- Expert Authors --}}
    <section>
        <h2>Written by Roofing Professionals</h2>
        <p>All articles on the Top Roofing Solutions blog are written by our experienced roofing
            professionals who understand the unique challenges of Pensilvania's climate and building requirements.</p>

        <p>Our team's combined years of experience in residential and commercial roofing ensure that the information
            provided is accurate, practical, and relevant to local conditions.</p>
    </section>

    {{-- Maintenance Tips }}
    <section>
        <h2>Essential Roofing Tips for Pensilvania Property Owners</h2>
        <ul>
            <li><strong>Spring Inspections:</strong> Check for winter damage and prepare for spring rains</li>
            <li><strong>Gutter Maintenance:</strong> Keep gutters clean and properly functioning</li>
            <li><strong>Storm Preparation:</strong> Secure loose materials before severe weather</li>
            <li><strong>Ventilation Check:</strong> Ensure proper attic ventilation year-round</li>
            <li><strong>Professional Inspections:</strong> Schedule annual professional roof inspections</li>
            <li><strong>Early Repairs:</strong> Address small issues before they become major problems</li>
        </ul>
    </section>

    {{-- Seasonal Content --}}
    {{-- <section>
        <h2>Seasonal Roofing Guidance</h2>
        <p>Pensilvania's changing seasons present different challenges for your roof. Our blog provides season-specific
            advice:</p>

        <div>
            <h3>Spring Roofing</h3>
            <p>Winter damage assessment, spring cleaning, and preparation for heavy rains.</p>
        </div>

        <div>
            <h3>Summer Roofing</h3>
            <p>Heat protection, ventilation optimization, and storm readiness.</p>
        </div>

        <div>
            <h3>Fall Roofing</h3>
            <p>Winter preparation, leaf management, and heating season readiness.</p>
        </div>

        <div>
            <h3>Winter Roofing</h3>
            <p>Snow load management, ice dam prevention, and emergency procedures.</p>
        </div>
    </section> --}}

    {{-- Contact for Topics --}}
    {{-- <section>
        <h2>Suggest a Blog Topic</h2>
        <p>Have a roofing question or topic you'd like us to cover? Contact Michael's Renovation Improvement Inc with
            your suggestions. We're always looking for relevant topics that help Pensilvania property owners make
            informed roofing decisions.</p>
    </section> --}}

    {{-- Contact Information --}}
    @include('seo.partials.contact-info')

    {{-- Additional SEO Content --}}
    <section>
        <h2>Stay Informed About Roofing Best Practices</h2>
        <p>Regular reading of professional roofing content helps you understand your roof's needs and make informed
            decisions about maintenance and repairs. The Top Roofing Solutions blog is your trusted
            source for accurate, locally-relevant roofing information.</p>

        <p>Bookmark our blog and check back regularly for new articles. When you need professional roofing services, our
            team is ready to provide the same level of expertise in person that we share through our educational
            content.</p>
    </section>
</main>
