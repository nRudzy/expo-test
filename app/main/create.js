import React, { useState } from 'react';
import { View, StyleSheet, Alert, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { supabase } from '../../src/services/supabase';
import { Colors } from '../../src/constants/Colors';
import Button from '../../src/components/Button';
import { useAuth } from '../../src/contexts/AuthContext';

export default function CreateNote() {
    const [content, setContent] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const { session } = useAuth();

    async function saveNote() {
        if (!content.trim()) return;
        if (!session?.user?.id) {
            Alert.alert('Session expirée', 'Reconnectez-vous pour enregistrer une note.');
            return;
        }

        setLoading(true);
        const { error } = await supabase
            .from('notes')
            .insert([
                { content: content.trim(), user_id: session.user.id },
            ]);

        if (error) {
            Alert.alert('Erreur', error.message);
        } else {
            router.back();
        }
        setLoading(false);
    }

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <TextInput
                    style={styles.input}
                    placeholder="Écrivez votre note ici..."
                    multiline
                    value={content}
                    onChangeText={setContent}
                    textAlignVertical="top"
                    autoFocus
                />
            </View>
            <Button title="Enregistrer" onPress={saveNote} loading={loading} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: Colors.background,
    },
    card: {
        backgroundColor: Colors.white,
        borderRadius: 8,
        padding: 16,
        marginBottom: 16,
        flex: 1,
        maxHeight: 300,
    },
    input: {
        fontSize: 16,
        color: Colors.text,
        flex: 1,
    },
});
