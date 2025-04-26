#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('\n========================================');
console.log('🔧 Supabase Setup Helper for AIML UAE 🔧');
console.log('========================================\n');
console.log('This script will help you set up Supabase for your project.\n');
console.log('Follow these steps:');
console.log('1. Create a Supabase project at https://app.supabase.com');
console.log('2. Retrieve your project URL and anon key from the API settings');
console.log('3. Enter these values below\n');

// Check if .env.local already exists
const envPath = path.join(__dirname, '.env.local');
const envExists = fs.existsSync(envPath);

if (envExists) {
  console.log('⚠️  WARNING: .env.local already exists!');
  rl.question('Do you want to overwrite it? (y/n): ', (answer) => {
    if (answer.toLowerCase() === 'y') {
      promptForCredentials();
    } else {
      console.log('\n❌ Setup cancelled. Your .env.local file remains unchanged.');
      rl.close();
    }
  });
} else {
  promptForCredentials();
}

function promptForCredentials() {
  rl.question('Enter your Supabase URL (https://your-project-id.supabase.co): ', (supabaseUrl) => {
    if (!supabaseUrl) {
      console.log('❌ Supabase URL is required. Please try again.');
      return promptForCredentials();
    }

    rl.question('Enter your Supabase anon key: ', (supabaseKey) => {
      if (!supabaseKey) {
        console.log('❌ Supabase anon key is required. Please try again.');
        return promptForCredentials();
      }

      // Create .env.local file
      const envContent = `# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=${supabaseUrl}
NEXT_PUBLIC_SUPABASE_ANON_KEY=${supabaseKey}
`;

      try {
        fs.writeFileSync(envPath, envContent);
        console.log('\n✅ .env.local file created successfully!');
        console.log('\nNext steps:');
        console.log('1. Run the SQL setup script in your Supabase SQL Editor:');
        console.log('   - Open your Supabase dashboard');
        console.log('   - Go to the SQL Editor section');
        console.log('   - Copy and paste the contents of supabase.sql');
        console.log('   - Run the script to create all necessary tables');
        console.log('\n2. Restart your development server:');
        console.log('   npm run dev');
        console.log('\n🚀 Your Supabase integration is now set up!');
      } catch (error) {
        console.error('❌ Error creating .env.local file:', error.message);
      }

      rl.close();
    });
  });
}

rl.on('close', () => {
  process.exit(0);
}); 