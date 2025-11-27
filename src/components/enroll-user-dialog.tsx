"use client";

import { useState, useTransition } from "react";
import { useFormState } from "react-dom";
import { enrollUserAction } from "@/app/actions";
import type { EnrolledUser } from "@/lib/types";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { CameraCapture } from "@/components/camera-capture";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { useEffect } from "react";

interface EnrollUserDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUserEnrolled: (user: EnrolledUser) => void;
}

const initialState = {
  success: false,
  error: undefined,
  user: undefined,
};

export function EnrollUserDialog({
  open,
  onOpenChange,
  onUserEnrolled,
}: EnrollUserDialogProps) {
  const [formState, formAction] = useFormState(enrollUserAction, initialState);
  const [photo, setPhoto] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  useEffect(() => {
    if (formState.success && formState.user) {
      onUserEnrolled(formState.user);
    } else if (formState.error) {
      toast({
        title: "Enrollment Failed",
        description: formState.error,
        variant: "destructive",
      });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formState]);
  
  useEffect(() => {
    if (!open) {
      setPhoto(null);
      setName("");
    }
  }, [open]);

  const handleSubmit = () => {
    if (!name || !photo) {
      toast({
        title: "Missing Information",
        description: "Please provide a name and capture a photo.",
        variant: "destructive",
      });
      return;
    }
    const formData = new FormData();
    formData.append("name", name);
    formData.append("photo", photo);
    startTransition(() => {
      formAction(formData);
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>Enroll New User</DialogTitle>
          <DialogDescription>
            Enter the user's name and capture a clear photo of their face.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Name
            </Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="col-span-3"
              placeholder="e.g., Jane Doe"
            />
          </div>
          <CameraCapture onCapture={setPhoto} />
        </div>
        <DialogFooter>
          <Button
            type="submit"
            onClick={handleSubmit}
            disabled={isPending || !photo || !name}
          >
            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Enroll User
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
