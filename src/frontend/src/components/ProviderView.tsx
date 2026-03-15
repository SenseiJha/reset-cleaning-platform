import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";
import { MOCK_PROVIDERS } from "../data";
import type { Booking, BookingStatus, Provider } from "../types";

interface Props {
  onBack: () => void;
}

const JOB_STATUSES: BookingStatus[] = [
  "on_the_way",
  "arrived",
  "cleaning_started",
  "completed",
];
const STATUS_LABELS: Record<string, string> = {
  provider_assigned: "Assigned",
  on_the_way: "On the Way",
  arrived: "Arrived",
  cleaning_started: "Cleaning Started",
  completed: "Completed",
  pending: "Pending",
  cancelled: "Cancelled",
};

const INITIAL_REQUESTS: Booking[] = [
  {
    id: "req1",
    customerId: "c5",
    customerName: "Kavya Nair",
    serviceType: "Standard Cleaning",
    homeSize: "2BHK",
    addOns: [],
    scheduledAt: new Date(Date.now() + 1.5 * 3600000).toISOString(),
    status: "pending",
    totalPrice: 999,
    address: "5, JP Nagar Phase 2, Bengaluru",
    createdAt: new Date().toISOString(),
  },
  {
    id: "req2",
    customerId: "c6",
    customerName: "Sanjay Mehta",
    serviceType: "Deep Cleaning",
    homeSize: "3BHK",
    addOns: ["Window Cleaning"],
    scheduledAt: new Date(Date.now() + 4 * 3600000).toISOString(),
    status: "pending",
    totalPrice: 2799,
    address: "18, Bannerghatta Road, Bengaluru",
    createdAt: new Date().toISOString(),
  },
];

const INITIAL_ACCEPTED: Booking[] = [
  {
    id: "b1",
    customerId: "c1",
    customerName: "Ananya Rao",
    providerId: "p1",
    providerName: "Priya Sharma",
    serviceType: "Deep Cleaning",
    homeSize: "2BHK",
    addOns: ["Window Cleaning", "Fridge Cleaning"],
    scheduledAt: new Date(Date.now() + 2 * 3600000).toISOString(),
    status: "on_the_way",
    totalPrice: 2199,
    address: "42, Koramangala 5th Block, Bengaluru",
    createdAt: new Date(Date.now() - 3600000).toISOString(),
  },
];

export default function ProviderView({ onBack }: Props) {
  const [provider, setProvider] = useState<Provider>({ ...MOCK_PROVIDERS[0] });
  const [requests, setRequests] = useState<Booking[]>(INITIAL_REQUESTS);
  const [acceptedJobs, setAcceptedJobs] = useState<Booking[]>(INITIAL_ACCEPTED);

  function formatTime(iso: string) {
    return new Date(iso).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function acceptJob(job: Booking) {
    const updated: Booking = {
      ...job,
      status: "provider_assigned",
      providerId: "p1",
      providerName: provider.name,
    };
    setAcceptedJobs((prev) => [updated, ...prev]);
    setRequests((prev) => prev.filter((r) => r.id !== job.id));
  }

  function declineJob(jobId: string) {
    setRequests((prev) => prev.filter((r) => r.id !== jobId));
  }

  function advanceJobStatus(jobId: string) {
    setAcceptedJobs((prev) =>
      prev.map((j) => {
        if (j.id !== jobId) return j;
        const idx = JOB_STATUSES.indexOf(j.status as BookingStatus);
        if (idx < JOB_STATUSES.length - 1)
          return { ...j, status: JOB_STATUSES[idx + 1] };
        return j;
      }),
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="flex items-center justify-between px-6 py-4 border-b border-border bg-card">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground text-sm font-bold">R</span>
          </div>
          <span className="font-display font-bold text-xl">RESET</span>
          <Badge variant="secondary" className="ml-2">
            Provider
          </Badge>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">
              {provider.isOnline ? "Online" : "Offline"}
            </span>
            <Switch
              data-ocid="provider.toggle"
              checked={provider.isOnline}
              onCheckedChange={(v) =>
                setProvider((p) => ({ ...p, isOnline: v }))
              }
            />
          </div>
          <Button variant="ghost" size="sm" onClick={onBack}>
            Exit
          </Button>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-6 py-8 space-y-6">
        <div className="grid grid-cols-3 gap-4">
          <Card>
            <CardContent className="pt-4 text-center">
              <p className="text-2xl font-bold text-primary">
                ₹{provider.todayEarnings}
              </p>
              <p className="text-xs text-muted-foreground mt-1">Today</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4 text-center">
              <p className="text-2xl font-bold">{acceptedJobs.length}</p>
              <p className="text-xs text-muted-foreground mt-1">Jobs Today</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4 text-center">
              <p className="text-2xl font-bold">⭐ {provider.rating}</p>
              <p className="text-xs text-muted-foreground mt-1">
                {provider.totalReviews} reviews
              </p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="requests">
          <TabsList className="w-full">
            <TabsTrigger value="requests" className="flex-1">
              Requests
              {requests.length > 0 && (
                <span className="ml-1 bg-destructive text-destructive-foreground rounded-full text-xs w-5 h-5 inline-flex items-center justify-center">
                  {requests.length}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger value="jobs" className="flex-1">
              My Jobs
            </TabsTrigger>
            <TabsTrigger value="earnings" className="flex-1">
              Earnings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="requests" className="space-y-3 mt-4">
            {!provider.isOnline && (
              <div className="text-center py-8 text-muted-foreground">
                <p className="text-4xl mb-3">🚫</p>
                <p>
                  You&apos;re offline. Toggle online to receive job requests.
                </p>
              </div>
            )}
            {provider.isOnline && requests.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <p className="text-4xl mb-3">🔍</p>
                <p>
                  No new requests. We&apos;ll notify you when a job comes in.
                </p>
              </div>
            )}
            {provider.isOnline &&
              requests.map((req, i) => (
                <Card key={req.id} data-ocid={`job.item.${i + 1}`}>
                  <CardContent className="pt-4 space-y-3">
                    <div className="flex justify-between">
                      <div>
                        <p className="font-semibold">{req.serviceType}</p>
                        <p className="text-sm text-muted-foreground">
                          {req.homeSize} · {formatTime(req.scheduledAt)}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {req.address}
                        </p>
                        {req.addOns.length > 0 && (
                          <p className="text-xs text-primary mt-1">
                            Add-ons: {req.addOns.join(", ")}
                          </p>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-primary">
                          ₹{req.totalPrice}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          earnings
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        className="flex-1"
                        data-ocid={`provider.accept_button.${i + 1}`}
                        onClick={() => acceptJob(req)}
                      >
                        Accept
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1"
                        data-ocid={`provider.decline_button.${i + 1}`}
                        onClick={() => declineJob(req.id)}
                      >
                        Decline
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </TabsContent>

          <TabsContent value="jobs" className="space-y-3 mt-4">
            {acceptedJobs.length === 0 && (
              <p className="text-center text-muted-foreground py-8">
                No active jobs
              </p>
            )}
            {acceptedJobs.map((job, i) => (
              <Card key={job.id} data-ocid={`job.item.${i + 1}`}>
                <CardContent className="pt-4 space-y-3">
                  <div className="flex justify-between">
                    <div>
                      <p className="font-semibold">{job.serviceType}</p>
                      <p className="text-sm text-muted-foreground">
                        {job.homeSize} · {job.customerName}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {job.address}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-800">
                        {STATUS_LABELS[job.status]}
                      </span>
                      <p className="text-sm font-semibold mt-1">
                        ₹{job.totalPrice}
                      </p>
                    </div>
                  </div>
                  {job.status !== "completed" && (
                    <Button
                      size="sm"
                      onClick={() => advanceJobStatus(job.id)}
                      className="w-full"
                    >
                      Update Status
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="earnings" className="space-y-4 mt-4">
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Today</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-primary">
                    ₹{provider.todayEarnings}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {
                      acceptedJobs.filter((j) => j.status === "completed")
                        .length
                    }{" "}
                    jobs
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">This Week</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">₹{provider.weekEarnings}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">All Time</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">
                    ₹{provider.totalEarnings.toLocaleString()}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {provider.jobsCompleted} jobs total
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Tips Earned</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">₹850</p>
                  <p className="text-xs text-muted-foreground">This month</p>
                </CardContent>
              </Card>
            </div>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Recent Payouts</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { date: "Mar 13", amount: 3200 },
                  { date: "Mar 12", amount: 2800 },
                  { date: "Mar 11", amount: 4100 },
                ].map((p) => (
                  <div key={p.date} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{p.date}</span>
                    <span className="font-medium">₹{p.amount}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
            <Button className="w-full" variant="outline">
              Request Withdrawal
            </Button>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
