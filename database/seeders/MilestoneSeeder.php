<?php

namespace Database\Seeders;

use App\Models\Milestone;
use Illuminate\Database\Seeder;

class MilestoneSeeder extends Seeder
{
    public function run(): void
    {
        Milestone::insert([
            [
                'date' => '2025',
                'title' => "Company Founded",
                'description' => "Valmon Painting & Remodeling LLC was founded by Fernando Valencia in East Haven, Connecticut, with a clear mission: deliver quality craftsmanship and honest service to every homeowner.",
                'icon' => 'Home',
            ],
            [
                'date' => '2025',
                'title' => "Licensed & Insured",
                'description' => "Obtained our Home Improvement Contractor license (HIC#0703104), formalizing our commitment to operating professionally and protecting every client we serve.",
                'icon' => 'Shield',
            ],
            [
                'date' => '2025',
                'title' => "First Projects Completed",
                'description' => "Delivered our first interior and exterior painting projects in the Greater New Haven area, earning five-star reviews and referrals from satisfied homeowners.",
                'icon' => 'Star',
            ],
            [
                'date' => '2025',
                'title' => "Services Expanded",
                'description' => "Grew our offering beyond painting to include carpentry, drywall finishing, post-construction cleaning, and residential deep cleaning — becoming a true one-stop home improvement team.",
                'icon' => 'Briefcase',
            ],
            [
                'date' => '2026',
                'title' => "50+ Projects Milestone",
                'description' => "Reached 50 completed residential projects across Connecticut, with a growing reputation for clean workmanship, reliable scheduling, and attention to detail.",
                'icon' => 'FileText',
            ],
            [
                'date' => '2026',
                'title' => "Growing Across Connecticut",
                'description' => "Continuing to expand our reach throughout Connecticut, bringing professional painting and remodeling services to more homeowners who deserve quality they can trust.",
                'icon' => 'Scale',
            ],
        ]);
    }
}
