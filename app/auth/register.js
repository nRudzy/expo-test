import React, { useState } from 'react';
import {
    Alert,
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TouchableWithoutFeedback,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { supabase } from '../../src/services/supabase';
import Button from '../../src/components/Button';
import Input from '../../src/components/Input';
import { Colors } from '../../src/constants/Colors';
import { getAuthErrorMessage } from '../../src/utils/authErrors';

export default function Register() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const isFormIncomplete = !email.trim() || password.length < 6;

    async function signUp() {
        if (isFormIncomplete || loading) return;

        Keyboard.dismiss();
        setLoading(true);

        try {
            const { error } = await supabase.auth.signUp({
                email: email.trim(),
                password,
            });

            if (error) throw error;

            Alert.alert(
                'Compte créé',
                "Vérifiez vos emails pour confirmer votre compte, ou connectez-vous si la confirmation email est désactivée."
            );
            router.back();
        } catch (error) {
            Alert.alert('Inscription impossible', getAuthErrorMessage(error));
        } finally {
            setLoading(false);
        }
    }

    return (
        <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
            <KeyboardAvoidingView
                style={styles.keyboardView}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
                    <ScrollView
                        contentContainerStyle={styles.content}
                        keyboardShouldPersistTaps="handled"
                    >
                        <View style={styles.form}>
                            <Text style={styles.title}>Créer un compte</Text>

                            <Input
                                label="Email"
                                value={email}
                                onChangeText={setEmail}
                                placeholder="votre@email.com"
                                autoCapitalize="none"
                                autoComplete="email"
                                autoCorrect={false}
                                keyboardType="email-address"
                                textContentType="emailAddress"
                                returnKeyType="next"
                            />

                            <Input
                                label="Mot de passe"
                                value={password}
                                onChangeText={setPassword}
                                placeholder="6 caractères minimum"
                                secureTextEntry
                                autoComplete="new-password"
                                textContentType="newPassword"
                                returnKeyType="done"
                                onSubmitEditing={signUp}
                            />

                            <View style={styles.spacer} />

                            <Button
                                title="S'inscrire"
                                onPress={signUp}
                                loading={loading}
                                disabled={isFormIncomplete}
                            />

                            <Button title="Retour" onPress={() => router.back()} type="secondary" />
                        </View>
                    </ScrollView>
                </TouchableWithoutFeedback>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    keyboardView: {
        flex: 1,
    },
    content: {
        flexGrow: 1,
        justifyContent: 'center',
        padding: 20,
    },
    form: {
        width: '100%',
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
