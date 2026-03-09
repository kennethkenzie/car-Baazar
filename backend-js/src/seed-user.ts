import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { supabase } from './lib/supabase';

async function main() {
    const email = 'admin@carbaazar.com';
    const password = 'admin123456Pp';
    const hashedPassword = await bcrypt.hash(password, 10);

    console.log(`Checking if user ${email} exists...`);

    const { data: existing, error: existingError } = await supabase
        .from('User')
        .select('*')
        .eq('email', email)
        .maybeSingle();

    if (existingError) {
        console.error('Error fetching user:', existingError);
        throw existingError;
    }

    if (existing) {
        console.log('Admin user already exists. Updating password...');
        const { error: updateError } = await supabase
            .from('User')
            .update({ password: hashedPassword, name: 'Car Baazar Admin' })
            .eq('id', existing.id);

        if (updateError) throw updateError;
        console.log('Admin user updated successfully.');
    } else {
        console.log('Creating new admin user...');
        const { error: insertError } = await supabase
            .from('User')
            .insert({
                email,
                name: 'Car Baazar Admin',
                password: hashedPassword,
                role: 'ADMIN',
            });

        if (insertError) {
            console.error('Error creating user:', insertError);
            throw insertError;
        }
        console.log('Admin user created successfully.');
    }
}

main()
    .catch((e) => {
        console.error('Seed failed:', e);
        process.exit(1);
    })
    .finally(() => {
        console.log('Seed process finished.');
    });
