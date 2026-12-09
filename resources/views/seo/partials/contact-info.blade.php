{{-- Contact Information Section --}}
<section>
    <h2>Top Roofing Solutions</h2>

    @if (isset($info[1]['phone']))
        <p>Call us: <span itemprop="telephone">{{ $info[1]['phone'] }}</span></p>
    @endif

    @if (isset($info[1]['email']))
        <p>Email: <span itemprop="email">{{ $info[1]['email'] }}</span></p>
    @endif

    @if (isset($info[1]['address']))
        <address itemprop="address">{{ $info[1]['address'] }}</address>
    @endif

    {{-- Business Hours --}}
    @if (isset($schedules) && $schedules->count() > 0)
        <div>
            <h3>Business Hours</h3>
            @foreach ($schedules as $schedule)
                <p><strong>{{ $schedule->days }}:</strong> {{ $schedule->hours }}</p>
            @endforeach
        </div>
    @endif

    {{-- Social Media --}}
    @if (isset($socials) && $socials->count() > 0)
        <div>
            <h3>Follow Us</h3>
            @foreach ($socials as $social)
                <p><a href="{{ $social->link }}" rel="noopener">{{ $social->name }}</a></p>
            @endforeach
        </div>
    @endif

    <p>Professional roofing services throughout New Pensilvania. Licensed, insured, and committed to quality
        workmanship.</p>
</section>
