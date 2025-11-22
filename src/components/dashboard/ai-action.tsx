"use client";

import { useState, useTransition, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Loader2, Sparkles } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";

interface AIActionProps<TInput, TOutput> {
  title: string;
  description: string;
  action: (input: TInput) => Promise<TOutput>;
  inputData: TInput;
  renderResult: (result: TOutput) => ReactNode;
  children?: ReactNode;
  disabled?: boolean;
}

export function AIAction<TInput, TOutput>({
  title,
  description,
  action,
  inputData,
  renderResult,
  children,
  disabled = false,
}: AIActionProps<TInput, TOutput>) {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<TOutput | null>(null);
  const { toast } = useToast();

  const handleAction = () => {
    setResult(null);
    startTransition(async () => {
      try {
        const res = await action(inputData);
        setResult(res);
      } catch (e) {
        console.error(e);
        toast({
          variant: "destructive",
          title: "AI Assistant Error",
          description: "There was an issue processing your request.",
        });
      }
    });
  };

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <h4 className="font-medium">{title}</h4>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      {children}
      <Button onClick={handleAction} disabled={isPending || disabled} size="sm">
        {isPending ? (
          <Loader2 className="animate-spin" />
        ) : (
          <Sparkles className="mr-2 h-4 w-4" />
        )}
        Generate
      </Button>
      {isPending && (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" />
          Thinking...
        </div>
      )}
      {result && (
        <Alert>
          <Sparkles className="h-4 w-4" />
          <AlertTitle>AI Insights</AlertTitle>
          <AlertDescription>
            <div className="prose prose-sm dark:prose-invert">
              {renderResult(result)}
            </div>
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
