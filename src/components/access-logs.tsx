"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import { format } from "date-fns";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
} from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { summarizeLogsAction } from "@/app/actions";
import type { AccessLog } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import { Bot, Loader2 } from "lucide-react";

interface AccessLogsProps {
  logs: AccessLog[];
}

export function AccessLogs({ logs }: AccessLogsProps) {
  const [isAnalyzePending, startAnalyzeTransition] = useTransition();
  const [summary, setSummary] = useState<string | null>(null);
  const [isSummaryDialogOpen, setSummaryDialogOpen] = useState(false);
  const { toast } = useToast();

  const handleAnalyzeLogs = () => {
    startAnalyzeTransition(async () => {
      const result = await summarizeLogsAction(logs);
      if (result.summary) {
        setSummary(result.summary);
        setSummaryDialogOpen(true);
      } else if (result.error) {
        toast({
          title: "Analysis Failed",
          description: result.error,
          variant: "destructive",
        });
      }
    });
  };

  return (
    <Card className="h-full border-0 shadow-none">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
            <CardTitle>Access Logs</CardTitle>
            <CardDescription>History of all access attempts.</CardDescription>
        </div>
        <Button onClick={handleAnalyzeLogs} disabled={isAnalyzePending || logs.length === 0}>
          {isAnalyzePending ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Bot className="mr-2" />
          )}
          Analyze Logs
        </Button>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[45vh] pr-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Photo</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>User</TableHead>
                <TableHead>Timestamp</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {logs.length > 0 ? (
                logs.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell>
                      <Image
                        src={log.image}
                        alt="Access attempt"
                        width={40}
                        height={40}
                        className="rounded-full object-cover"
                      />
                    </TableCell>
                    <TableCell>
                      <Badge variant={log.status === 'Granted' ? 'default' : 'destructive'} className={log.status === 'Granted' ? 'bg-green-500' : ''}>
                        {log.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{log.userName || "Unknown"}</TableCell>
                    <TableCell>{format(new Date(log.timestamp), "PPpp")}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="h-24 text-center">
                    No access attempts recorded yet.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </ScrollArea>
      </CardContent>

      <AlertDialog open={isSummaryDialogOpen} onOpenChange={setSummaryDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Access Log Analysis</AlertDialogTitle>
            <AlertDialogDescription>
                <p className="whitespace-pre-wrap">{summary}</p>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction>Close</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  );
}
