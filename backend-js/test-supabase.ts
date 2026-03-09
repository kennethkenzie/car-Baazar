import 'dotenv/config';
import { supabase } from './src/lib/supabase';

async function test() {
    console.log('Initial fetch...');
    let res = await supabase.from('User').select('id', { count: 'exact', head: true });
    console.log('1:', res.error?.message || 'OK', res.count);

    console.log('Waiting 12 seconds...');
    await new Promise(r => setTimeout(r, 12000));

    console.log('Testing after delay...');
    res = await supabase.from('User').select('id', { count: 'exact', head: true });
    console.log('2:', res.error?.message || 'OK', res.count);
}

test().catch(console.error);
