"use client";

import { useState } from 'react';
import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { UploadCloud, FileImage, X, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { enhanceBubbleDetection } from '@/ai/flows/enhance-bubble-detection';

export function UploadDialog({ children }: { children: React.ReactNode }) {
  const [file, setFile] = useState<File | null>(null);
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [enhancedImage, setEnhancedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  const handleFileChange = (selectedFile: File | null) => {
    if (selectedFile) {
      if (!['image/jpeg', 'image/png'].includes(selectedFile.type)) {
        setError('Invalid file type. Please upload a JPG or PNG image.');
        return;
      }
      setError(null);
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onload = (e) => {
        setOriginalImage(e.target?.result as string);
        setEnhancedImage(null);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleProcessImage = async () => {
    if (!originalImage) return;

    setIsProcessing(true);
    setError(null);
    setEnhancedImage(null);

    try {
      const result = await enhanceBubbleDetection({ omrSheetDataUri: originalImage });
      setEnhancedImage(result.enhancedOmrSheetDataUri);
    } catch (err) {
      console.error(err);
      setError('Failed to enhance the image. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setOriginalImage(null);
    setEnhancedImage(null);
    setIsProcessing(false);
    setError(null);
  };

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (!open) {
      handleReset();
    }
  };

  const handleConfirmAndScore = () => {
     toast({
      title: "Processing Started",
      description: `Sheet "${file?.name}" has been sent for scoring.`,
    });
    handleOpenChange(false);
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>Upload and Enhance OMR Sheet</DialogTitle>
          <DialogDescription>
            Upload an OMR sheet to automatically enhance bubble clarity using AI.
          </DialogDescription>
        </DialogHeader>

        {!originalImage ? (
          <div
            className="mt-4 flex justify-center items-center flex-col w-full h-64 rounded-lg border-2 border-dashed border-border text-center cursor-pointer hover:bg-muted transition-colors"
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onClick={() => document.getElementById('file-upload')?.click()}
          >
            <UploadCloud className="w-12 h-12 text-muted-foreground" />
            <p className="mt-2 text-sm text-muted-foreground">
              <span className="font-semibold text-primary">Click to upload</span> or drag and drop
            </p>
            <p className="text-xs text-muted-foreground">JPG or PNG (max. 10MB)</p>
            <input
              id="file-upload"
              type="file"
              className="hidden"
              accept="image/jpeg,image/png"
              onChange={(e) => handleFileChange(e.target.files ? e.target.files[0] : null)}
            />
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
            <div className="space-y-2">
              <h3 className="font-semibold text-center">Original Image</h3>
              <div className="relative rounded-md border bg-muted p-2">
                <Image src={originalImage} alt="Original OMR Sheet" width={400} height={565} className="w-full h-auto rounded" />
                 <Button variant="destructive" size="icon" className="absolute top-3 right-3 h-7 w-7" onClick={handleReset}>
                    <X className="h-4 w-4"/>
                </Button>
              </div>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-center">Enhanced Image</h3>
              <div className="relative rounded-md border bg-muted p-2 min-h-[200px] flex items-center justify-center">
                {isProcessing && <Loader2 className="w-12 h-12 text-primary animate-spin" />}
                {!isProcessing && enhancedImage && <Image src={enhancedImage} alt="Enhanced OMR Sheet" width={400} height={565} className="w-full h-auto rounded" />}
                {!isProcessing && !enhancedImage && (
                  <div className="text-center text-muted-foreground">
                    <FileImage className="w-12 h-12 mx-auto"/>
                    <p>Enhanced image will appear here.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {error && (
            <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}

        <DialogFooter className="mt-4">
          <Button variant="outline" onClick={handleReset} disabled={!originalImage}>Reset</Button>
          {!enhancedImage ? (
            <Button onClick={handleProcessImage} disabled={!originalImage || isProcessing}>
              {isProcessing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Enhance Image
            </Button>
          ) : (
            <Button onClick={handleConfirmAndScore} className="bg-green-600 hover:bg-green-700">Confirm & Score</Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
