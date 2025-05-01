# Studio

Studio is a [Tailwind Plus](https://tailwindcss.com/plus) site template built using [Tailwind CSS](https://tailwindcss.com) and [Next.js](https://nextjs.org).

## Getting started

To get started with this template, first install the npm dependencies:

```bash
npm install
```

Next, run the development server:

```bash
npm run dev
```

Finally, open [http://localhost:3000](http://localhost:3000) in your browser to view the website.

## Supabase Integration

This project is integrated with [Supabase](https://supabase.com/) for database and backend functionality.

### Setting up Supabase

1. Create a new Supabase project at [https://app.supabase.com](https://app.supabase.com)

2. Create a `.env.local` file in the root of your project with your Supabase credentials:

```bash
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

3. Run the SQL setup script in the Supabase SQL Editor:
   - Go to the SQL Editor in your Supabase dashboard
   - Copy the contents of `supabase.sql` from this project
   - Run the script to create the necessary tables and policies

### Database Schema

The project uses two main tables:
- `assessments`: Stores user assessment data
- `recommendations`: Stores AI-generated recommendations linked to assessments

### Troubleshooting Supabase Connection

If you're having issues with Supabase data not appearing in your tables:

1. **Test your connection**: Run the test script to verify your Supabase connection
   ```bash
   npm run test-supabase
   ```

2. **Check for RLS issues**: Make sure Row Level Security (RLS) policies are correctly set up
   - Run the updated `supabase.sql` script which includes proper RLS policies
   - Verify that you have an INSERT policy: `"Anyone can insert assessments"`

3. **Quick fix for Row Level Security (RLS) issues**:
   If you see this error: `"new row violates row-level security policy for table "assessments""`
   
   - Go to your [Supabase Dashboard](https://app.supabase.com)
   - Select your project
   - Go to SQL Editor
   - Run this SQL to fix the policies:
     ```sql
     -- Allow public insert access to assessments (no auth needed)
     DROP POLICY IF EXISTS "Anyone can insert assessments" ON assessments;
     CREATE POLICY "Anyone can insert assessments" 
       ON assessments FOR INSERT 
       WITH CHECK (true);
       
     -- Allow public read access for testing
     DROP POLICY IF EXISTS "Public read access to assessments" ON assessments;
     CREATE POLICY "Public read access to assessments" 
       ON assessments FOR SELECT 
       USING (true);
     ```
   - Alternatively, run the full `fix-rls.sql` script from this project

4. **Verify environment variables**: Check that your `.env.local` file contains the correct values
   ```bash
   npm run setup-supabase
   ```
   
5. **Check browser console**: Look for any Supabase-related errors in your browser's developer console

6. **View server logs**: Check your terminal output for detailed error messages from Supabase operations

7. **Restart your development server**: Sometimes a simple restart can fix issues
   ```bash
   npm run dev
   ```

## OpenAI Integration

This project now integrates with OpenAI to generate personalized AI recommendations based on assessment data.

### Setting up OpenAI

1. Get an API key from [OpenAI's platform](https://platform.openai.com/)

2. Add your OpenAI API key to your `.env.local` file:
   ```bash
   # OpenAI Configuration
   OPENAI_API_KEY=your_openai_api_key_here
   ```

3. Restart your development server for the changes to take effect

For more details on the OpenAI integration, see the [OpenAI Setup Documentation](./docs/OPENAI_SETUP.md).

## Customizing

You can start editing this template by modifying the files in the `/src` folder. The site will auto-update as you edit these files.

## License

This site template is a commercial product and is licensed under the [Tailwind Plus license](https://tailwindcss.com/plus/license).

## Learn more

To learn more about the technologies used in this site template, see the following resources:

- [Tailwind CSS](https://tailwindcss.com/docs) - the official Tailwind CSS documentation
- [Next.js](https://nextjs.org/docs) - the official Next.js documentation
- [Framer Motion](https://www.framer.com/docs/) - the official Framer Motion documentation
- [MDX](https://mdxjs.com/) - the official MDX documentation
- [Supabase](https://supabase.com/docs) - the official Supabase documentation
