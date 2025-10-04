/**
 * Counter Example Component
 *
 * Demonstrates using Zustand with vanilla store + provider pattern
 * SSR-safe and Next.js 15 compatible
 */

"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCounterStore } from "@/providers";
import { Plus, Minus, RotateCcw } from "lucide-react";

export function CounterExample() {
  const count = useCounterStore((state) => state.count);
  const increment = useCounterStore((state) => state.incrementCount);
  const decrement = useCounterStore((state) => state.decrementCount);
  const reset = useCounterStore((state) => state.resetCount);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Counter Store Example</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-center">
          <div className="text-6xl font-bold text-primary">{count}</div>
          <p className="text-sm text-muted-foreground mt-2">
            Vanilla Store + Provider Pattern
          </p>
        </div>

        <div className="flex gap-2 justify-center">
          <Button onClick={decrement} variant="outline" size="icon">
            <Minus className="h-4 w-4" />
          </Button>
          <Button onClick={reset} variant="outline" size="icon">
            <RotateCcw className="h-4 w-4" />
          </Button>
          <Button onClick={increment} variant="outline" size="icon">
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
