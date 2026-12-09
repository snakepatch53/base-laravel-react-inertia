@section('seo_tags')
    <title>Privacy Policy | {{ $info['name'] ?? 'Top Roofing Solutions' }}</title>
    <meta name="description" content="Privacy Policy for {{ $info['name'] ?? 'Top Roofing Solutions' }}. Learn how we collect, use, and protect your personal information and SMS opt-in data.">
    <link rel="canonical" href="{{ route('web.privacy-policy') }}">
@endsection

<main>
    <h1>Privacy Policy</h1>
    <p>Privacy policy for {{ $info['name'] ?? 'Top Roofing Solutions' }} roofing services.</p>
</main>
