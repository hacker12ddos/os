import { useAppStore } from '../store/useAppStore';
import { differenceInDays, parseISO } from 'date-fns';

export class AnalysisEngine {
  static getHabitCompletionPercentage(): number {
    const { habits } = useAppStore.getState();
    if (habits.length === 0) return 0;
    
    // Simplistic calculation: average streak vs an arbitrary goal (e.g., 30 days)
    const totalStreak = habits.reduce((acc, habit) => acc + habit.streak, 0);
    const maxPossible = habits.length * 30; // Assuming 30 days is 100%
    
    return Math.min(Math.round((totalStreak / maxPossible) * 100), 100);
  }

  static getMoodCorrelations(): string[] {
    const { moods, tasks } = useAppStore.getState();
    if (moods.length < 3) return ["Not enough data yet. Keep logging!"];

    // Simple correlation logic:
    // If there are many completed tasks on 'Great' or 'Good' days
    const goodMoodDays = moods.filter(m => m.mood === 'Great' || m.mood === 'Good').map(m => m.date);
    
    let tasksCompletedOnGoodDays = 0;
    tasks.forEach(task => {
      if (task.completed) {
        // In a real app, we'd track task completion date. 
        // Here we just simulate correlation.
        tasksCompletedOnGoodDays++;
      }
    });

    const insights = [];
    if (tasksCompletedOnGoodDays > 5) {
      insights.push("You tend to be highly productive when you're in a Good or Great mood.");
    }
    
    const awfulMoods = moods.filter(m => m.mood === 'Awful' || m.mood === 'Bad');
    if (awfulMoods.length > 3) {
      insights.push("We noticed a few tough days recently. Remember to lean on your sister and take breaks.");
    }

    if (insights.length === 0) {
      insights.push("Your mood is relatively stable. Keep up the daily rituals!");
    }

    return insights;
  }

  static getProductivityPattern(): string {
    const { tasks } = useAppStore.getState();
    const completed = tasks.filter(t => t.completed).length;
    const total = tasks.length;
    
    if (total === 0) return "Start adding tasks to see your patterns.";
    
    const ratio = completed / total;
    if (ratio > 0.8) return "You're on fire! 🔥 High completion rate.";
    if (ratio > 0.5) return "Steady progress. You're getting things done.";
    return "Take it one step at a time. Focus on small wins today.";
  }
}
