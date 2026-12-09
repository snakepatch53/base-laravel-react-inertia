<?php

namespace Database\Seeders;

use App\Models\Post;
use Illuminate\Database\Seeder;

class PostSeeder extends Seeder
{
    public function run(): void
    {
        Post::insert([
            [
                'title' => 'How a Fresh Coat of Interior Paint Transforms Your Home',
                'slug' => 'how-interior-paint-transforms-your-home',
                'author' => 'Admin',
                'image_id' => 1,
                'tags' => "interior-painting\npainting\nhome-improvement\nwalls\ncolor",
                'content' => "## How a Fresh Coat of Interior Paint Transforms Your Home\nFew upgrades have as immediate and dramatic an impact as a fresh interior paint job. Whether you're refreshing a single room or updating your entire home, the right color and finish can completely change the feel of your space.\n\n### 1. First Impressions Start Indoors\nThe moment you walk into a freshly painted room, the difference is clear. Clean, crisp walls make a space feel larger, brighter, and more inviting.\n\n### 2. Choosing the Right Color\nLight neutrals open up smaller rooms while deeper tones create a cozy, intimate atmosphere. Our team offers color consultation to help you find the perfect palette for each space.\n\n### 3. Prep Work Is Everything\nProfessional painters don't just apply paint — they fill cracks, sand surfaces, apply primer, and protect your floors and furniture. The result is a flawless, lasting finish.\n\n### 4. Trim and Molding Make a Difference\nPainting trim, baseboards, and molding in a crisp white or complementary color elevates the overall look and gives rooms a polished, finished appearance.\n\n### 5. Long-Lasting Results\nWith the right products and technique, a professional interior paint job can last 7–10 years, making it one of the best value upgrades for your home.\n\n---\n## Ready to Refresh Your Space?\nContact us today for a free estimate and let our team bring new life to your home.",
                'description' => "A professional interior paint job is one of the fastest ways to transform your home. Discover how color, prep work, and expert technique make all the difference.",
                'created_at' => now(),
            ],
            [
                'title' => 'Why Exterior Painting Is More Than Just Curb Appeal',
                'slug' => 'why-exterior-painting-is-more-than-curb-appeal',
                'author' => 'Admin',
                'image_id' => 9,
                'tags' => "exterior-painting\npainting\ncurb-appeal\nprotection\nhome-exterior",
                'content' => "## Why Exterior Painting Is More Than Just Curb Appeal\nA beautiful exterior says a lot about a home, but the benefits of professional exterior painting go far beyond aesthetics. It's one of the most effective ways to protect your home from the elements.\n\n### 1. Protection Against the Elements\nQuality exterior paint acts as a barrier against rain, UV rays, wind, and temperature fluctuations. Without it, wood siding, trim, and surfaces are vulnerable to moisture damage, rot, and warping.\n\n### 2. Preventing Costly Repairs\nCracked, peeling, or faded paint allows water to penetrate walls and cause structural damage. Regular painting prevents small issues from becoming expensive problems.\n\n### 3. Surface Preparation Is Key\nOur process begins with thorough pressure washing, scraping, and priming. Proper prep ensures paint bonds correctly and lasts years longer.\n\n### 4. The Right Paint for the Job\nNot all paints perform equally outdoors. We use weather-resistant, UV-stable formulas designed to withstand harsh conditions and maintain their color over time.\n\n### 5. Boost Your Home's Value\nStudies consistently show that a fresh exterior paint job is one of the highest-ROI home improvements, often returning more than the cost at resale.\n\n---\n## Give Your Home the Protection It Deserves\nSchedule your free exterior painting estimate with our team today.",
                'description' => "Exterior painting protects your home from weather damage, prevents costly repairs, and boosts curb appeal and resale value. Learn why it's a smart investment.",
                'created_at' => now(),
            ],
            [
                'title' => 'Top 5 Signs Your Roof Needs an Urgent Repair',
                'slug' => 'top-5-signs-roof-needs-urgent-repair',
                'author' => 'Admin',
                'image_id' => 2,
                'tags' => "roofing\nroof-repair\nhome-maintenance\nshingles\nleak-detection",
                'content' => "## Top 5 Signs Your Roof Needs an Urgent Repair\nYour roof is your home's first line of defense against the elements. While it's easy to take it for granted, catching minor issues early can save you thousands of dollars in major repairs down the road.\n\n### 1. Water Stains on Your Ceiling\nIf you notice dark spots or discoloration on your ceilings or walls, you likely have a leak. Finding the source early prevents dangerous mold growth and structural wood rot.\n\n### 2. Missing, Cracked, or Curling Shingles\nStrong winds and intense sun break down shingles over time. If your shingles are curling, cracking, or completely missing, your roof is exposed to severe water damage.\n\n### 3. Sagging Roof Deck\nA sagging roof is a clear indicator of long-term moisture damage or structural failure. If you notice a droop in your roofline, you need a professional inspection immediately.\n\n### 4. Granules in the Gutters\nCheck your gutters during cleaning. If you see a heavy accumulation of sandy granules, your shingles are reaching the end of their lifespan and losing their protective coating.\n\n### 5. Sudden Spike in Energy Bills\nAn old or damaged roof compromises your home's insulation. If your AC or heating is working overtime to maintain a stable temperature, air might be escaping through the roof.\n\n---\n## Protect Your Home Today\nDon't wait for a small leak to become a disaster. Contact us today for a professional roof inspection and reliable repair services.",
                'description' => "Is your roof hiding costly damage? Learn the top 5 warning signs that indicate your roof needs immediate repair before it turns into a major leak.",
                'created_at' => now(),
            ],
            [
                'title' => 'Why Rubber Roofing Is the Best Choice for Flat Roofs',
                'slug' => 'why-rubber-roofing-best-choice-flat-roofs',
                'author' => 'Admin',
                'image_id' => 3,
                'tags' => "rubber-roof\nepdm\nflat-roof\ncommercial-roofing\nwaterproofing",
                'content' => "## Why Rubber Roofing Is the Best Choice for Flat Roofs\nFlat and low-slope roofs require specialized materials to prevent water pooling and leaks. For both residential and commercial properties, rubber roofing (often called EPDM) has become the gold standard.\n\n### 1. Unmatched Waterproofing\nUnlike traditional shingles, rubber roofing comes in large, seamless sheets. This lack of seams dramatically reduces the chances of water finding a way into your building.\n\n### 2. Incredible Durability and Lifespan\nRubber roofs are highly resistant to UV rays, extreme temperatures, and severe weather. When properly installed by professionals, a high-quality rubber roof can last over 30 years.\n\n### 3. Low Maintenance and Easy Repair\nEPDM roofs require very little upkeep. In the rare event of a puncture or tear, repairs are straightforward, fast, and highly cost-effective compared to other roofing types.\n\n### 4. Energy Efficiency\nMany rubber roofing options feature reflective coatings that bounce solar heat away from your property. This keeps your building cooler in the summer and lowers your energy costs.\n\n---\n## Ready to Upgrade to a Rubber Roof?\nOur team specializes in durable flat roof installations. Reach out today for a free estimate and long-term peace of mind.",
                'description' => "Discover the benefits of EPDM rubber roofing for flat and low-slope roofs, from superior waterproofing to an impressive 30+ year lifespan.",
                'created_at' => now(),
            ],
            [
                'title' => 'The Complete Guide to Upgrading Your Home Siding',
                'slug' => 'complete-guide-upgrading-home-siding',
                'author' => 'Admin',
                'image_id' => 4,
                'tags' => "siding\nhome-exterior\ncurb-appeal\nvinyl-siding\nremodeling",
                'content' => "## The Complete Guide to Upgrading Your Home Siding\nYour siding plays a massive role in both your home's curb appeal and its overall energy efficiency. If your current siding is faded, cracked, or warping, an upgrade can completely revitalize your property.\n\n### 1. Boost Your Curb Appeal Instantly\nNew siding completely transforms the face of your home. With modern colors, textures, and styles available, you can achieve a clean, modern look that increases your property value.\n\n### 2. Enhanced Energy Insulation\nModern siding options come with advanced insulated backing. This creates an extra thermal barrier around your home, keeping it cozy in winter, cool in summer, and cheaper to utility bills.\n\n### 3. Protection Against the Elements\nHigh-quality vinyl or fiber-cement siding protects your home's framework from wind, heavy rain, and pests, preventing rot and moisture buildup inside the walls.\n\n### 4. Low Maintenance Living\nSay goodbye to scraping and painting every few years. Modern siding materials are built to retain their vibrant color and durability with just an occasional wash with a garden hose.\n\n---\n## Give Your Home a Fresh New Look\nReady to transform your home's exterior? Contact our siding specialists today to explore the best materials and styles for your project.",
                'description' => "Upgrading your siding improves insulation, protects against weather, and boosts curb appeal. Read our guide to finding the perfect siding for your home.",
                'created_at' => now(),
            ],
            [
                'title' => 'Why Clogged Gutters Can Ruin Your Foundation',
                'slug' => 'why-clogged-gutters-ruin-foundation',
                'author' => 'Admin',
                'image_id' => 5,
                'tags' => "gutters\ngutter-repair\nwater-damage\nfoundation\nhome-care",
                'content' => "## Why Clogged Gutters Can Ruin Your Foundation\nGutters have one critical job: directing rainwater away from your home. When they get clogged with leaves, twigs, and debris, water overflows and pools directly around your home's foundation.\n\n### 1. The Threat of Foundation Cracks\nWhen water constantly pools next to your foundation, the soil expands and puts immense pressure on the concrete walls. Over time, this causes serious cracking and structural shifting.\n\n### 2. Basement and Crawlspace Flooding\nOnce water pools around the foundation, it inevitably finds its way inside. This leads to flooded basements, ruined drywall, and a breeding ground for dangerous mold.\n\n### 3. Damage to Your Roof and Fascia\nWhen gutters are full, water backs up onto the roof's edge. This constant moisture rots the wooden fascia boards and destroys the lower edge of your roof shingles.\n\n### 4. Landscape Erosion\nOverflowing gutters create a waterfall effect that washes away your expensive landscaping, erodes your soil, and can even drown your favorite plants.\n\n---\n## Keep the Water Flowing Safely\nFrom professional gutter cleaning and repairs to seamless gutter installations, we make sure your home stays protected. Contact us today for a free quote.",
                'description' => "Don't let clogged gutters cause thousands in structural damage. Learn how overflowing water harms your foundation, roof, and basement.",
                'created_at' => now(),
            ],
            [
                'title' => 'Signs It Is Time to Replace Your Old Windows',
                'slug' => 'signs-time-replace-old-windows',
                'author' => 'Admin',
                'image_id' => 6,
                'tags' => "windows\nwindow-replacement\nenergy-efficiency\nhome-improvement\ndrafts",
                'content' => "## Signs It Is Time to Replace Your Old Windows\nWindows provide light, ventilation, and security. However, old, inefficient windows can be a major drain on your comfort and your wallet. Knowing when to repair versus when to replace is key.\n\n### 1. Stubborn Drafts and Hot Spots\nIf you feel a breeze sitting near a closed window, or if a room feels noticeably hotter or colder than the rest of the house, your window seals have likely failed.\n\n### 2. Condensation Trapped Between Panes\nDo your double-pane windows look foggy? If moisture or condensation gets trapped inside the glass layers, the insulating gas has escaped, and the window is no longer doing its job.\n\n### 3. Difficulty Opening and Closing\nWindows should open, close, and lock smoothly. If they are stuck due to swelling wood, rust, or warped frames, they pose a significant safety and security risk.\n\n### 4. Outdoor Noise Is Way Too Loud\nModern energy-efficient windows are designed to dampen external sounds. If you can clearly hear every car or neighbor passing by, your windows lack the proper insulation.\n\n---\n## Brighten and Insulate Your Home\nUpgrading to energy-efficient windows lowers your utility bills and updates your home style. Reach out today for a professional window replacement consultation.",
                'description' => "Are drafty windows costing you money? Discover the major signs that indicate it's time to replace your old windows with energy-efficient models.",
                'created_at' => now(),
            ]
        ]);
    }
}
