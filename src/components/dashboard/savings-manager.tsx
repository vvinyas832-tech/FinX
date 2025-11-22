"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Target } from 'lucide-react';

interface SavingsManagerProps {
  savingsGoal: number;
  onGoalChange: (goal: number) => void;
  currentSavings: number;
}

export function SavingsManager({ savingsGoal, onGoalChange, currentSavings }: SavingsManagerProps) {
  const progress = savingsGoal > 0 ? (currentSavings / savingsGoal) * 100 : 0;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Target className="h-5 w-5 text-primary" />
          <CardTitle>Savings Goals</CardTitle>
        </div>
        <CardDescription>Set and monitor your monthly savings goal.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="savings-goal">Monthly Savings Goal</Label>
          <Input
            id="savings-goal"
            type="number"
            placeholder="e.g., 500"
            value={savingsGoal || ''}
            onChange={(e) => onGoalChange(Number(e.target.value) > 0 ? Number(e.target.value) : 0)}
          />
        </div>
        {savingsGoal > 0 && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-muted-foreground">
              <span className="font-medium">Progress</span>
              <span>
                ₹{currentSavings > 0 ? currentSavings.toFixed(2) : '0.00'} / ₹{savingsGoal.toFixed(2)}
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
