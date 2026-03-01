import { useState } from "react";
import { Upload, Download, FileSpreadsheet, CheckCircle2, AlertCircle, X } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "../ui/dialog";
import { Button } from "../ui/button";
import { Progress } from "../ui/progress";
import { Badge } from "../ui/badge";
import { toast } from "sonner";
import { FileUpload } from "../ui/file-upload";

interface BulkImportExportProps {
  module: "students" | "teachers" | "fees" | "results";
  onImportComplete?: (data: any[]) => void;
  onExportClick?: (filters: any) => void;
}

export function BulkImportExport({ module, onImportComplete, onExportClick }: BulkImportExportProps) {
  const [importOpen, setImportOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [importing, setImporting] = useState(false);
  const [importProgress, setImportProgress] = useState(0);
  const [importResults, setImportResults] = useState<{
    success: number;
    failed: number;
    errors: string[];
  } | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleImport = async () => {
    if (!selectedFile) {
      toast.error("Please select a file to import");
      return;
    }

    setImporting(true);
    setImportProgress(0);

    // Simulate file processing
    for (let i = 0; i <= 100; i += 10) {
      await new Promise(resolve => setTimeout(resolve, 200));
      setImportProgress(i);
    }

    // Simulate results
    const results = {
      success: Math.floor(Math.random() * 50) + 50,
      failed: Math.floor(Math.random() * 10),
      errors: [
        "Row 15: Invalid email format",
        "Row 23: Missing required field 'Phone'",
        "Row 41: Duplicate entry"
      ]
    };

    setImportResults(results);
    setImporting(false);
    toast.success(`Import completed: ${results.success} records imported successfully`);

    if (onImportComplete) {
      onImportComplete([]);
    }
  };

  const downloadTemplate = () => {
    toast.success("Template downloaded successfully");
    // Simulate template download
    const templates = {
      students: "student_import_template.xlsx",
      teachers: "teacher_import_template.xlsx",
      fees: "fee_import_template.xlsx",
      results: "result_import_template.xlsx"
    };
    console.log(`Downloading ${templates[module]}`);
  };

  const handleExport = (format: "excel" | "csv" | "pdf") => {
    toast.success(`Exporting data as ${format.toUpperCase()}...`);
    if (onExportClick) {
      onExportClick({ format });
    }
    setExportOpen(false);
  };

  return (
    <div className="flex gap-2">
      {/* Import Button */}
      <Button onClick={() => setImportOpen(true)} variant="outline">
        <Upload className="h-4 w-4 mr-2" />
        Import
      </Button>

      {/* Export Button */}
      <Button onClick={() => setExportOpen(true)} variant="outline">
        <Download className="h-4 w-4 mr-2" />
        Export
      </Button>

      {/* Import Dialog */}
      <Dialog open={importOpen} onOpenChange={setImportOpen}>
        <DialogContent className="max-w-2xl" aria-describedby="import-description">
          <DialogHeader>
            <DialogTitle>Bulk Import {module.charAt(0).toUpperCase() + module.slice(1)}</DialogTitle>
            <DialogDescription id="import-description">
              Upload an Excel or CSV file to import multiple records at once
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            {!importResults ? (
              <>
                {/* Download Template */}
                <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
                  <div className="flex items-start gap-3">
                    <FileSpreadsheet className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm mb-1">Download Template</h4>
                      <p className="text-xs text-muted-foreground mb-3">
                        Download our Excel template to ensure your data is formatted correctly
                      </p>
                      <Button size="sm" variant="outline" onClick={downloadTemplate}>
                        <Download className="h-3 w-3 mr-2" />
                        Download Template
                      </Button>
                    </div>
                  </div>
                </div>

                {/* File Upload */}
                <div>
                  <h4 className="font-semibold text-sm mb-3">Upload File</h4>
                  <FileUpload
                    accept=".xlsx,.xls,.csv"
                    maxSize={10}
                    onFileChange={(file) => setSelectedFile(file)}
                  />
                </div>

                {/* Import Instructions */}
                <div className="bg-muted p-4 rounded-lg">
                  <h4 className="font-semibold text-sm mb-2">Important Instructions:</h4>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li>• Use the provided template to ensure correct formatting</li>
                    <li>• All required fields must be filled</li>
                    <li>• Email addresses must be unique and valid</li>
                    <li>• Phone numbers should be in format: +91 XXXXXXXXXX</li>
                    <li>• Maximum file size: 10MB</li>
                    <li>• Supported formats: .xlsx, .xls, .csv</li>
                  </ul>
                </div>

                {/* Import Progress */}
                {importing && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Importing records...</span>
                      <span>{importProgress}%</span>
                    </div>
                    <Progress value={importProgress} />
                  </div>
                )}
              </>
            ) : (
              <>
                {/* Import Results */}
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-green-50 dark:bg-green-950 p-4 rounded-lg border border-green-200 dark:border-green-800">
                      <div className="flex items-center gap-2 mb-1">
                        <CheckCircle2 className="h-5 w-5 text-green-600" />
                        <span className="font-semibold">Success</span>
                      </div>
                      <div className="text-2xl font-bold text-green-600">{importResults.success}</div>
                      <div className="text-xs text-muted-foreground">Records imported</div>
                    </div>

                    <div className="bg-red-50 dark:bg-red-950 p-4 rounded-lg border border-red-200 dark:border-red-800">
                      <div className="flex items-center gap-2 mb-1">
                        <AlertCircle className="h-5 w-5 text-red-600" />
                        <span className="font-semibold">Failed</span>
                      </div>
                      <div className="text-2xl font-bold text-red-600">{importResults.failed}</div>
                      <div className="text-xs text-muted-foreground">Records failed</div>
                    </div>
                  </div>

                  {importResults.errors.length > 0 && (
                    <div className="bg-muted p-4 rounded-lg">
                      <h4 className="font-semibold text-sm mb-2">Errors:</h4>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        {importResults.errors.map((error, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <span className="text-destructive">•</span>
                            {error}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          <DialogFooter>
            {!importResults ? (
              <>
                <Button variant="outline" onClick={() => setImportOpen(false)} disabled={importing}>
                  Cancel
                </Button>
                <Button onClick={handleImport} disabled={!selectedFile || importing}>
                  {importing ? "Importing..." : "Import Data"}
                </Button>
              </>
            ) : (
              <>
                <Button variant="outline" onClick={() => {
                  setImportResults(null);
                  setSelectedFile(null);
                }}>
                  Import More
                </Button>
                <Button onClick={() => {
                  setImportOpen(false);
                  setImportResults(null);
                  setSelectedFile(null);
                }}>
                  Done
                </Button>
              </>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Export Dialog */}
      <Dialog open={exportOpen} onOpenChange={setExportOpen}>
        <DialogContent aria-describedby="export-description">
          <DialogHeader>
            <DialogTitle>Export {module.charAt(0).toUpperCase() + module.slice(1)}</DialogTitle>
            <DialogDescription id="export-description">
              Choose a format to export your data
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="grid gap-3">
              <button
                onClick={() => handleExport("excel")}
                className="flex items-center gap-4 p-4 border rounded-lg hover:bg-muted transition-colors text-left"
              >
                <div className="w-12 h-12 rounded-lg bg-green-100 dark:bg-green-900 flex items-center justify-center">
                  <FileSpreadsheet className="h-6 w-6 text-green-600" />
                </div>
                <div className="flex-1">
                  <div className="font-semibold">Excel (.xlsx)</div>
                  <div className="text-sm text-muted-foreground">Best for data analysis and editing</div>
                </div>
              </button>

              <button
                onClick={() => handleExport("csv")}
                className="flex items-center gap-4 p-4 border rounded-lg hover:bg-muted transition-colors text-left"
              >
                <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                  <FileSpreadsheet className="h-6 w-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <div className="font-semibold">CSV (.csv)</div>
                  <div className="text-sm text-muted-foreground">Universal format, compatible with all systems</div>
                </div>
              </button>

              <button
                onClick={() => handleExport("pdf")}
                className="flex items-center gap-4 p-4 border rounded-lg hover:bg-muted transition-colors text-left"
              >
                <div className="w-12 h-12 rounded-lg bg-red-100 dark:bg-red-900 flex items-center justify-center">
                  <FileSpreadsheet className="h-6 w-6 text-red-600" />
                </div>
                <div className="flex-1">
                  <div className="font-semibold">PDF (.pdf)</div>
                  <div className="text-sm text-muted-foreground">Print-ready format, cannot be edited</div>
                </div>
              </button>
            </div>

            <div className="bg-muted p-3 rounded-lg text-xs text-muted-foreground">
              <strong>Note:</strong> Current filters and search will be applied to the export.
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setExportOpen(false)}>
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
