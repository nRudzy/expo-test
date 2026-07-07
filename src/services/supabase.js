import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

// Storage adapter to persist sessions
const ExpoSecureStoreAdapter = {
    getItem: (key) => {
        return SecureStore.getItemAsync(key);
    },
    setItem: (key, value) => {
        return SecureStore.setItemAsync(key, value);
    },
    removeItem: (key) => {
        return SecureStore.deleteItemAsync(key);
    },
};

// Replace these with your project details from Supabase > Project Settings > API
const SUPABASE_URL = 'https://twfnzcbpqirqmjjlpyqe.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR3Zm56Y2JwcWlycW1qamxweXFlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg3MjE4MTgsImV4cCI6MjA4NDI5NzgxOH0.IFcLUEAP2IX-X2z-faHL-gtV8tFg1ewb6Jn1sYdxeu0';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
        storage: Platform.OS === 'web' ? localStorage : ExpoSecureStoreAdapter, // Web vs Mobile handling
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
    },
});
