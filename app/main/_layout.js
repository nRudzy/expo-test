import { Stack } from 'expo-router';
import { Colors } from '../../src/constants/Colors';
import { Button } from 'react-native';
import { useAuth } from '../../src/contexts/AuthContext';

export default function MainLayout() {
    const { signOut } = useAuth();

    return (
        <Stack screenOptions={{
            headerStyle: { backgroundColor: Colors.primary },
            headerTintColor: Colors.white,
        }}>
            <Stack.Screen
                name="home"
                options={{
                    title: 'Mes Notes',
                    headerRight: () => (
                        <Button
                            onPress={signOut}
                            title="Déconnexion"
                            color={Colors.white}
                        />
                    ),
                }}
            />
            <Stack.Screen
                name="create"
                options={{ title: 'Nouvelle Note' }}
            />
            <Stack.Screen
                name="[id]"
                options={{ title: 'Modifier Note' }}
            />
        </Stack>
    );
}
