
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "@/components/ui/chart";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Pie, PieChart, Cell, Legend } from "recharts";
import { useMemo } from "react";
import { useAppContext } from "@/context/app-context";
import { LabelList } from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884d8", "#82ca9d"];

export default function StatisticsPage() {
  const { 
    transactions = [],
    totalIncome,
    totalExpenses,
    expensesByCategory = {},
  } = useAppContext();

  const incomeVsExpensesData = [
    { name: "Income", value: totalIncome, fill: "hsl(var(--chart-2))" },
    { name: "Expenses", value: totalExpenses, fill: "hsl(var(--destructive))" },
  ];

  const expenseBreakdownData = useMemo(() => {
    return Object.entries(expensesByCategory || {}).map(([name, value], index) => ({
      name,
      value,
      fill: COLORS[index % COLORS.length]
    }));
  }, [expensesByCategory]);

  const transactionsOverTime = useMemo(() => {
    const data: { [key: string]: { income: number; expenses: number } } = {};
    transactions.forEach(t => {
      // For this example, we'll just use a generic "month"
      const month = "This Month";
      if (!data[month]) {
        data[month] = { income: 0, expenses: 0 };
      }
      if (t.type === 'income') {
        data[month].income += t.amount;
      } else {
        data[month].expenses += t.amount;
      }
    });
    return Object.entries(data).map(([name, values]) => ({ name, ...values }));
  }, [transactions]);

  const noData = transactions.length === 0;

  if (noData) {
    return (
      <div className="flex h-[calc(100vh-10rem)] w-full items-center justify-center">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>No Data Available</CardTitle>
            <CardDescription>
              Please add some transactions on the Dashboard page to see your statistics.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  const chartConfig = useMemo(() => {
    const config: any = {};
    expenseBreakdownData.forEach(item => {
      config[item.name] = {
        label: item.name,
        color: item.fill,
      }
    });
    return config;
  }, [expenseBreakdownData]);

  return (
    <div className="mx-auto grid max-w-7xl auto-rows-max items-start gap-8">
      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Income vs. Expenses</CardTitle>
            <CardDescription>A comparison of your total income and expenses.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={{}}>
              <BarChart data={incomeVsExpensesData} accessibilityLayer>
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
        <Card>
          <CardHeader>
            <CardTitle>Expense Breakdown</CardTitle>
            <CardDescription>How your expenses are distributed across categories.</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-center">
            <ChartContainer
              config={chartConfig}
              className="mx-auto aspect-square h-[250px]"
            >
              <PieChart>
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel />}
                />
                <Pie
                  data={expenseBreakdownData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  innerRadius={60}
                  labelLine={false}
                >
                  <LabelList
                    dataKey="name"
                    className="fill-background"
                    stroke="none"
                    fontSize={12}
                    formatter={(value: string) =>
                      chartConfig[value]?.label
                    }
                  />
                </Pie>
                <ChartLegend
                  content={<ChartLegendContent nameKey="name" />}
                  className="-translate-y-2 flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
                />
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
