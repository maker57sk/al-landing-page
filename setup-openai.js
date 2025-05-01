#!/usr/bin/env node

/**
 * Script to help set up OpenAI API key in .env.local
 * Run with: npm run setup-openai
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Function to ask for OpenAI API key
function askForApiKey() {
  return new Promise((resolve) => {
    rl.question('\n📝 Enter your OpenAI API key (press Enter to skip): ', (apiKey) => {
      resolve(apiKey.trim());
    });
  });
}

// Main function
async function main() {
  console.log('🤖 Setting up OpenAI API key for AI Assessment');
  console.log('==============================================');
  
  // Check if .env.local exists
  const envPath = path.join(__dirname, '.env.local');
  const envExists = fs.existsSync(envPath);
  
  if (!envExists) {
    console.log('❌ .env.local file does not exist.');
    console.log('Please run npm run setup-supabase first or manually create a .env.local file.');
    rl.close();
    return;
  }
  
  // Read the existing .env.local file
  let envContent = fs.readFileSync(envPath, 'utf8');
  
  // Check if OPENAI_API_KEY already exists
  const hasOpenAIKey = envContent.includes('OPENAI_API_KEY=');
  
  if (hasOpenAIKey) {
    console.log('⚠️ OpenAI API key is already configured in .env.local');
    console.log('Existing configuration will be updated.');
  }
  
  // Ask for the API key
  const apiKey = await askForApiKey();
  
  if (!apiKey) {
    console.log('\n⚠️ No API key provided. Adding commented placeholder to .env.local');
    
    // Add commented placeholder if no key is provided
    if (hasOpenAIKey) {
      // Comment out existing key
      envContent = envContent.replace(/OPENAI_API_KEY=.*/g, '# OPENAI_API_KEY=your-openai-api-key-here');
    } else {
      // Add commented placeholder
      if (!envContent.includes('# OpenAI Configuration')) {
        envContent += '\n\n# OpenAI Configuration\n# OPENAI_API_KEY=your-openai-api-key-here\n';
      }
    }
  } else {
    console.log('\n✅ API key received. Updating .env.local...');
    
    if (hasOpenAIKey) {
      // Update existing key
      envContent = envContent.replace(/OPENAI_API_KEY=.*/g, `OPENAI_API_KEY=${apiKey}`);
    } else {
      // Add new key
      if (!envContent.includes('# OpenAI Configuration')) {
        envContent += '\n\n# OpenAI Configuration\n';
      }
      envContent += `OPENAI_API_KEY=${apiKey}\n`;
    }
  }
  
  // Write the updated content
  try {
    fs.writeFileSync(envPath, envContent);
    console.log('✅ .env.local updated successfully!');
    console.log('\n🚀 Next steps:');
    console.log('1. Restart your development server if it\'s running');
    console.log('2. Try the AI assessment at /assessment/start');
  } catch (error) {
    console.error('❌ Error updating .env.local file:', error.message);
  }
  
  rl.close();
}

// Run the main function
main().catch(error => {
  console.error('❌ Setup failed:', error);
  rl.close();
}); 