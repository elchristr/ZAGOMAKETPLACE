import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ztoazedusbciddplbepl.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp0b2F6ZWR1c2JjaWRkcGxiZXBsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM4NDY3NDMsImV4cCI6MjA3OTQyMjc0M30.WYYs5jjzfEKTheoR2vgRISQiElSFok-9kQIO8y_frdQ';

export const supabase = createClient(supabaseUrl, supabaseKey);