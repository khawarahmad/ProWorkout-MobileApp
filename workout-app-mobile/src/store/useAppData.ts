import { useState } from 'react';

export type ChecklistState = {
  readonly cardio: boolean;
  readonly strength: boolean;
  readonly steps: boolean;
  readonly diet: boolean;
  readonly water: boolean;
};

export function useAppData() {
  const [checklist, setChecklist] = useState<ChecklistState>({
    cardio: false,
    strength: false,
    steps: true,
    diet: false,
    water: true,
  });

  const toggleChecklist = (key: keyof ChecklistState) => {
    setChecklist((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return {
    user: {
      currentWeightKg: 89,
      goalWeightKg: 79,
    },
    today: {
      currentSteps: 8200,
      stepGoal: 10000,
      caloriesConsumed: 1850,
      calorieTarget: 2200,
      protein: { current: 145, target: 170 },
      carbs: { current: 120, target: 180 },
      fat: { current: 58, target: 70 },
      weeklyWeightChangeKg: -0.6,
    },
    workout: {
      title: 'Cardio + Full Body',
      duration: '60 min',
      details: '30 min treadmill + 5 exercises',
    },
    checklist,
    toggleChecklist,
  };
}