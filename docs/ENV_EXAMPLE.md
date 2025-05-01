# Example Environment Configuration (.env.local)

This file shows an example of the environment variables needed for the project.

```bash
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here

# Application URL (for redirects)
NEXT_PUBLIC_APP_URL=http://localhost:3000

# OpenAI Configuration (for assessment recommendations)
OPENAI_API_KEY=your-openai-api-key-here
```

## How to Use

1. Create a `.env.local` file in the root of your project.
2. Copy the above template and replace the placeholder values with your actual credentials.
3. Restart your development server for the changes to take effect.

## Security Notes

- Never commit your `.env.local` file to version control
- Keep your API keys confidential
- For production, set environment variables through your hosting provider's settings 