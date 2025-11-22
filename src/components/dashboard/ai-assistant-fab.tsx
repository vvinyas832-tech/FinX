
"use client";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import { AIAssistant } from "./ai-assistant";
import { Transaction } from "@/lib/types";

interface AIAssistantFabProps {
  data: {
    income: number;
    expenses: number;
    savings: number;
    savingsGoal: number;
    expensesByCategory: Record<string, number>;
    allTransactions: Transaction[];
  };
}

export function AIAssistantFab({ data }: AIAssistantFabProps) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="default"
          size="icon"
          className="fixed bottom-8 right-8 h-14 w-14 rounded-full shadow-lg"
        >
          <Sparkles className="h-6 w-6" />
          <span className="sr-only">Open AI Assistant</span>
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              <span>AI Financial Assistant</span>
            </div>
          </SheetTitle>
          <SheetDescription>
            Get personalized financial advice and insights.
          </SheetDescription>
        </SheetHeader>
        <div className="py-4">
            <AIAssistant data={data} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
