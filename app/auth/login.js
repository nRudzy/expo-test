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
import { Link } from 'expo-router';
import { supabase } from '../../src/services/supabase';
import Button from '../../src/components/Button';
import Input from '../../src/components/Input';
import { Colors } from '../../src/constants/Colors';
import { getAuthErrorMessage } from '../../src/utils/authErrors';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const isFormIncomplete = !email.trim() || !password;

    async function signIn() {
        if (isFormIncomplete || loading) return;

        Keyboard.dismiss();
        setLoading(true);

        try {
            const { error } = await supabase.auth.signInWithPassword({
                email: email.trim(),
                password,
            });

            if (error) throw error;
        } catch (error) {
            Alert.alert('Connexion impossible', getAuthErrorMessage(error));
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
                            <Text style={styles.title}>Connexion</Text>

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
                                placeholder="******"
                                secureTextEntry
                                autoComplete="password"
                                textContentType="password"
                                returnKeyType="done"
                                onSubmitEditing={signIn}
                            />

                            <View style={styles.spacer} />

                            <Button
                                title="Se connecter"
                                onPress={signIn}
                                loading={loading}
                                disabled={isFormIncomplete}
                            />

                            <Link href="/auth/register" asChild>
                                <Button title="Créer un compte" type="secondary" />
                            </Link>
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
