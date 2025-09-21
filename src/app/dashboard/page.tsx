import { mockStudents } from "@/lib/mock-data";
import { ResultsTable } from "@/components/results-table";
import { UploadDialog } from "@/components/upload-dialog";
import { Button } from "@/components/ui/button";
import { FileUp } from "lucide-react";

export default function DashboardPage() {
  // In a real application, you would fetch this data from your database.
  const students = mockStudents;

  return (
    <div className="flex flex-col gap-6 h-full">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Student Results</h2>
          <p className="text-muted-foreground">
            Here's the latest list of evaluated OMR sheets.
          </p>
        </div>
        <UploadDialog>
          <Button>
            <FileUp className="mr-2 h-4 w-4" />
            Upload Sheets
          </Button>
        </UploadDialog>
      </div>
      
      <ResultsTable data={students} />
    </div>
  );
}
