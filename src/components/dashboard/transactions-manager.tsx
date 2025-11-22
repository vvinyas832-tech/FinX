
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { Transaction } from "@/lib/types";
import { DollarSign, Landmark } from "lucide-react";

interface TransactionsManagerProps {
  transactions?: Transaction[];
  addTransaction: (transaction: Omit<Transaction, "id">) => void;
}

const formSchema = z.object({
  category: z.string().min(2, { message: "Must be at least 2 characters." }),
  amount: z.coerce.number().positive({ message: "Must be a positive number." }),
});

const TransactionForm = ({ type, addTransaction }: { type: 'income' | 'expense', addTransaction: TransactionsManagerProps['addTransaction'] }) => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { category: "", amount: "" as any },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    addTransaction({ ...values, type });
    form.reset();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-end gap-4">
        <FormField
          control={form.control}
          name="category"
          render={({ field }) => (
            <FormItem className="flex-1">
              <FormLabel>{type === 'income' ? 'Source' : 'Category'}</FormLabel>
              <FormControl>
                <Input placeholder={type === 'income' ? "e.g., Salary" : "e.g., Groceries"} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="amount"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Amount</FormLabel>
              <FormControl>
                <Input type="number" placeholder="0.00" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">Add</Button>
      </form>
    </Form>
  )
}

const TransactionsTable = ({ transactions }: { transactions: Transaction[] }) => {
  return (
    <ScrollArea className="h-72">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Category / Source</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {transactions.length > 0 ? (
            transactions.map((t) => (
              <TableRow key={t.id}>
                <TableCell className="font-medium">{t.category}</TableCell>
                <TableCell className="text-right">₹{t.amount.toFixed(2)}</TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={2} className="text-center text-muted-foreground">
                No transactions yet.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </ScrollArea>
  );
};

export function TransactionsManager({ transactions = [], addTransaction }: TransactionsManagerProps) {
  const incomeTransactions = transactions.filter((t) => t.type === 'income');
  const expenseTransactions = transactions.filter((t) => t.type === 'expense');

  return (
    <Card>
      <CardHeader>
        <CardTitle>Transaction Manager</CardTitle>
        <CardDescription>
          Log your income and expenses to keep track of your finances.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="expenses">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="expenses">Expenses</TabsTrigger>
            <TabsTrigger value="income">Income</TabsTrigger>
          </TabsList>
          <TabsContent value="expenses" className="space-y-4 pt-4">
            <TransactionForm type="expense" addTransaction={addTransaction} />
            <TransactionsTable transactions={expenseTransactions} />
          </TabsContent>
          <TabsContent value="income" className="space-y-4 pt-4">
            <TransactionForm type="income" addTransaction={addTransaction} />
            <TransactionsTable transactions={incomeTransactions} />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
