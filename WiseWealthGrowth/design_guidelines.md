# WiseWealth Design Guidelines

## Design Approach

**Reference-Based Approach**: Drawing inspiration from modern fintech platforms (Robinhood, Public.com) combined with educational app patterns (Duolingo, Khan Academy) to create an engaging yet trustworthy learning environment for young investors.

**Core Design Principles**:
- Approachable Authority: Professional financial credibility with youthful energy
- Visual Learning: Graphics and charts that simplify complex concepts
- Progressive Disclosure: Reveal complexity gradually as users advance
- Motivational Design: Celebrate progress and maintain engagement

## Typography

**Font Stack**:
- Primary: Inter (via Google Fonts CDN) - Clean, modern, excellent readability for data
- Accent: Sora (via Google Fonts CDN) - Geometric, friendly for headlines and CTAs

**Type Scale**:
- Hero Headlines: text-5xl lg:text-6xl, font-bold (Sora)
- Section Headers: text-3xl lg:text-4xl, font-bold (Sora)
- Page Titles: text-2xl lg:text-3xl, font-semibold (Sora)
- Card Headers: text-xl font-semibold (Inter)
- Body Text: text-base, font-normal (Inter)
- Captions/Meta: text-sm, font-medium (Inter)
- Data Display: text-lg lg:text-xl, font-semibold, tabular-nums (Inter)

## Layout System

**Spacing Units**: Consistent use of Tailwind units 4, 6, 8, 12, 16, 20, 24
- Component padding: p-4 to p-6
- Section spacing: py-12 lg:py-20
- Card gaps: gap-6 lg:gap-8
- Grid spacing: gap-4 to gap-6

**Container Strategy**:
- Main container: max-w-7xl mx-auto px-4 lg:px-8
- Content sections: max-w-6xl mx-auto
- Dashboard panels: Full-width with inner constraints
- Reading content: max-w-3xl for optimal readability

**Grid Patterns**:
- Lesson cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Stock watchlist: Single column with expandable rows
- Dashboard widgets: grid-cols-1 lg:grid-cols-2 for key metrics
- Podcast episodes: grid-cols-1 md:grid-cols-2

## Component Library

### Navigation
**Top Navigation Bar**:
- Fixed header with backdrop blur (backdrop-blur-lg bg-white/80)
- Logo left, navigation center, profile/notifications right
- Mobile: Hamburger menu transforming to slide-out panel
- Active state: Subtle underline indicator

**Bottom Tab Navigation (Mobile)**:
- Fixed bottom bar with 5 tabs: Learn, Invest, Podcast, Goals, Profile
- Icons from Heroicons (outline default, solid when active)
- Active tab with icon transformation and label highlight

### Cards & Containers
**Lesson Cards**:
- Rounded-xl borders with subtle shadow
- Featured image or icon at top (aspect-ratio-16/9)
- Progress indicator bar at bottom
- Hover: Subtle lift effect (translate-y-[-2px])

**Stock Cards**:
- Horizontal layout with company logo, name, ticker
- Real-time price display (large, tabular-nums)
- Percentage change with conditional indicator (green up arrow, red down arrow)
- Sparkline chart showing 7-day trend
- Tap to expand for detailed stats

**Podcast Cards**:
- Album art (square, rounded-lg)
- Episode title, duration, date
- Play button overlay on cover
- Currently playing: Animated waveform indicator

**Motivation Check-in Card**:
- Prominent daily card at dashboard top
- Custom goal display (guitar, study, etc.)
- Quick check-in button with confetti animation on completion
- Streak counter with fire icon

### Data Visualization
**Stock Charts**:
- Line charts for price trends (use Chart.js via CDN)
- Time period selectors: 1D, 1W, 1M, 3M, 1Y, ALL
- Gradient fill under line for visual appeal
- Tooltip on hover showing exact values

**Progress Indicators**:
- Circular progress for lesson completion
- Linear progress bars for course tracks
- Milestone badges at 25%, 50%, 75%, 100%

### Forms & Inputs
**Search Bar**:
- Rounded-full with search icon (Heroicons)
- Placeholder: "Search stocks, lessons, or topics..."
- Auto-suggest dropdown with categorized results

**Interactive Tools**:
- Slider inputs for investment simulator
- Number inputs with increment/decrement buttons
- Real-time calculation display as users adjust values

### Buttons & CTAs
**Primary Actions**:
- Rounded-lg, px-6 py-3
- Bold font-weight
- Full width on mobile, auto width on desktop
- Subtle scale on hover (hover:scale-105)

**Secondary Actions**:
- Outlined style with transparent background
- Same sizing as primary

**Icon Buttons**:
- Circular (rounded-full) for actions like favorite, share
- Square (rounded-lg) for dashboard widgets

### Special Components
**Daily Motivation Banner**:
- Full-width hero on login/dashboard top
- Personalized greeting with user's name
- Rotating motivational quotes about wealth building
- Quick action to log personal goals (study, practice, etc.)

**Company Detail Panel**:
- Sliding panel from right on stock card tap
- Header: Company name, logo, current price
- Tabs: Overview, Stats, News, About
- Add to Watchlist button (sticky at bottom)

**Lesson Player**:
- Full-screen or modal overlay
- Video/text content area
- Progress dots for multi-step lessons
- Next/Previous navigation
- Quiz integration with radio/checkbox inputs

### Icons
**Icon Library**: Heroicons (via CDN)
- Outline style for default states
- Solid style for active/selected states
- Consistent 24px size (w-6 h-6)

**Custom Icons Needed**:
- <!-- CUSTOM ICON: Bull market mascot for empty states -->
- <!-- CUSTOM ICON: Trophy for achievement badges -->

## Images

**Hero Image**: Yes - Full-width hero on landing/home
- Young diverse people collaborating on laptops/tablets
- Bright, aspirational, modern workspace aesthetic
- Gradient overlay (from transparent to subtle dark) for text readability
- Height: 60vh on mobile, 70vh on desktop

**Lesson Thumbnails**: Feature images for each lesson category
- Stocks: Abstract visualization of rising graphs/charts
- Real Estate: Modern architectural photography
- ETFs: Diversified investment concept (multiple elements)

**Podcast Cover Art**: Square album art for each episode

**Profile/Avatar Images**: User profile photos, default avatars

**Company Logos**: JSE-listed company logos in watchlist and detail views

## Animations

**Micro-interactions Only**:
- Button hover: Subtle scale (scale-105)
- Card hover: Lift effect (translate-y-[-2px])
- Check-in completion: Single confetti burst
- Progress updates: Number count-up animation
- Tab switching: Smooth fade transition

**Performance**: Use CSS transforms and opacity only for animations

## Accessibility
- Maintain 4.5:1 contrast ratio minimum for all text
- Focus states with visible outline (ring-2 ring-offset-2)
- Keyboard navigation for all interactive elements
- Screen reader labels for icon-only buttons
- Skip to main content link
- ARIA labels for data visualizations

---

**Design Philosophy**: WiseWealth should feel like a confident young investor's best friend - knowledgeable but never intimidating, data-rich but never overwhelming, and always encouraging growth both financially and personally.