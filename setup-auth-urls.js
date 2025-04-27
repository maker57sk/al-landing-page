#!/usr/bin/env node

/**
 * This script helps set up the correct OAuth redirect URLs 
 * for both development and production environments.
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('=== Supabase Auth URL Configuration Helper ===');
console.log('This script will help you configure the correct redirect URLs for OAuth providers.');
console.log('\nInstructions:');
console.log('1. For local development, you need to set NEXT_PUBLIC_APP_URL=http://localhost:3000');
console.log('2. For production, you need to set NEXT_PUBLIC_APP_URL=https://your-vercel-domain.com');
console.log('3. Make sure to add both development and production callback URLs in your OAuth providers\n');

rl.question('What is your production domain? (e.g., aiml-uae.vercel.app): ', (domain) => {
  if (!domain) {
    console.log('No domain provided. Exiting...');
    rl.close();
    return;
  }

  const productionUrl = domain.startsWith('http') ? domain : `https://${domain}`;
  
  console.log(`\n=== URLs to configure in Supabase ===`);
  console.log(`Site URL: ${productionUrl}`);
  console.log(`\n=== URLs to add to OAuth Providers (Google/Microsoft) ===`);
  console.log(`1. ${productionUrl}/auth/callback`);
  console.log(`2. http://localhost:3000/auth/callback`);

  console.log(`\n=== Setting up local environment (.env.local) ===`);
  
  const envPath = path.join(process.cwd(), '.env.local');
  let envContent = '';
  
  try {
    if (fs.existsSync(envPath)) {
      envContent = fs.readFileSync(envPath, 'utf8');
      
      // Check if APP_URL already exists in the file
      if (envContent.includes('NEXT_PUBLIC_APP_URL=')) {
        // Replace the existing APP_URL
        envContent = envContent.replace(
          /NEXT_PUBLIC_APP_URL=.*/,
          'NEXT_PUBLIC_APP_URL=http://localhost:3000'
        );
      } else {
        // Add the APP_URL to the file
        envContent += '\n# Application URL (for redirects)\nNEXT_PUBLIC_APP_URL=http://localhost:3000\n';
      }
    } else {
      // Create a new .env.local file with the APP_URL
      envContent = '# Application URL (for redirects)\nNEXT_PUBLIC_APP_URL=http://localhost:3000\n';
    }
    
    fs.writeFileSync(envPath, envContent);
    console.log('Successfully updated .env.local with NEXT_PUBLIC_APP_URL=http://localhost:3000');
  } catch (error) {
    console.error('Error updating .env.local file:', error);
  }

  console.log(`\n=== Instructions for Vercel Production Setup ===`);
  console.log(`1. Go to your Vercel project settings`);
  console.log(`2. Navigate to the "Environment Variables" section`);
  console.log(`3. Add the following environment variable:`);
  console.log(`   Name: NEXT_PUBLIC_APP_URL`);
  console.log(`   Value: ${productionUrl}`);
  console.log(`4. Save and deploy your application again`);

  console.log(`\n=== Instructions for Supabase Setup ===`);
  console.log(`1. Go to your Supabase dashboard: https://app.supabase.com`);
  console.log(`2. Navigate to Authentication → URL Configuration`);
  console.log(`3. Set Site URL to: ${productionUrl}`);
  console.log(`4. Navigate to Authentication → Providers → Google (and Microsoft)`);
  console.log(`5. Add the redirect URLs mentioned above to each provider`);
  console.log(`6. Update your Google Cloud Console/Azure Portal with the same redirect URLs`);

  rl.close();
});

rl.on('close', () => {
  console.log('\nConfiguration helper completed. Happy coding!');
  process.exit(0);
}); 