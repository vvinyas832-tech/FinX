
"use client";

import { useAppContext } from "@/context/app-context";
import { FinancialSummary } from "@/components/dashboard/financial-summary";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";

export default function SavingsPage() {
    const { totalIncome, totalExpenses, netSavings } = useAppContext();

    const savingsData = [
        { name: "Income", value: totalIncome, fill: "hsl(var(--chart-2))" },
        { name: "Expenses", value: totalExpenses, fill: "hsl(var(--destructive))" },
        { name: "Savings", value: netSavings, fill: "hsl(var(--primary))" },
    ];
    
    const noData = totalIncome === 0 && totalExpenses === 0;

    if (noData) {
        return (
          <div className="flex h-[calc(100vh-10rem)] w-full items-center justify-center">
            <Card className="max-w-md">
              <CardHeader>
                <CardTitle>No Data Available</CardTitle>
                <CardDescription>
                  Please add some transactions on the Dashboard page to see your savings information.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        );
    }

    return (
        <div className="mx-auto grid max-w-4xl auto-rows-max items-start gap-8">
            <FinancialSummary income={totalIncome} expenses={totalExpenses} savings={netSavings} />

            <Card>
                <CardHeader>
                    <CardTitle>Savings Overview</CardTitle>
                    <CardDescription>
                        Here is a visual breakdown of your income, expenses, and savings.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={{}}>
                        <BarChart data={savingsData} accessibilityLayer>
                            <CartesianGrid vertical={false} />
                            <XAxis dataKey="name" tickLine={false} tickMargin={10} axisLine={false} />
                            <YAxis tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value}`} />
                            <ChartTooltip
                                cursor={false}
                                content={<ChartTooltipContent indicator="dot" />}
                            />
                            <Bar dataKey="value" radius={8} />
                        </BarChart>
                    </ChartContainer>
                </CardContent>
            </Card>
        </div>
    );
}
