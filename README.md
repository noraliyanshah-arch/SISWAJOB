# SiswaJob - UTHM Pagoh Freelancer & Talent Platform

A campus-based marketplace for UTHM Pagoh students to connect with verified student talents and freelancers. This platform replaces informal WhatsApp-based ordering with a secure system offering identity verification, order tracking, and escrow-style payment protection.

## Features

### For Customers
- Browse available services (food pickup, parcel delivery, student services)
- Place orders with secure payment protection
- Real-time order tracking
- Rate and review talents
- Report issues for dispute resolution

### For Talents
- Create and manage service listings
- Accept/reject incoming orders
- Update order status (picked up, on the way, delivered)
- Track earnings and wallet balance
- Withdraw funds to bank account

### For Admins
- Verify talent identities (Matric Card/IC)
- Resolve disputes (refund/release funds)
- Monitor platform activity
- Manage all users

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite
- **Styling:** TailwindCSS
- **State Management:** Zustand
- **Backend:** Supabase (Auth, Database, Realtime)
- **Routing:** React Router v6
- **Icons:** Lucide React
- **Notifications:** React Hot Toast

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd SISWAJOB
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables (optional for demo mode):
```bash
cp .env.example .env
```

Add your Supabase credentials:
```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Demo Mode

The app works in demo mode without Supabase configuration. Use the demo buttons on the login page to access different user roles:

- **Customer Demo:** Browse services and place orders
- **Talent Demo:** Manage services and handle orders  
- **Admin Demo:** Verify talents and resolve disputes

Or use these credentials:
- Email: `customer@uthm.edu.my`, `runner@uthm.edu.my`, or `admin@uthm.edu.my`
- Password: `demo123`

## Deployment to Netlify

### Option 1: Deploy via Netlify CLI

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Build the project:
```bash
npm run build
```

3. Deploy:
```bash
netlify deploy --prod --dir=dist
```

### Option 2: Deploy via Netlify Dashboard

1. Push your code to GitHub
2. Go to [Netlify](https://app.netlify.com)
3. Click "Add new site" > "Import an existing project"
4. Connect your GitHub repository
5. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Add environment variables (if using Supabase):
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
7. Click "Deploy site"

The `netlify.toml` file is already configured for automatic deployment.

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout.tsx       # Main layout with sidebar
│   └── ProtectedRoute.tsx
├── data/
│   └── mockData.ts      # Demo data for testing
├── lib/
│   └── supabase.ts      # Supabase client configuration
├── pages/
│   ├── admin/           # Admin dashboard pages
│   ├── dashboards/      # Role-specific dashboards
│   ├── Login.tsx
│   ├── Register.tsx
│   ├── Dashboard.tsx
│   ├── Services.tsx
│   ├── Orders.tsx
│   ├── OrderDetail.tsx
│   ├── Profile.tsx
│   └── Wallet.tsx
├── store/
│   └── authStore.ts     # Zustand auth state
├── types/
│   └── database.ts      # TypeScript types
├── App.tsx
├── main.tsx
└── index.css            # TailwindCSS styles
```

## Supabase Setup (Optional)

If you want to use Supabase for production:

1. Create a project at [supabase.com](https://supabase.com)

2. Run the following SQL to create tables:

```sql
-- Profiles table
create table profiles (
  id uuid references auth.users primary key,
  full_name text not null,
  matric_number text unique not null,
  phone_number text not null,
  email text not null,
  role text check (role in ('customer', 'runner', 'admin')) default 'customer',
  verification_status text check (verification_status in ('unverified', 'pending', 'verified', 'rejected')) default 'unverified',
  wallet_balance decimal default 0,
  avatar_url text,
  matric_card_url text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Services table
create table services (
  id uuid primary key default uuid_generate_v4(),
  runner_id uuid references profiles not null,
  category text check (category in ('pickup', 'delivery', 'freelance')),
  title text not null,
  description text,
  price decimal not null,
  is_active boolean default true,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Orders table
create table orders (
  id uuid primary key default uuid_generate_v4(),
  customer_id uuid references profiles not null,
  runner_id uuid references profiles,
  service_id uuid references services,
  status text check (status in ('placed', 'accepted', 'picked_up', 'on_the_way', 'delivered', 'completed', 'disputed', 'cancelled')) default 'placed',
  pickup_location text not null,
  delivery_location text not null,
  notes text,
  total_amount decimal not null,
  platform_fee decimal default 0.50,
  payment_status text check (payment_status in ('held', 'released', 'refunded')) default 'held',
  created_at timestamp with time zone default now(),
  accepted_at timestamp with time zone,
  completed_at timestamp with time zone
);

-- Disputes table
create table disputes (
  id uuid primary key default uuid_generate_v4(),
  order_id uuid references orders not null,
  reporter_id uuid references profiles not null,
  reason text not null,
  status text check (status in ('open', 'resolved')) default 'open',
  admin_decision text,
  resolved_at timestamp with time zone,
  created_at timestamp with time zone default now()
);

-- Reviews table
create table reviews (
  id uuid primary key default uuid_generate_v4(),
  order_id uuid references orders not null,
  reviewer_id uuid references profiles not null,
  runner_id uuid references profiles not null,
  rating integer check (rating between 1 and 5),
  comment text,
  created_at timestamp with time zone default now()
);

-- Enable Row Level Security
alter table profiles enable row level security;
alter table services enable row level security;
alter table orders enable row level security;
alter table disputes enable row level security;
alter table reviews enable row level security;
```

3. Set up Row Level Security policies as needed

## License

MIT License - See LICENSE file for details

## Authors

- UTHM Pagoh Student Development Team

---

**SiswaJob** - Connecting UTHM Pagoh Students with Campus Services
