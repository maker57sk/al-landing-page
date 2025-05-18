# Contact Form API

This API endpoint handles form submissions from the contact page and stores them in a Supabase database.

## Required Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```
# Supabase connection
NEXT_PUBLIC_SUPABASE_URL=https://your-project-url.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

You can get these values from your Supabase project settings > API.

**Important**: The service role key has admin privileges, so keep it secure and never expose it to the client.

## Database Setup

In your Supabase project, create a table called `contacts` with the following schema:

```sql
create table contacts (
  id uuid default uuid_generate_v4() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  email text not null,
  company text,
  phone text,
  message text not null,
  budget text
);
```

Make sure to set the appropriate RLS (Row Level Security) policies to restrict access to this table. 