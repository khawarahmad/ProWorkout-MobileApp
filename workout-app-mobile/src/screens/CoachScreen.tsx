import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
type ChecklistState = {
    cardio: boolean;
    strength: boolean;
    steps: boolean;
    diet: boolean;
    water: boolean;
};

const initialChecklist: ChecklistState = {
    cardio: false,
    strength: false,
    steps: true,
    diet: false,
    water: true,
};

export default function DashboardScreen() {
    const [checklist, setChecklist] = useState<ChecklistState>(initialChecklist);

    const completedCount = useMemo(
        () => Object.values(checklist).filter(Boolean).length,
        [checklist]
    );

    const stepGoal = 10000;
    const currentSteps = 8200;
    const stepProgress = Math.min((currentSteps / stepGoal) * 100, 100);

    const calorieTarget = 2200;
    const caloriesConsumed = 1850;
    const caloriesLeft = calorieTarget - caloriesConsumed;
    const calorieProgress = Math.min((caloriesConsumed / calorieTarget) * 100, 100);

    const protein = { current: 145, target: 170 };
    const carbs = { current: 120, target: 180 };
    const fat = { current: 58, target: 70 };

    const weightNow = 89;
    const weeklyChange = -0.6;
    const workoutSummary = {
        title: 'Cardio + Full Body',
        duration: '60 min',
        details: '30 min treadmill + 5 exercises',
    };

    const coachTip =
        'You are doing well. Hit your protein target tonight and add a short walk to close your step gap.';

    const toggleChecklist = (key: keyof ChecklistState) => {
        setChecklist((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.scrollContent}
                >

                    <View style={styles.header}>
                        {/* Left (Back) */}
                        <Pressable style={styles.headerSide} onPress={() => router.back()}>
                            <Ionicons name="chevron-back" size={22} color="#111827" />
                        </Pressable>

                        {/* Center (Title) */}
                        <View style={styles.headerCenter}>
                            <Text style={styles.title}>Coach</Text>
                            <Text style={styles.subtitle}>Your fitness assistant</Text>
                        </View>

                        {/* Right (Spacer) */}
                        <View style={styles.headerSide} />
                    </View>

                    <View style={styles.card}>
                        <View style={styles.rowBetweenStart}>
                            <View style={styles.workoutTextWrap}>
                                <Text style={styles.cardEyebrow}>Today’s Workout</Text>
                                <Text style={styles.cardTitle}>{workoutSummary.title}</Text>
                                <Text style={styles.cardSubtext}>{workoutSummary.details}</Text>

                                <View style={styles.workoutMetaRow}>
                                    <View style={styles.metaPill}>
                                        <Ionicons name="time-outline" size={14} color="#374151" />
                                        <Text style={styles.metaPillText}>{workoutSummary.duration}</Text>
                                    </View>
                                </View>
                            </View>

                            <Pressable style={styles.primaryButton}>
                                <Text style={styles.primaryButtonText}>Start</Text>
                            </Pressable>
                        </View>
                    </View>

                    <View style={styles.card}>
                        <View style={styles.rowBetweenCenter}>
                            <View>
                                <Text style={styles.cardEyebrow}>Nutrition</Text>
                                <Text style={styles.cardTitle}>{caloriesLeft} kcal left</Text>
                                <Text style={styles.cardSubtext}>
                                    {caloriesConsumed} / {calorieTarget} kcal consumed
                                </Text>
                            </View>

                            <View style={styles.ringWrap}>
                                <View style={styles.ringOuter}>
                                    <View style={[styles.ringInnerFill, { height: `${calorieProgress}%` }]} />
                                    <View style={styles.ringInnerCenter}>
                                        <Text style={styles.ringValue}>{Math.round(calorieProgress)}%</Text>
                                    </View>
                                </View>
                            </View>
                        </View>

                        <View style={styles.macroSection}>
                            <MacroRow label="Protein" current={protein.current} target={protein.target} />
                            <MacroRow label="Carbs" current={carbs.current} target={carbs.target} />
                            <MacroRow label="Fat" current={fat.current} target={fat.target} />
                        </View>
                    </View>

                    <View style={styles.card}>
                        <Text style={styles.cardEyebrow}>Steps</Text>
                        <View style={styles.rowBetweenCenter}>
                            <Text style={styles.bigValue}>{currentSteps.toLocaleString()}</Text>
                            <Text style={styles.smallGoal}>Goal {stepGoal.toLocaleString()}</Text>
                        </View>
                        <ProgressBar progress={stepProgress} />
                        <Text style={styles.cardSubtext}>{stepGoal - currentSteps} steps left to hit today’s goal</Text>
                    </View>

                    <View style={styles.card}>
                        <View style={styles.rowBetweenCenter}>
                            <View>
                                <Text style={styles.cardEyebrow}>Daily Checklist</Text>
                                <Text style={styles.cardTitle}>{completedCount}/5 completed</Text>
                            </View>
                            <View style={styles.smallBadge}>
                                <Text style={styles.smallBadgeText}>{Math.round((completedCount / 5) * 100)}%</Text>
                            </View>
                        </View>

                        <View style={styles.checklistWrap}>
                            <ChecklistRow
                                label="Did cardio"
                                checked={checklist.cardio}
                                onPress={() => toggleChecklist('cardio')}
                            />
                            <ChecklistRow
                                label="Did full body workout"
                                checked={checklist.strength}
                                onPress={() => toggleChecklist('strength')}
                            />
                            <ChecklistRow
                                label="Hit step goal"
                                checked={checklist.steps}
                                onPress={() => toggleChecklist('steps')}
                            />
                            <ChecklistRow
                                label="Stayed on calories"
                                checked={checklist.diet}
                                onPress={() => toggleChecklist('diet')}
                            />
                            <ChecklistRow
                                label="Drank enough water"
                                checked={checklist.water}
                                onPress={() => toggleChecklist('water')}
                            />
                        </View>
                    </View>

                    <View style={styles.card}>
                        <Text style={styles.cardEyebrow}>Weight Trend</Text>
                        <View style={styles.rowBetweenCenter}>
                            <Text style={styles.cardTitle}>{weightNow.toFixed(1)} kg</Text>
                            <Text style={[styles.weightChange, weeklyChange < 0 ? styles.weightDown : styles.weightUp]}>
                                {weeklyChange < 0 ? '' : '+'}{weeklyChange.toFixed(1)} kg this week
                            </Text>
                        </View>

                        <View style={styles.chartWrap}>
                            <View style={styles.chartLine}>
                                {[72, 60, 68, 48, 52, 40, 28].map((height, index) => (
                                    <View key={`${height}-${index}`} style={styles.chartPointColumn}>
                                        <View style={[styles.chartPointBar, { height }]} />
                                    </View>
                                ))}
                            </View>
                        </View>
                    </View>

                    <View style={styles.tipCard}>
                        <View style={styles.tipIconWrap}>
                            <Ionicons name="sparkles-outline" size={18} color="#111827" />
                        </View>
                        <View style={styles.tipTextWrap}>
                            <Text style={styles.tipTitle}>Coach Tip</Text>
                            <Text style={styles.tipText}>{coachTip}</Text>
                        </View>
                    </View>
                </ScrollView>

                <Pressable style={styles.floatingCoachButton}>
                    <Ionicons name="sparkles" size={22} color="#FFFFFF" />
                </Pressable>
            </View>
        </SafeAreaView>
    );
}

type MacroRowProps = {
    readonly label: string;
    readonly current: number;
    readonly target: number;
};

function MacroRow({ label, current, target }: MacroRowProps) {
    const progress = Math.min((current / target) * 100, 100);

    return (
        <View style={styles.macroRowWrap}>
            <View style={styles.rowBetweenCenter}>
                <Text style={styles.macroLabel}>{label}</Text>
                <Text style={styles.macroValue}>
                    {current} / {target}g
                </Text>
            </View>
            <ProgressBar progress={progress} />
        </View>
    );
}

type ProgressBarProps = {
    readonly progress: number;
};

function ProgressBar({ progress }: ProgressBarProps) {
    return (
        <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>
    );
}

type ChecklistRowProps = {
    readonly label: string;
    readonly checked: boolean;
    readonly onPress: () => void;
};

function ChecklistRow({ label, checked, onPress }: ChecklistRowProps) {
    return (
        <Pressable style={styles.checklistRow} onPress={onPress}>
            <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
                {checked ? <Ionicons name="checkmark" size={14} color="#FFFFFF" /> : null}
            </View>
            <Text style={styles.checklistLabel}>{label}</Text>
        </Pressable>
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
    },
    scrollContent: {
        paddingHorizontal: 16,
        paddingTop: 8,
        paddingBottom: 110,
        gap: 16,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    headerSide: {
        width: 40, // same size as button → keeps title centered
        alignItems: 'flex-start',
    },
    headerCenter: {
        flex: 1,
        alignItems: 'center',
    },
    greeting: {
        fontSize: 14,
        color: '#6B7280',
        marginBottom: 4,
    },
    headerTitle: {
        fontSize: 30,
        fontWeight: '700',
        color: '#111827',
    },
    headerSubtitle: {
        marginTop: 4,
        fontSize: 14,
        color: '#6B7280',
    },
    profileButton: {
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        alignItems: 'center',
        justifyContent: 'center',
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 22,
        padding: 16,
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    tipCard: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 12,
        backgroundColor: '#FFFFFF',
        borderRadius: 22,
        padding: 16,
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    tipIconWrap: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#F3F4F6',
        alignItems: 'center',
        justifyContent: 'center',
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
    tipTextWrap: {
        flex: 1,
    },
    tipTitle: {
        fontSize: 15,
        fontWeight: '600',
        color: '#111827',
        marginBottom: 4,
    },
    tipText: {
        fontSize: 14,
        lineHeight: 21,
        color: '#4B5563',
    },
    rowBetweenCenter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 12,
    },
    rowBetweenStart: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: 12,
    },
    workoutTextWrap: {
        flex: 1,
    },
    cardEyebrow: {
        fontSize: 13,
        color: '#6B7280',
        marginBottom: 6,
    },
    cardTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: '#111827',
    },
    cardSubtext: {
        marginTop: 6,
        fontSize: 14,
        color: '#6B7280',
        lineHeight: 20,
    },
    workoutMetaRow: {
        flexDirection: 'row',
        gap: 8,
        marginTop: 14,
    },
    metaPill: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: '#F3F4F6',
        paddingHorizontal: 10,
        paddingVertical: 8,
        borderRadius: 999,
    },
    metaPillText: {
        fontSize: 13,
        color: '#374151',
        fontWeight: '500',
    },
    primaryButton: {
        backgroundColor: '#111827',
        paddingHorizontal: 18,
        paddingVertical: 12,
        borderRadius: 14,
        alignSelf: 'center',
    },
    primaryButtonText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
    },
    ringWrap: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    ringOuter: {
        width: 78,
        height: 78,
        borderRadius: 39,
        backgroundColor: '#F3F4F6',
        overflow: 'hidden',
        justifyContent: 'flex-end',
        alignItems: 'center',
    },
    ringInnerFill: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        backgroundColor: '#111827',
    },
    ringInnerCenter: {
        width: 54,
        height: 54,
        borderRadius: 27,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 2,
    },
    ringValue: {
        fontSize: 13,
        fontWeight: '700',
        color: '#111827',
    },
    macroSection: {
        marginTop: 16,
        gap: 12,
    },
    macroRowWrap: {
        gap: 8,
    },
    macroLabel: {
        fontSize: 14,
        fontWeight: '500',
        color: '#111827',
    },
    macroValue: {
        fontSize: 13,
        color: '#6B7280',
    },
    progressTrack: {
        width: '100%',
        height: 10,
        backgroundColor: '#F3F4F6',
        borderRadius: 999,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: '#111827',
        borderRadius: 999,
    },
    bigValue: {
        fontSize: 28,
        fontWeight: '700',
        color: '#111827',
    },
    smallGoal: {
        fontSize: 13,
        color: '#6B7280',
    },
    smallBadge: {
        minWidth: 46,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 999,
        backgroundColor: '#F3F4F6',
        alignItems: 'center',
    },
    smallBadgeText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#111827',
    },
    checklistWrap: {
        marginTop: 16,
        gap: 10,
    },
    checklistRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingVertical: 6,
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 1.5,
        borderColor: '#D1D5DB',
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkboxChecked: {
        backgroundColor: '#111827',
        borderColor: '#111827',
    },
    checklistLabel: {
        fontSize: 15,
        color: '#111827',
    },
    weightChange: {
        fontSize: 13,
        fontWeight: '600',
    },
    weightDown: {
        color: '#047857',
    },
    weightUp: {
        color: '#B91C1C',
    },
    chartWrap: {
        marginTop: 18,
        height: 90,
        justifyContent: 'flex-end',
    },
    chartLine: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        height: '100%',
    },
    chartPointColumn: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'flex-end',
    },
    chartPointBar: {
        width: 12,
        borderRadius: 999,
        backgroundColor: '#111827',
        opacity: 0.85,
    },
    floatingCoachButton: {
        position: 'absolute',
        right: 20,
        bottom: 26,
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#111827',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.14,
        shadowRadius: 16,
        elevation: 8,
    },
    iconButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
});