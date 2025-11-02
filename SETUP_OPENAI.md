# Setting Up OpenAI API Key for Supabase Edge Function

To use the Emergency AI Vet feature, you need to configure your OpenAI API key in Supabase.

## Steps:

1. Go to your Supabase project dashboard
2. Navigate to **Settings** → **Edge Functions**
3. Scroll down to **Environment Variables**
4. Add a new environment variable:
   - **Name**: `OPENAI_API_KEY`
   - **Value**: Your OpenAI API key (starts with `sk-...`)
5. Click **Save**

## Important Notes:

- The API key you added to `.env` is for local development only
- For production/deployed Supabase functions, you must set the environment variable in the Supabase dashboard
- The edge function at `supabase/functions/realtime-token/` will use this environment variable
- Make sure your OpenAI account has sufficient credits and rate limits enabled

## Testing:

After setting the environment variable, the Emergency AI Vet feature should work when deployed. The 429 rate limit errors will be handled gracefully, and audio conversation will continue even if transcription temporarily fails.

