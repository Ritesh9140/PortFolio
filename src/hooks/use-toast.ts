import { toast } from "sonner";

/**
 * Thin wrapper around sonner so components can call a single
 * `useToast()` hook, matching the shadcn/ui convention, while the
 * actual rendering is handled by <Toaster /> mounted once in App.tsx.
 */
export function useToast() {
  return {
    toast: ({
      title,
      description,
      variant,
    }: {
      title: string;
      description?: string;
      variant?: "default" | "destructive";
    }) => {
      if (variant === "destructive") {
        toast.error(title, { description });
      } else {
        toast.success(title, { description });
      }
    },
  };
}
