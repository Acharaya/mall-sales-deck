import { Star, ShoppingBag, Utensils, Ticket, Sparkles, Building2, MapPin, Map, Sun, Train, Users, Mic, Briefcase } from 'lucide-react'

export const stats = [
  { value: 40, suffix: 'M', label: 'Annual Visitors' },
  { value: 500, suffix: '+', label: 'Stores' },
  { value: 5.6, suffix: 'M', label: 'Square Feet' },
  { value: 2, prefix: '$', suffix: 'B+', label: 'Annual Economic Impact' }
]

export const whyMallPoints = [
  { icon: MapPin, title: 'Direct Airport Access', desc: 'Just 20 minutes from MSP International Airport.' },
  { icon: Map, title: '500-Mile Regional Draw', desc: 'A dominant destination for the entire Midwest and beyond.' },
  { icon: Sun, title: 'Year-Round Traffic', desc: 'Climate-controlled environment means no seasonal dips.' },
  { icon: Train, title: 'Integrated Transit & Hotels', desc: 'Seamlessly connected to light rail and premium lodging.' }
]

export const retailCategories = [
  { icon: Star, name: 'Luxury', pitch: 'Join the world\'s most coveted brands.' },
  { icon: ShoppingBag, name: 'Fashion', pitch: 'Trend-setting apparel and accessories.' },
  { icon: Utensils, name: 'F&B', pitch: 'From casual bites to elevated dining.' },
  { icon: Ticket, name: 'Entertainment', pitch: 'Immersive experiences for all ages.' },
  { icon: Sparkles, name: 'Pop-Up', pitch: 'Test concepts with a massive audience.' },
  { icon: Building2, name: 'Flagship', pitch: 'Make a statement with a premier space.' }
]

export const entertainmentAttractions = [
  { name: 'Nickelodeon Universe', desc: '7 acres of indoor theme park thrills.' },
  { name: 'SEA LIFE Aquarium', desc: '1.3 million gallons of marine wonder.' },
  { name: 'Moose Mountain Mini Golf', desc: '18 holes of North Woods adventure.' },
  { name: 'Rick Bronson\'s House of Comedy', desc: 'Top tier stand-up entertainment.' },
  { name: 'Crayola Experience', desc: 'Colorful family fun and creativity.' },
  { name: 'FlyOver America', desc: 'Breathtaking flight simulation ride.' }
]

export const eventTypes = [
  { icon: Star, name: 'Brand Activations', desc: 'Engage consumers in high-traffic rotunda spaces.' },
  { icon: Mic, name: 'Concerts & Performances', desc: 'Host legendary events in our central court.' },
  { icon: Briefcase, name: 'Corporate Events', desc: 'Premium private spaces for your VIP moments.' }
]

export const sponsorshipTiers = [
  {
    name: 'Presenting Partner',
    benefits: ['Naming rights to premier attractions', 'Dominant digital network presence', 'Exclusive VIP hospitality access', 'Custom integrated marketing campaign'],
    highlight: true
  },
  {
    name: 'Category Partner',
    benefits: ['Category exclusivity in the mall', 'Strategic digital & static signage', 'Experiential activation space', 'Targeted social media integration'],
    highlight: false
  },
  {
    name: 'Activation Partner',
    benefits: ['High-impact short term presence', 'Weekend pop-up opportunities', 'Targeted audience engagement', 'Turnkey setup and support'],
    highlight: false
  }
]

export const leasingTabs = [
  {
    id: 'luxury',
    label: 'Luxury',
    pitch: 'Position your brand alongside global luxury leaders in our highly sought-after premium corridors. Attract high-net-worth visitors looking for exclusive experiences.',
    sqft: '2,500 - 5,000 sq ft available',
    benefits: ['Premium adjacencies', 'High-end finish standards', 'Dedicated VIP parking access']
  },
  {
    id: 'retail',
    label: 'Retail',
    pitch: 'Capture the attention of 40 million annual visitors. Our main retail thoroughfares offer unmatched visibility and foot traffic for established and emerging brands.',
    sqft: '1,000 - 10,000 sq ft available',
    benefits: ['Unmatched foot traffic', 'Flexible floor plans', 'Strategic co-tenancy']
  },
  {
    id: 'fb',
    label: 'F&B',
    pitch: 'Feed a captive audience. From quick-service to fine dining, our culinary destinations are a massive draw for both locals and tourists.',
    sqft: '800 - 4,500 sq ft available',
    benefits: ['Fully vetted infrastructure', 'Patio/open seating options', 'Late-night traffic potential']
  },
  {
    id: 'popup',
    label: 'Pop-Up',
    pitch: 'Test the market with a low-risk, high-reward activation. Perfect for product launches, seasonal offerings, or online brands looking for offline exposure.',
    sqft: 'Kiosk - 1,500 sq ft available',
    benefits: ['Short-term commitments', 'Turnkey solutions', 'Immediate audience feedback']
  }
]
