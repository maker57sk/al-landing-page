# OpenAI Integration Setup

This project now integrates with OpenAI to generate personalized AI recommendations based on user assessment data.

## Configuration

To enable OpenAI integration, you need to add your OpenAI API key to the environment variables:

1. Add the following line to your `.env.local` file:

```
OPENAI_API_KEY=your_openai_api_key_here
```

2. Restart your development server for the changes to take effect.

## Getting an OpenAI API Key

If you don't have an OpenAI API key yet:

1. Sign up or log in at [OpenAI's platform](https://platform.openai.com/)
2. Navigate to the API Keys section
3. Create a new API key
4. Copy the key (make sure to save it securely as OpenAI will only show it once)

## How It Works

The assessment results endpoint (`/api/assessment/results`) now uses OpenAI to generate personalized recommendations based on the assessment data. If OpenAI is not configured, the system falls back to pre-defined recommendations.

The integration:
1. Takes the user's assessment data
2. Formats it into a structured prompt for OpenAI
3. Calls OpenAI's API to generate tailored recommendations
4. Saves the results to the database (if Supabase is configured)
5. Returns the personalized recommendations to the user

## Models Used

The integration defaults to using the `gpt-4o` model. If you need to use a different model, you can modify the model name in the `src/app/api/assessment/results/route.ts` file. 