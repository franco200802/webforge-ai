"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";

type AsyncAction<T, R> = (args: T) => Promise<R>;

export function useServerAction<T, R>(
  action: AsyncAction<T, R>,
  options?: {
    onSuccess?: (result: R) => void;
    onError?: (error: Error) => void;
    successMessage?: string;
    errorMessage?: string;
  }
) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<Error | null>(null);

  const execute = (args: T) => {
    setError(null);
    startTransition(async () => {
      try {
        const result = await action(args);
        if (options?.successMessage) {
          toast.success(options.successMessage);
        }
        options?.onSuccess?.(result);
      } catch (err) {
        const error = err instanceof Error ? err : new Error("Unknown error");
        setError(error);
        toast.error(options?.errorMessage ?? error.message);
        options?.onError?.(error);
      }
    });
  };

  return { execute, isPending, error };
}
