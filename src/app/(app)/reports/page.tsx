import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export const metadata = {
  title: "Reports & Analytics | AirScribe CVR Management",
};

export default function ReportsPage() {
  return (
    <>
      <PageHeader
        title="Reports & Analytics"
        description="Generate compliance reports and view analytics dashboards."
      />
      <Card>
        <CardHeader>
          <CardTitle>Generate Report</CardTitle>
          <CardDescription>Select a report type to generate and download.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card className="flex flex-col">
            <CardHeader>
              <CardTitle className="text-lg">Monthly Compliance Report</CardTitle>
              <CardDescription>Summary of all recordings and flagged events for the last month.</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow"></CardContent>
            <Button className="m-6 mt-0">
              <Download className="mr-2 h-4 w-4" /> Download
            </Button>
          </Card>
           <Card className="flex flex-col">
            <CardHeader>
              <CardTitle className="text-lg">Incident Investigation Report</CardTitle>
              <CardDescription>Detailed report for a specific incident, including all data.</CardDescription>
            </CardHeader>
             <CardContent className="flex-grow"></CardContent>
            <Button className="m-6 mt-0">
              <Download className="mr-2 h-4 w-4" /> Download
            </Button>
          </Card>
           <Card className="flex flex-col">
            <CardHeader>
              <CardTitle className="text-lg">System Audit Log</CardTitle>
              <CardDescription>A complete log of all user actions and system events.</CardDescription>
            </CardHeader>
             <CardContent className="flex-grow"></CardContent>
            <Button className="m-6 mt-0">
              <Download className="mr-2 h-4 w-4" /> Download
            </Button>
          </Card>
        </CardContent>
      </Card>
    </>
  );
}
