//这是一个第三方 SDK 初始化层。它的作用是配置并导出一个已经连接好的 Supabase 客户端实例。
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://uoecpxcvxggzvyadqnic.supabase.co';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVvZWNweGN2eGdnenZ5YWRxbmljIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE5ODgxNTcsImV4cCI6MjA4NzU2NDE1N30.o5i1PGdlc5P0lorcpZYaGHGV-GoS0yOPr_vZlfF_n-g';

export const supabase = createClient(supabaseUrl, supabaseKey);
