// Simple debug plugin for Netlify builds
const fs = require('fs');
const path = require('path');

module.exports = {
  onPreBuild: ({ utils }) => {
    console.log('Debug Plugin: Starting pre-build check');
    
    // Check if Netlify functions directory exists
    const functionsDir = path.join(process.cwd(), 'netlify', 'functions');
    if (fs.existsSync(functionsDir)) {
      console.log(`Functions directory exists at: ${functionsDir}`);
      
      // List function files
      const files = fs.readdirSync(functionsDir);
      console.log('Function files:', files);
      
      // Check for package.json
      const pkgPath = path.join(functionsDir, 'package.json');
      if (fs.existsSync(pkgPath)) {
        console.log('Function package.json exists');
      } else {
        utils.build.failBuild('Function package.json is missing');
      }
    } else {
      utils.build.failBuild('Functions directory is missing');
    }
    
    // Check environment variables (without revealing values)
    console.log('NEXT_PUBLIC_SUPABASE_URL set:', !!process.env.NEXT_PUBLIC_SUPABASE_URL);
    console.log('NEXT_PUBLIC_SUPABASE_ANON_KEY set:', !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
    
    // Check for _redirects file
    const redirectsPath = path.join(process.cwd(), 'public', '_redirects');
    if (fs.existsSync(redirectsPath)) {
      console.log('_redirects file exists');
    } else {
      utils.build.failBuild('_redirects file is missing');
    }
  },
  
  onBuild: ({ utils }) => {
    console.log('Debug Plugin: Build completed');
  },
  
  onPostBuild: ({ utils }) => {
    console.log('Debug Plugin: Starting post-build checks');
    
    // Check if .next directory exists
    const nextDir = path.join(process.cwd(), '.next');
    if (fs.existsSync(nextDir)) {
      console.log('.next directory exists');
    } else {
      utils.build.failBuild('.next directory is missing');
    }
    
    // Copy _redirects to the publish directory if using @netlify/plugin-nextjs
    try {
      const redirectsPath = path.join(process.cwd(), 'public', '_redirects');
      const targetPath = path.join(process.cwd(), '.next', '_redirects');
      
      if (fs.existsSync(redirectsPath)) {
        fs.copyFileSync(redirectsPath, targetPath);
        console.log('Copied _redirects to .next directory');
      }
    } catch (err) {
      console.error('Error copying _redirects:', err);
    }
  }
}; 