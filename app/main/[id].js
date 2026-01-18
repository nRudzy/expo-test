import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Alert, TextInput, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { supabase } from '../../src/services/supabase';
import { Colors } from '../../src/constants/Colors';
import Button from '../../src/components/Button';

export default function EditNote() {
    const { id } = useLocalSearchParams();
    const [content, setContent] = useState('');
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const router = useRouter();

    useEffect(() => {
        fetchNote();
    }, [id]);

    async function fetchNote() {
        const { data, error } = await supabase
            .from('notes')
            .select('*')
            .eq('id', id)
            .single();

        if (error) {
            Alert.alert('Erreur', 'Impossible de charger la note');
            router.back();
        } else {
            setContent(data.content);
        }
        setFetching(false);
    }

    async function updateNote() {
        setLoading(true);
        const { error } = await supabase
            .from('notes')
            .update({ content })
            .eq('id', id);

        if (error) {
            Alert.alert('Erreur', error.message);
        } else {
            router.back();
        }
        setLoading(false);
    }

    async function deleteNote() {
        Alert.alert(
            "Supprimer",
            "Êtes-vous sûr de vouloir supprimer cette note ?",
            [
                { text: "Annuler", style: "cancel" },
                {
                    text: "Supprimer",
                    style: "destructive",
                    onPress: async () => {
                        setLoading(true);
                        const { error } = await supabase.from('notes').delete().eq('id', id);
                        if (error) Alert.alert('Erreur', error.message);
                        else router.back();
                    }
                }
            ]
        );
    }

    if (fetching) return <ActivityIndicator style={{ marginTop: 20 }} />;

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <TextInput
                    style={styles.input}
                    multiline
                    value={content}
                    onChangeText={setContent}
                    textAlignVertical="top"
                />
            </View>
            <Button title="Mettre à jour" onPress={updateNote} loading={loading} />
            <Button title="Supprimer" onPress={deleteNote} type="secondary" />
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
