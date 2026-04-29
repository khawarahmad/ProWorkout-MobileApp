import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function WorkoutScreen() {
    const exercises = [
        { name: 'Treadmill Intervals', detail: '30 min · Incline 5 · Alternate pace' },
        { name: 'Leg Press', detail: '3 sets × 10–12 reps' },
        { name: 'Chest Press', detail: '3 sets × 10–12 reps' },
        { name: 'Lat Pulldown', detail: '3 sets × 10–12 reps' },
        { name: 'Shoulder Press', detail: '2–3 sets × 10–12 reps' },
        { name: 'Plank', detail: '3 rounds × 30–45 sec' },
    ];

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <View style={styles.header}>
                    <Pressable style={styles.headerSide} onPress={() => router.back()}>
                        <Ionicons name="chevron-back" size={22} color="#111827" />
                    </Pressable>

                    <View style={styles.headerCenter}>
                        <Text style={styles.title}>Workout</Text>
                        <Text style={styles.subtitle}>Today’s session</Text>
                    </View>

                    <View style={styles.headerSide} />
                </View>

                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
                    <View style={styles.heroCard}>
                        <Text style={styles.eyebrow}>Today</Text>
                        <Text style={styles.heroTitle}>Cardio + Full Body</Text>
                        <Text style={styles.heroSubtext}>60 min total · Keep the pace controlled and clean</Text>
                    </View>

                    {exercises.map((exercise) => (
                        <View key={exercise.name} style={styles.exerciseCard}>
                            <Text style={styles.exerciseTitle}>{exercise.name}</Text>
                            <Text style={styles.exerciseDetail}>{exercise.detail}</Text>
                        </View>
                    ))}

                    <Pressable style={styles.completeButton}>
                        <Text style={styles.completeButtonText}>Mark Workout Complete</Text>
                    </Pressable>
                </ScrollView>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
        paddingHorizontal: 16,
        paddingTop: 8,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    headerSide: {
        width: 40,
        alignItems: 'flex-start',
    },
    headerCenter: {
        flex: 1,
        alignItems: 'center',
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
        color: '#111827',
    },
    subtitle: {
        fontSize: 12,
        color: '#6B7280',
        marginTop: 2,
    },
    content: {
        paddingBottom: 40,
        gap: 14,
    },
    heroCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 22,
        padding: 16,
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    eyebrow: {
        fontSize: 13,
        color: '#6B7280',
        marginBottom: 6,
    },
    heroTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: '#111827',
    },
    heroSubtext: {
        marginTop: 6,
        fontSize: 14,
        color: '#6B7280',
    },
    exerciseCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 18,
        padding: 16,
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    exerciseTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#111827',
    },
    exerciseDetail: {
        marginTop: 6,
        fontSize: 14,
        color: '#6B7280',
    },
    completeButton: {
        marginTop: 10,
        backgroundColor: '#111827',
        borderRadius: 16,
        paddingVertical: 14,
        alignItems: 'center',
    },
    completeButtonText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '600',
    },
});