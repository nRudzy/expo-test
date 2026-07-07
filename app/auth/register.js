import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { supabase } from '../../src/services/supabase';
import Button from '../../src/components/Button';
import Input from '../../src/components/Input';
import { Colors } from '../../src/constants/Colors';

export default function Register() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    async function signUp() {
        setLoading(true);
        const { error } = await supabase.auth.signUp({
            email,
            password,
        });

        if (error) {
            Alert.alert('Erreur', error.message);
        } else {
            Alert.alert('Succès', 'Vérifiez vos emails pour confirmer votre compte (ou connectez-vous si l\'email confirm est désactivé).');
            router.back();
        }
        setLoading(false);
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>Créer un compte</Text>

                <Input
                    label="Email"
                    value={email}
                    onChangeText={setEmail}
                    placeholder="votre@email.com"
                    autoCapitalize="none"
                    autoComplete="email"
                    keyboardType="email-address"
                    textContentType="emailAddress"
                />

                <Input
                    label="Mot de passe"
                    value={password}
                    onChangeText={setPassword}
                    placeholder="******"
                    secureTextEntry
                    autoComplete="new-password"
                    textContentType="newPassword"
                />

                <View style={styles.spacer} />

                <Button title="S'inscrire" onPress={signUp} loading={loading} />

                <Button title="Retour" onPress={() => router.back()} type="secondary" />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    content: {
        padding: 20,
        justifyContent: 'center',
        flex: 1,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: Colors.text,
        marginBottom: 30,
        textAlign: 'center',
    },
    spacer: {
        height: 20,
    },
});
