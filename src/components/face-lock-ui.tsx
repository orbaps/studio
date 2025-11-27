"use client";

import { useState, useTransition } from "react";
import type { AccessLog, EnrolledUser } from "@/lib/types";
import { recognizeFaceAction } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DoorLock } from "@/components/door-lock";
import { EnrollUserDialog } from "@/components/enroll-user-dialog";
import { AccessLogs } from "@/components/access-logs";
import { CameraCapture } from "@/components/camera-capture";
import { Home, Users, History, Loader2, ScanFace, UserPlus } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { ScrollArea } from "./ui/scroll-area";
import Image from "next/image";


type LockState = "locked" | "unlocked" | "denied";

export function FaceLockUI() {
  const [enrolledUsers, setEnrolledUsers] = useState<EnrolledUser[]>([]);
  const [accessLogs, setAccessLogs] = useState<AccessLog[]>([]);
  const [lockState, setLockState] = useState<LockState>("locked");
  const [isRecognitionPending, startRecognitionTransition] = useTransition();

  const [isScanDialogOpen, setScanDialogOpen] = useState(false);
  const [isEnrollDialogOpen, setEnrollDialogOpen] = useState(false);
  
  const { toast } = useToast();

  const handleAddNewLog = (status: "Granted" | "Denied", userName: string | null, image: string) => {
    const newLog: AccessLog = {
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      status,
      userName,
      image,
    };
    setAccessLogs((prevLogs) => [newLog, ...prevLogs]);
  };

  const handleRecognition = (photoDataUri: string) => {
    setScanDialogOpen(false);
    startRecognitionTransition(async () => {
      const result = await recognizeFaceAction(photoDataUri, enrolledUsers);
      
      if (result.success) {
        setLockState("unlocked");
        handleAddNewLog("Granted", result.userName, photoDataUri);
        setTimeout(() => setLockState("locked"), 3000);
      } else {
        setLockState("denied");
        handleAddNewLog("Denied", null, photoDataUri);
        if (result.error) {
            toast({ title: "Recognition Error", description: result.error, variant: "destructive" });
        }
        setTimeout(() => setLockState("locked"), 2000);
      }
    });
  };

  const handleUserEnrolled = (newUser: EnrolledUser) => {
    setEnrolledUsers((prev) => [...prev, newUser]);
    setEnrollDialogOpen(false);
    toast({ title: "Success", description: `${newUser.name} has been enrolled.` });
  };


  return (
    <div className="flex flex-col h-full">
      <Tabs defaultValue="home" className="flex flex-col h-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="home"><Home className="mr-2"/>Home</TabsTrigger>
          <TabsTrigger value="users"><Users className="mr-2"/>Users</TabsTrigger>
          <TabsTrigger value="logs"><History className="mr-2"/>Logs</TabsTrigger>
        </TabsList>
        <TabsContent value="home" className="flex-1 mt-6">
          <Card className="h-full border-0 shadow-none">
            <CardContent className="h-full flex flex-col items-center justify-center gap-8 text-center p-4">
              <DoorLock state={lockState} />
              <Button size="lg" onClick={() => setScanDialogOpen(true)} disabled={isRecognitionPending || enrolledUsers.length === 0}>
                {isRecognitionPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <ScanFace className="mr-2" />
                     Scan Face to Unlock
                  </>
                )}
              </Button>
              {enrolledUsers.length === 0 && (
                 <p className="text-muted-foreground text-sm">Enroll a user first to enable the lock.</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users" className="flex-1 mt-6">
          <Card className="h-full border-0 shadow-none">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Enrolled Users</CardTitle>
              <Button onClick={() => setEnrollDialogOpen(true)}>
                <UserPlus className="mr-2" /> Enroll New User
              </Button>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[45vh] pr-4">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Enrolled On</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {enrolledUsers.length > 0 ? (
                      enrolledUsers.map((user) => (
                        <TableRow key={user.id}>
                          <TableCell className="font-medium">{user.name}</TableCell>
                          <TableCell>{format(new Date(user.enrolledAt), "PPpp")}</TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={2} className="h-24 text-center">
                          No users enrolled yet.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="logs" className="flex-1 mt-6">
            <AccessLogs logs={accessLogs} />
        </TabsContent>
      </Tabs>

      <Dialog open={isScanDialogOpen} onOpenChange={setScanDialogOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>Recognize Face</DialogTitle>
            <DialogDescription>
              Position your face in the center of the frame and press capture.
            </DialogDescription>
          </DialogHeader>
          <CameraCapture onCapture={handleRecognition} />
        </DialogContent>
      </Dialog>
      
      <EnrollUserDialog 
        open={isEnrollDialogOpen}
        onOpenChange={setEnrollDialogOpen}
        onUserEnrolled={handleUserEnrolled}
      />
    </div>
  );
}
