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

// Public Supabase config for the mes-notes project.
const SUPABASE_URL = 'https://tkdaogcnhmqmdzuaxpni.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_6PSpWjuupF2fAv0FuGoIwA_-tAVK9wl';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
        storage: Platform.OS === 'web' ? localStorage : ExpoSecureStoreAdapter, // Web vs Mobile handling
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
    },
});
