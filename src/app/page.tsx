import { FaceLockUI } from "@/components/face-lock-ui";
import { Logo } from "@/components/icons/logo";
import { Card } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="flex flex-col h-full min-h-screen items-center p-4 sm:p-6 lg:p-8">
      <main className="w-full max-w-5xl mx-auto flex flex-col flex-1">
        <header className="flex items-center gap-4 mb-6">
          <Logo className="h-10 w-10 text-primary" />
          <h1 className="text-3xl font-bold text-foreground font-headline">
            FaceLock
          </h1>
        </header>
        <Card className="flex-1 shadow-lg">
           <FaceLockUI />
        </Card>
        <footer className="text-center text-sm text-muted-foreground mt-6">
          <p>&copy; {new Date().getFullYear()} FaceLock. All rights reserved.</p>
        </footer>
      </main>
    </div>
  );
}
