@section('seo_tags')
    <title>Terms and Conditions | {{ $info['name'] ?? 'Top Roofing Solutions' }}</title>
    <meta name="description" content="Terms and Conditions for {{ $info['name'] ?? 'Top Roofing Solutions' }}. SMS program terms, opt-in, opt-out, and website usage policies.">
    <link rel="canonical" href="{{ route('web.terms-and-conditions') }}">
@endsection

<main>
    <h1>Terms and Conditions</h1>
    <p>Terms and conditions for {{ $info['name'] ?? 'Top Roofing Solutions' }} roofing services and SMS communications.</p>
</main>
