import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = "https://yqvmvxqowgvgereyjuuk.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inlxdm12eHFvd2d2Z2VyZXlqdXVrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQzMjAzNTAsImV4cCI6MjA3OTg5NjM1MH0.3gu3EzS8lhsHr0QVSExeAQMrwadENbftTFPlQm8S4a4";
export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
