import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';



function HomeIcon({ color, size }: Readonly<{ color: string; size: number }>) {
    return <Ionicons name="home-outline" size={size} color={color} />;
}

function FoodIcon({ color, size }: Readonly<{ color: string; size: number }>) {
    return <Ionicons name="restaurant-outline" size={size} color={color} />;
}

function ProgressIcon({ color, size }: Readonly<{ color: string; size: number }>) {
    return <Ionicons name="stats-chart-outline" size={size} color={color} />;
}

function ProfileIcon({ color, size }: Readonly<{ color: string; size: number }>) {
    return <Ionicons name="person-outline" size={size} color={color} />;
}

export default function Layout() {
    return (
        <Tabs screenOptions={{ headerShown: false }}>
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Dashboard',
                    tabBarIcon: HomeIcon,
                }}
            />

            <Tabs.Screen
                name="food"
                options={{
                    title: 'Food',
                    tabBarIcon: FoodIcon,
                }}
            />

            <Tabs.Screen
                name="progress"
                options={{
                    title: 'Progress',
                    tabBarIcon: ProgressIcon,
                }}
            />

            <Tabs.Screen
                name="profile"
                options={{
                    title: 'Profile',
                    tabBarIcon: ProfileIcon,
                }}
            />
        </Tabs>
    );
}