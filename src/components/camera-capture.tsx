"use client";

import { useRef, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Camera, RotateCcw, VideoOff, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface CameraCaptureProps {
  onCapture: (imageDataUri: string) => void;
}

export function CameraCapture({ onCapture }: CameraCaptureProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const startCamera = async () => {
      setIsLoading(true);
      setError(null);
      try {
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
          const mediaStream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: "user" },
          });
          setStream(mediaStream);
          if (videoRef.current) {
            videoRef.current.srcObject = mediaStream;
          }
        } else {
          throw new Error("Camera access not supported by this browser.");
        }
      } catch (err) {
        console.error("Error accessing camera:", err);
        let message = "Could not access the camera. Please check permissions.";
        if(err instanceof Error && err.name === "NotAllowedError") {
            message = "Camera access was denied. Please allow camera access in your browser settings."
        }
        setError(message);
        toast({
          title: "Camera Error",
          description: message,
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    startCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext("2d");
      if (context) {
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUri = canvas.toDataURL("image/jpeg");
        setCapturedImage(dataUri);
      }
    }
  };

  const handleRetake = () => {
    setCapturedImage(null);
  };
  
  const handleConfirm = () => {
    if (capturedImage) {
      onCapture(capturedImage);
    }
  };

  if (error) {
    return (
        <div className="aspect-video w-full flex flex-col items-center justify-center bg-muted rounded-lg p-4 text-center">
            <VideoOff className="h-12 w-12 text-destructive mb-4" />
            <h3 className="font-semibold text-lg">Camera Error</h3>
            <p className="text-muted-foreground">{error}</p>
        </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="relative w-full aspect-video bg-muted rounded-lg overflow-hidden flex items-center justify-center">
        {isLoading && <Loader2 className="h-8 w-8 animate-spin text-primary" />}
        <video
          ref={videoRef}
          autoPlay
          playsInline
          className={cn("w-full h-full object-cover", capturedImage || isLoading ? 'hidden' : 'block')}
        />
        {capturedImage && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={capturedImage} alt="Captured" className="w-full h-full object-cover" />
        )}
      </div>
      <div className="flex justify-center gap-4">
        {capturedImage ? (
          <>
            <Button variant="outline" onClick={handleRetake}><RotateCcw className="mr-2"/>Retake</Button>
            <Button onClick={handleConfirm}>Confirm</Button>
          </>
        ) : (
          <Button onClick={handleCapture} disabled={isLoading || !stream}>
            <Camera className="mr-2"/>
            Capture
          </Button>
        )}
      </div>
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
