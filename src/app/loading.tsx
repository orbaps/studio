import { Skeleton } from "@/components/ui/skeleton";
import { Logo } from "@/components/icons/logo";

export default function Loading() {
  return (
    <div className="flex flex-col h-full min-h-screen items-center p-4 sm:p-6 lg:p-8">
      <main className="w-full max-w-5xl mx-auto flex flex-col flex-1">
        <header className="flex items-center gap-4 mb-6">
          <Logo className="h-10 w-10 text-primary" />
          <h1 className="text-3xl font-bold text-foreground font-headline">
            FaceLock
          </h1>
        </header>
        <div className="flex-1 rounded-lg border bg-card text-card-foreground shadow-sm p-4">
            <div className="flex flex-col h-full">
                <div className="flex justify-center">
                    <Skeleton className="h-10 w-full max-w-sm" />
                </div>
                <div className="flex-1 mt-6 flex flex-col items-center justify-center gap-8">
                    <Skeleton className="h-24 w-24 rounded-full" />
                    <Skeleton className="h-8 w-48" />
                    <Skeleton className="h-12 w-64" />
                </div>
            </div>
        </div>
      </main>
    </div>
  );
}
