{{-- Definimos las etiquetas del Head --}}
@section('seo_tags')
    <title>{{ $post->title ?? 'Blog Post' }} |Top Roofing Solutions</title>
    <meta name="description" content="{{ $post->excerpt ?? Str::limit(strip_tags($post->content ?? ''), 160) }}">
    <meta property="og:title" content="{{ $post->title ?? 'Blog Post' }} | Top Roofing Solutions">
    <meta property="og:description" content="{{ Str::limit($post->excerpt ?? strip_tags($post->content ?? ''), 160) }}">
    <meta property="og:type" content="article">
    @if ($post->image ?? false)
        <meta property="og:image" content="{{ asset('storage/' . $post->image) }}">
    @endif
    <meta name="keywords"
        content="{{ $post->tags ?? 'roofing, siding, deck installation Pensinlvania, roof installation, roofing contractor' }}">
    <link rel="canonical" href="{{ route('web.post', $post->slug ?? '#') }}">
    @if ($post->created_at ?? false)
        <meta property="article:published_time" content="{{ $post->created_at->toISOString() }}">
    @endif
    @if ($post->updated_at ?? false)
        <meta property="article:modified_time" content="{{ $post->updated_at->toISOString() }}">
    @endif
@endsection

{{-- El contenido del Body para el Bot --}}
<main itemscope itemtype="https://schema.org/BlogPosting">
    {{-- Hero Section --}}
    <header>
        <h1 itemprop="headline">{{ $post->title ?? 'Blog Post Title' }}</h1>
        @if ($post->excerpt ?? false)
            <p itemprop="description">{{ $post->excerpt }}</p>
        @endif

        <div>
            @if ($post->created_at ?? false)
                <time itemprop="datePublished" datetime="{{ $post->created_at->toISOString() }}">
                    Published: {{ $post->created_at->format('F j, Y') }}
                </time>
            @endif

            @if ($post->updated_at ?? false)
                <time itemprop="dateModified" datetime="{{ $post->updated_at->toISOString() }}">
                    Updated: {{ $post->updated_at->format('F j, Y') }}
                </time>
            @endif
        </div>

        {{-- <nav aria-label="Breadcrumb">
            <ol>
                <li><a href="{{ route('web.home') }}">Home</a></li>
                <li><a href="{{ route('web.posts') }}">Blog</a></li>
                <li>{{ $post->title ?? 'Post' }}</li>
            </ol>
        </nav> --}}
    </header>

    {{-- Site Navigation --}}
    @include('seo.partials.navigation')

    {{-- Article Content --}}
    <article>
        @if ($post->image ?? false)
            <div>
                <img itemprop="image" src="{{ $post->image->url }}" alt="{{ $post->title ?? 'Blog post image' }}">
            </div>
        @endif

        <div itemprop="articleBody">
            @if ($post->content ?? false)
                {!! $post->content !!}
            @else
                <p>This article provides valuable information about roofing services and maintenance. Top Roofing
                    Solutions
                    shares professional insights to help Pensilvania property owners make informed decisions about their
                    roofing needs.</p>

                <p>Our experienced team understands the unique challenges of Pensilvania's climate and building
                    requirements. Whether you need emergency repairs, routine maintenance, or complete roof replacement,
                    we provide the expertise and quality workmanship you can trust.</p>
            @endif
        </div>

        {{-- Article Meta --}}
        <footer>
            @if ($post->category ?? false)
                <p itemprop="articleSection">Category: {{ $post->category }}</p>
            @endif

            @if ($post->tags ?? false)
                <div>
                    <strong>Tags:</strong>
                    @foreach (explode(',', $post->tags) as $tag)
                        <span itemprop="keywords">{{ trim($tag) }}</span>{{ !$loop->last ? ', ' : '' }}
                    @endforeach
                </div>
            @endif
        </footer>
    </article>

    {{-- Author Information --}}
    <section itemscope itemtype="https://schema.org/Person" itemprop="author">
        <h2>About the Author</h2>
        <p><span itemprop="name">Top Roofing Solutions Team</span></p>
        <p itemprop="description">Our experienced roofing professionals bring years of expertise in residential and
            commercial roofing throughout Pensilvania. We're committed to sharing valuable information that helps
            property owners maintain and protect their roofing investments.</p>
    </section>

    {{-- Related Posts --}}
    @if (isset($posts) && $posts->count() > 0)
        <section>
            <h2>Related Articles</h2>
            <ul>
                @foreach ($posts as $relatedPost)
                    @if ($relatedPost->id !== ($post->id ?? 0))
                        <li>
                            <h3><a href="{{ route('web.post', $relatedPost->slug) }}">{{ $relatedPost->title }}</a>
                            </h3>
                            @if ($relatedPost->excerpt)
                                <p>{{ Str::limit($relatedPost->excerpt, 100) }}</p>
                            @endif
                            @if ($relatedPost->created_at)
                                <time>{{ $relatedPost->created_at->format('F j, Y') }}</time>
                            @endif
                        </li>
                    @endif
                @endforeach
            </ul>
        </section>
    @endif

    {{-- Professional Services CTA --}}
    <section>
        <h2>Need help with your project?</h2>
        <p>Get a free estimate from our expert team today.</p>

    </section>

    {{-- Contact Information --}}
    @include('seo.partials.contact-info')

    {{-- Additional SEO Content --}}
    <section>
        <h2>Trusted Roofing Information and Services</h2>
        <p>Top Roofing Solutions combines educational content with professional roofing services to serve
            Pensilvania
            property owners. Our blog articles provide valuable information, while our experienced team delivers the
            quality workmanship you need.</p>

        <p>Whether you're researching roofing options or ready to schedule a project, we're here to provide the
            expertise and service you deserve. Contact us today to discuss your roofing needs with Pensilvania's trusted
            roofing professionals.</p>
    </section>
</main>
