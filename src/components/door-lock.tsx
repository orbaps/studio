import { Lock, Unlock, ShieldX } from "lucide-react";
import { cn } from "@/lib/utils";

type LockState = "locked" | "unlocked" | "denied";

interface DoorLockProps {
  state: LockState;
}

const stateConfig = {
  locked: {
    icon: Lock,
    label: "Locked",
    color: "text-muted-foreground",
    animation: "",
  },
  unlocked: {
    icon: Unlock,
    label: "Access Granted",
    color: "text-green-500",
    animation: "",
  },
  denied: {
    icon: ShieldX,
    label: "Access Denied",
    color: "text-destructive",
    animation: "animate-shake",
  },
};

export function DoorLock({ state }: DoorLockProps) {
  const { icon: Icon, label, color, animation } = stateConfig[state];

  return (
    <div className="flex flex-col items-center gap-4">
      <div className={cn("transition-all duration-300", animation)}>
        <Icon className={cn("h-24 w-24 transition-colors duration-300", color)} />
      </div>
      <p className="text-xl font-medium text-foreground">
        Status: <span className={cn("font-semibold transition-colors duration-300", color)}>{label}</span>
      </p>
    </div>
  );
}
