# Supabase Database Setup Guide

This guide will help you set up the Supabase database for the SiswaJob application.

## Prerequisites

- A Supabase account (already created)
- Supabase URL: `https://cxtdtbevbcwwytwrvcpq.supabase.co`
- Anon Key: Already configured in `.env` file

## Database Setup Steps

### 1. Access Supabase Dashboard

1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Select your project: `cxtdtbevbcwwytwrvcpq`
3. Navigate to **SQL Editor** in the left sidebar

### 2. Run the Migration Script

1. Open the SQL Editor
2. Copy the entire contents of `supabase/migrations/001_initial_schema.sql`
3. Paste it into the SQL Editor
4. Click **Run** to execute the migration

This will create:
- All necessary tables (profiles, services, orders, disputes, reviews)
- Custom types (user_role, order_status, etc.)
- Indexes for performance
- Row Level Security (RLS) policies
- Triggers for automatic profile creation and timestamp updates

### 3. Verify Tables Were Created

1. Go to **Table Editor** in the Supabase Dashboard
2. You should see the following tables:
   - `profiles`
   - `services`
   - `orders`
   - `disputes`
   - `reviews`

### 4. Set Up Authentication

1. Go to **Authentication** > **Settings** in the Supabase Dashboard
2. Configure email authentication:
   - Enable **Email** provider
   - Set up email templates (optional)
   - Configure redirect URLs if needed

3. (Optional) Configure other providers:
   - Google OAuth
   - GitHub OAuth
   - etc.

### 5. Test the Connection

The application is already configured with your Supabase credentials in the `.env` file. You can test the connection by:

1. Starting the development server: `npm run dev`
2. Try registering a new user
3. Check the Supabase Dashboard to see if the user and profile were created

## Database Schema Overview

### Tables

#### `profiles`
- Stores user profile information
- Linked to Supabase `auth.users`
- Contains: name, matric number, phone, role, verification status, wallet balance

#### `services`
- Stores services offered by runners
- Contains: title, description, price, category, active status

#### `orders`
- Stores customer orders
- Contains: customer, runner, service, status, locations, payment info

#### `disputes`
- Stores order disputes
- Contains: order reference, reporter, reason, status, admin decision

#### `reviews`
- Stores customer reviews for runners
- Contains: order reference, reviewer, runner, rating, comment

## Row Level Security (RLS)

All tables have RLS enabled with the following policies:

- **Profiles**: Users can view/update their own profile, view verified runners, admins can view all
- **Services**: Anyone can view active services, runners can manage their own services
- **Orders**: Customers and runners can view their own orders, admins can view all
- **Disputes**: Users can view/create disputes for their orders, admins can view/update all
- **Reviews**: Anyone can view reviews, users can create/update their own reviews

## Important Notes

1. **Profile Creation**: When a user signs up via Supabase Auth, a trigger automatically creates a profile in the `profiles` table.

2. **Wallet Balance**: Runner wallet balances are stored in the `profiles` table. Make sure to handle wallet updates securely.

3. **Verification Status**: Runners need to be verified by admins before they can offer services. The verification process is handled through the admin dashboard.

4. **Order Status Flow**: 
   - `placed` → `accepted` → `picked_up` → `on_the_way` → `delivered` → `completed`
   - Can also be `disputed` or `cancelled` at various stages

5. **Payment Status**: 
   - `held`: Payment is held until order completion
   - `released`: Payment released to runner
   - `refunded`: Payment refunded to customer

## Troubleshooting

### Issue: Tables not created
- Make sure you ran the entire SQL migration script
- Check for any errors in the SQL Editor
- Verify you have the correct permissions

### Issue: RLS blocking queries
- Check that the user is authenticated
- Verify RLS policies are correctly set up
- Check the Supabase logs for specific policy violations

### Issue: Profile not created on signup
- Verify the trigger `on_auth_user_created` was created
- Check Supabase logs for trigger execution errors
- Ensure the function `handle_new_user` exists

## Next Steps

After setting up the database:

1. Create test users through the application registration
2. Create some test services as a runner
3. Test the order flow
4. Set up admin users for verification and dispute management

For more information, refer to the [Supabase Documentation](https://supabase.com/docs).
