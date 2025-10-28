
'use client';
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bar, BarChart, Pie, PieChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, Cell } from "recharts";
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";

export const metadata = {
  title: "Reports & Analytics | AirScribe CVR Management",
};

const monthlyRecordingsData = [
    { month: "Jan", recordings: 186, incidents: 2 },
    { month: "Feb", recordings: 205, incidents: 3 },
    { month: "Mar", recordings: 237, incidents: 1 },
    { month: "Apr", recordings: 213, incidents: 4 },
    { month: "May", recordings: 254, incidents: 2 },
    { month: "Jun", recordings: 234, incidents: 5 },
];

const incidentStatusData = [
  { name: 'Open', value: 5, fill: 'hsl(var(--chart-2))' },
  { name: 'Under Investigation', value: 3, fill: 'hsl(var(--chart-3))' },
  { name: 'Closed', value: 12, fill: 'hsl(var(--chart-5))' },
];

export default function ReportsPage() {
  return (
    <>
      <PageHeader
        title="Reports & Analytics"
        description="Generate compliance reports and view analytics dashboards."
      />
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Monthly Recordings</CardTitle>
            <CardDescription>Number of CVR recordings and incidents logged per month.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={{}} className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={monthlyRecordingsData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                        <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                        <Tooltip cursor={{fill: 'hsl(var(--muted))'}} content={<ChartTooltipContent />} />
                        <Legend />
                        <Bar dataKey="recordings" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="incidents" fill="hsl(var(--destructive))" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Incident Status Breakdown</CardTitle>
            <CardDescription>Current status of all logged incidents.</CardDescription>
          </CardHeader>
          <CardContent>
             <ChartContainer config={{}} className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Tooltip content={<ChartTooltipContent />} />
                        <Pie data={incidentStatusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                            {incidentStatusData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.fill} />
                            ))}
                        </Pie>
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
