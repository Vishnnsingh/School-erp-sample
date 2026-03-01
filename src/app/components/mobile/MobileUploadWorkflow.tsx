import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Camera, FileText, Upload, X, Check, AlertCircle, Loader2, Image as ImageIcon } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../ui/dialog";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Progress } from "../ui/progress";
import { toast } from "sonner";

interface UploadWorkflowProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  description?: string;
  onSuccess?: (files: File[]) => void;
  maxFiles?: number;
  maxFileSize?: number; // in MB
  allowedFormats?: string[];
}

type UploadStep = "select" | "preview" | "uploading" | "success" | "error";

export function MobileUploadWorkflow({
  open,
  onOpenChange,
  title = "Upload Homework",
  description = "Choose files to upload",
  onSuccess,
  maxFiles = 3,
  maxFileSize = 5,
  allowedFormats = ["image/*", "application/pdf"],
}: UploadWorkflowProps) {
  const [currentStep, setCurrentStep] = useState<UploadStep>("select");
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [errorMessage, setErrorMessage] = useState("");

  const handleFileSelect = (source: "camera" | "gallery" | "files") => {
    const input = document.createElement("input");
    input.type = "file";
    input.multiple = maxFiles > 1;
    input.accept = allowedFormats.join(",");

    if (source === "camera") {
      input.capture = "environment";
      input.accept = "image/*";
    }

    input.onchange = (e) => {
      const files = Array.from((e.target as HTMLInputElement).files || []);
      
      // Validate files
      const validFiles = files.filter((file) => {
        if (file.size > maxFileSize * 1024 * 1024) {
          toast.error(`${file.name} is too large. Max size: ${maxFileSize}MB`);
          return false;
        }
        return true;
      });

      if (validFiles.length > maxFiles) {
        toast.error(`You can only upload up to ${maxFiles} files`);
        validFiles.splice(maxFiles);
      }

      setSelectedFiles(validFiles);
      setCurrentStep("preview");
    };

    input.click();
  };

  const handleUpload = () => {
    setCurrentStep("uploading");
    setUploadProgress(0);

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setCurrentStep("success");
          setTimeout(() => {
            onSuccess?.(selectedFiles);
            handleClose();
          }, 2000);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleClose = () => {
    setCurrentStep("select");
    setSelectedFiles([]);
    setUploadProgress(0);
    setErrorMessage("");
    onOpenChange(false);
  };

  const removeFile = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const renderSelectStep = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-3"
    >
      <Card 
        className="cursor-pointer hover:shadow-lg transition-shadow"
        onClick={() => handleFileSelect("camera")}
      >
        <CardContent className="p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
            <Camera className="h-6 w-6 text-blue-600 dark:text-blue-300" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold">Take Photo</h3>
            <p className="text-sm text-muted-foreground">Use your camera</p>
          </div>
        </CardContent>
      </Card>

      <Card 
        className="cursor-pointer hover:shadow-lg transition-shadow"
        onClick={() => handleFileSelect("gallery")}
      >
        <CardContent className="p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center">
            <ImageIcon className="h-6 w-6 text-purple-600 dark:text-purple-300" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold">Choose from Gallery</h3>
            <p className="text-sm text-muted-foreground">Select photos</p>
          </div>
        </CardContent>
      </Card>

      <Card 
        className="cursor-pointer hover:shadow-lg transition-shadow"
        onClick={() => handleFileSelect("files")}
      >
        <CardContent className="p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center">
            <FileText className="h-6 w-6 text-green-600 dark:text-green-300" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold">Browse Files</h3>
            <p className="text-sm text-muted-foreground">PDF or documents</p>
          </div>
        </CardContent>
      </Card>

      <div className="text-xs text-muted-foreground text-center pt-2">
        Max {maxFiles} files • Up to {maxFileSize}MB each
      </div>
    </motion.div>
  );

  const renderPreviewStep = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-4"
    >
      <div className="space-y-3">
        {selectedFiles.map((file, index) => (
          <Card key={index}>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                  {file.type.startsWith("image/") ? (
                    <ImageIcon className="h-6 w-6 text-muted-foreground" />
                  ) : (
                    <FileText className="h-6 w-6 text-muted-foreground" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{file.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeFile(index)}
                  className="flex-shrink-0"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex gap-2 pt-2">
        <Button variant="outline" onClick={() => setCurrentStep("select")} className="flex-1">
          Add More
        </Button>
        <Button onClick={handleUpload} className="flex-1" disabled={selectedFiles.length === 0}>
          <Upload className="h-4 w-4 mr-2" />
          Upload {selectedFiles.length} {selectedFiles.length === 1 ? "File" : "Files"}
        </Button>
      </div>
    </motion.div>
  );

  const renderUploadingStep = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="space-y-6 py-8"
    >
      <div className="flex flex-col items-center text-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-4"
        >
          <Loader2 className="h-8 w-8 text-primary" />
        </motion.div>
        <h3 className="text-lg font-semibold mb-2">Uploading Files...</h3>
        <p className="text-sm text-muted-foreground mb-6">
          {selectedFiles.length} {selectedFiles.length === 1 ? "file" : "files"} • {uploadProgress}% complete
        </p>
        <div className="w-full max-w-xs">
          <Progress value={uploadProgress} className="h-2" />
        </div>
      </div>

      <div className="space-y-2">
        {selectedFiles.map((file, index) => (
          <div key={index} className="flex items-center gap-2 text-sm">
            <div className={`w-4 h-4 rounded-full ${
              uploadProgress > (index + 1) * (100 / selectedFiles.length)
                ? "bg-green-600"
                : "bg-gray-300 dark:bg-gray-700"
            } flex items-center justify-center`}>
              {uploadProgress > (index + 1) * (100 / selectedFiles.length) && (
                <Check className="h-3 w-3 text-white" />
              )}
            </div>
            <span className="truncate">{file.name}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );

  const renderSuccessStep = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="flex flex-col items-center text-center py-8"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring" }}
        className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center mb-4"
      >
        <Check className="h-10 w-10 text-green-600 dark:text-green-300" />
      </motion.div>
      <h3 className="text-xl font-bold mb-2">Upload Successful!</h3>
      <p className="text-sm text-muted-foreground">
        {selectedFiles.length} {selectedFiles.length === 1 ? "file has" : "files have"} been uploaded successfully
      </p>
      <div className="mt-4 text-2xl">🎉</div>
    </motion.div>
  );

  const renderErrorStep = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="flex flex-col items-center text-center py-8"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring" }}
        className="w-20 h-20 rounded-full bg-red-100 dark:bg-red-900 flex items-center justify-center mb-4"
      >
        <AlertCircle className="h-10 w-10 text-red-600 dark:text-red-300" />
      </motion.div>
      <h3 className="text-xl font-bold mb-2">Upload Failed</h3>
      <p className="text-sm text-muted-foreground mb-6">
        {errorMessage || "Something went wrong. Please try again."}
      </p>
      <div className="flex gap-2 w-full max-w-xs">
        <Button variant="outline" onClick={handleClose} className="flex-1">
          Cancel
        </Button>
        <Button onClick={handleUpload} className="flex-1">
          Try Again
        </Button>
      </div>
    </motion.div>
  );

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        
        <AnimatePresence mode="wait">
          {currentStep === "select" && renderSelectStep()}
          {currentStep === "preview" && renderPreviewStep()}
          {currentStep === "uploading" && renderUploadingStep()}
          {currentStep === "success" && renderSuccessStep()}
          {currentStep === "error" && renderErrorStep()}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}

// Quick Upload Button Component
export function QuickUploadButton({ onUploadComplete }: { onUploadComplete?: (files: File[]) => void }) {
  const [uploadOpen, setUploadOpen] = useState(false);

  return (
    <>
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => setUploadOpen(true)}
        className="fixed bottom-20 right-4 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center z-40"
      >
        <Upload className="h-6 w-6" />
      </motion.button>

      <MobileUploadWorkflow
        open={uploadOpen}
        onOpenChange={setUploadOpen}
        onSuccess={(files) => {
          toast.success(`${files.length} file(s) uploaded successfully!`);
          onUploadComplete?.(files);
        }}
      />
    </>
  );
}
