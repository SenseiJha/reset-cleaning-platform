import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";
import { MOCK_BOOKINGS, MOCK_PROVIDERS, PRICING } from "../data";
import type { Booking, PricingConfig, Provider } from "../types";

interface Props {
  onBack: () => void;
}

const MOCK_CUSTOMERS = [
  {
    id: "c1",
    name: "Ananya Rao",
    email: "ananya@email.com",
    bookings: 8,
    status: "active",
  },
  {
    id: "c2",
    name: "Vikram Singh",
    email: "vikram@email.com",
    bookings: 3,
    status: "active",
  },
  {
    id: "c3",
    name: "Divya Menon",
    email: "divya@email.com",
    bookings: 12,
    status: "active",
  },
  {
    id: "c4",
    name: "Rohan Gupta",
    email: "rohan@email.com",
    bookings: 1,
    status: "suspended",
  },
  {
    id: "c5",
    name: "Kavya Nair",
    email: "kavya@email.com",
    bookings: 5,
    status: "active",
  },
];

const BOOKING_TREND = [
  { day: "Mon", count: 24 },
  { day: "Tue", count: 38 },
  { day: "Wed", count: 32 },
  { day: "Thu", count: 45 },
  { day: "Fri", count: 52 },
  { day: "Sat", count: 68 },
  { day: "Sun", count: 41 },
];

export default function AdminView({ onBack }: Props) {
  const [bookings] = useState<Booking[]>(MOCK_BOOKINGS);
  const [providers, setProviders] = useState<Provider[]>(MOCK_PROVIDERS);
  const [customers, setCustomers] = useState(MOCK_CUSTOMERS);
  const [pricing, setPricing] = useState<PricingConfig[]>(PRICING);
  const [surgeActive, setSurgeActive] = useState(false);
  const [editingPrice, setEditingPrice] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");

  const totalRevenue = bookings
    .filter((b) => b.status === "completed")
    .reduce((s, b) => s + b.totalPrice, 0);
  const activeProviders = providers.filter(
    (p) => p.isOnline && p.isApproved,
  ).length;
  const _completedBookings = bookings.filter(
    (b) => b.status === "completed",
  ).length;
  const cancelledBookings = bookings.filter(
    (b) => b.status === "cancelled",
  ).length;
  const cancellationRate =
    bookings.length > 0
      ? Math.round((cancelledBookings / bookings.length) * 100)
      : 0;

  function toggleCustomerStatus(id: string) {
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, status: c.status === "active" ? "suspended" : "active" }
          : c,
      ),
    );
  }

  function toggleProviderApproval(id: string) {
    setProviders((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isApproved: !p.isApproved } : p)),
    );
  }

  function savePriceEdit(serviceType: string, homeSize: string) {
    const val = Number.parseInt(editValue);
    if (!Number.isNaN(val) && val > 0) {
      setPricing((prev) =>
        prev.map((p) =>
          p.serviceType === serviceType && p.homeSize === homeSize
            ? { ...p, price: val }
            : p,
        ),
      );
    }
    setEditingPrice(null);
  }

  const maxBar = Math.max(...BOOKING_TREND.map((d) => d.count));

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-56 min-h-screen bg-sidebar border-r border-sidebar-border hidden md:flex flex-col">
        <div className="px-6 py-5 border-b border-sidebar-border">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-sidebar-primary flex items-center justify-center">
              <span className="text-sidebar-primary-foreground text-xs font-bold">
                R
              </span>
            </div>
            <span className="font-display font-bold text-sidebar-foreground">
              RESET Admin
            </span>
          </div>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {[
            "Dashboard",
            "Users",
            "Providers",
            "Jobs",
            "Pricing",
            "Analytics",
          ].map((item) => (
            <div
              key={item}
              className="px-3 py-2 rounded-lg text-sm text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent cursor-pointer transition-colors"
            >
              {item}
            </div>
          ))}
        </nav>
        <div className="px-3 py-4 border-t border-sidebar-border">
          <Button
            variant="ghost"
            size="sm"
            className="w-full text-sidebar-foreground/70"
            onClick={onBack}
          >
            Exit Admin
          </Button>
        </div>
      </aside>

      <div className="flex-1 overflow-auto">
        <header className="flex items-center justify-between px-6 py-4 border-b border-border bg-card md:hidden">
          <span className="font-display font-bold text-lg">RESET Admin</span>
          <Button variant="ghost" size="sm" onClick={onBack}>
            Exit
          </Button>
        </header>

        <main className="px-6 py-8">
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Total Bookings", value: bookings.length, icon: "📊" },
              {
                label: "Revenue",
                value: `₹${totalRevenue.toLocaleString()}`,
                icon: "💰",
              },
              { label: "Active Providers", value: activeProviders, icon: "👷" },
              {
                label: "Cancellation Rate",
                value: `${cancellationRate}%`,
                icon: "❌",
              },
            ].map((stat) => (
              <Card key={stat.label}>
                <CardContent className="pt-5">
                  <p className="text-2xl mb-1">{stat.icon}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {stat.label}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Tabs defaultValue="users">
            <TabsList className="mb-6">
              <TabsTrigger value="users" data-ocid="admin.users.tab">
                Users
              </TabsTrigger>
              <TabsTrigger value="providers" data-ocid="admin.providers.tab">
                Providers
              </TabsTrigger>
              <TabsTrigger value="jobs" data-ocid="admin.jobs.tab">
                Jobs
              </TabsTrigger>
              <TabsTrigger value="pricing" data-ocid="admin.pricing.tab">
                Pricing
              </TabsTrigger>
              <TabsTrigger value="analytics" data-ocid="admin.analytics.tab">
                Analytics
              </TabsTrigger>
            </TabsList>

            {/* Users */}
            <TabsContent value="users">
              <Card>
                <CardHeader>
                  <CardTitle>Customer Management</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Bookings</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {customers.map((c, i) => (
                        <TableRow key={c.id} data-ocid={`job.item.${i + 1}`}>
                          <TableCell className="font-medium">
                            {c.name}
                          </TableCell>
                          <TableCell className="text-muted-foreground text-sm">
                            {c.email}
                          </TableCell>
                          <TableCell>{c.bookings}</TableCell>
                          <TableCell>
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-medium ${
                                c.status === "active"
                                  ? "bg-green-100 text-green-800"
                                  : "bg-red-100 text-red-800"
                              }`}
                            >
                              {c.status}
                            </span>
                          </TableCell>
                          <TableCell>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => toggleCustomerStatus(c.id)}
                            >
                              {c.status === "active" ? "Suspend" : "Activate"}
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Providers */}
            <TabsContent value="providers">
              <Card>
                <CardHeader>
                  <CardTitle>Provider Management</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Rating</TableHead>
                        <TableHead>Jobs</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Online</TableHead>
                        <TableHead>Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {providers.map((p, i) => (
                        <TableRow key={p.id} data-ocid={`job.item.${i + 1}`}>
                          <TableCell className="font-medium">
                            {p.name}
                          </TableCell>
                          <TableCell>⭐ {p.rating}</TableCell>
                          <TableCell>{p.jobsCompleted}</TableCell>
                          <TableCell>
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-medium ${
                                p.isApproved
                                  ? "bg-green-100 text-green-800"
                                  : "bg-yellow-100 text-yellow-800"
                              }`}
                            >
                              {p.isApproved ? "Approved" : "Pending"}
                            </span>
                          </TableCell>
                          <TableCell>
                            <span
                              className={`px-2 py-1 rounded-full text-xs ${
                                p.isOnline
                                  ? "bg-green-100 text-green-800"
                                  : "bg-muted text-muted-foreground"
                              }`}
                            >
                              {p.isOnline ? "Online" : "Offline"}
                            </span>
                          </TableCell>
                          <TableCell>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => toggleProviderApproval(p.id)}
                            >
                              {p.isApproved ? "Revoke" : "Approve"}
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Jobs */}
            <TabsContent value="jobs">
              <Tabs defaultValue="active">
                <TabsList>
                  <TabsTrigger value="active">Active</TabsTrigger>
                  <TabsTrigger value="completed">Completed</TabsTrigger>
                  <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
                </TabsList>
                {(["active", "completed", "cancelled"] as const).map((tab) => {
                  const filtered = bookings.filter((b) => {
                    if (tab === "active")
                      return !["completed", "cancelled"].includes(b.status);
                    return b.status === tab;
                  });
                  return (
                    <TabsContent key={tab} value={tab} className="mt-4">
                      <Card>
                        <CardContent className="pt-4">
                          <Table>
                            <TableHeader>
                              <TableRow>
                                <TableHead>ID</TableHead>
                                <TableHead>Customer</TableHead>
                                <TableHead>Service</TableHead>
                                <TableHead>Provider</TableHead>
                                <TableHead>Amount</TableHead>
                                <TableHead>Status</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {filtered.map((b, i) => (
                                <TableRow
                                  key={b.id}
                                  data-ocid={`job.item.${i + 1}`}
                                >
                                  <TableCell className="font-mono text-xs">
                                    {b.id}
                                  </TableCell>
                                  <TableCell>{b.customerName}</TableCell>
                                  <TableCell className="text-sm">
                                    {b.serviceType}
                                  </TableCell>
                                  <TableCell className="text-sm">
                                    {b.providerName || "—"}
                                  </TableCell>
                                  <TableCell>₹{b.totalPrice}</TableCell>
                                  <TableCell>
                                    <span className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground">
                                      {b.status}
                                    </span>
                                  </TableCell>
                                </TableRow>
                              ))}
                              {filtered.length === 0 && (
                                <TableRow>
                                  <TableCell
                                    colSpan={6}
                                    className="text-center text-muted-foreground py-8"
                                  >
                                    No {tab} bookings
                                  </TableCell>
                                </TableRow>
                              )}
                            </TableBody>
                          </Table>
                        </CardContent>
                      </Card>
                    </TabsContent>
                  );
                })}
              </Tabs>
            </TabsContent>

            {/* Pricing */}
            <TabsContent value="pricing">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Pricing Configuration</CardTitle>
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-muted-foreground">
                        Surge Pricing
                      </span>
                      <Switch
                        checked={surgeActive}
                        onCheckedChange={setSurgeActive}
                      />
                      {surgeActive && <Badge>1.5x active</Badge>}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Service</TableHead>
                        <TableHead>Home Size</TableHead>
                        <TableHead>Base Price</TableHead>
                        <TableHead>Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {pricing.slice(0, 15).map((p, i) => {
                        const key = `${p.serviceType}-${p.homeSize}`;
                        return (
                          <TableRow key={key} data-ocid={`job.item.${i + 1}`}>
                            <TableCell className="text-sm">
                              {p.serviceType}
                            </TableCell>
                            <TableCell>{p.homeSize}</TableCell>
                            <TableCell>
                              {editingPrice === key ? (
                                <div className="flex gap-2 items-center">
                                  <Input
                                    className="w-24 h-8"
                                    value={editValue}
                                    onChange={(e) =>
                                      setEditValue(e.target.value)
                                    }
                                    type="number"
                                  />
                                  <Button
                                    size="sm"
                                    onClick={() =>
                                      savePriceEdit(p.serviceType, p.homeSize)
                                    }
                                  >
                                    Save
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => setEditingPrice(null)}
                                  >
                                    Cancel
                                  </Button>
                                </div>
                              ) : (
                                <span
                                  className={
                                    surgeActive
                                      ? "line-through text-muted-foreground"
                                      : ""
                                  }
                                >
                                  ₹{p.price}
                                  {surgeActive && (
                                    <span className="ml-2 text-destructive font-semibold not-italic">
                                      ₹{Math.round(p.price * 1.5)}
                                    </span>
                                  )}
                                </span>
                              )}
                            </TableCell>
                            <TableCell>
                              {editingPrice !== key && (
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => {
                                    setEditingPrice(key);
                                    setEditValue(String(p.price));
                                  }}
                                >
                                  Edit
                                </Button>
                              )}
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Analytics */}
            <TabsContent value="analytics">
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Bookings This Week</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-end gap-3 h-40">
                      {BOOKING_TREND.map((d) => (
                        <div
                          key={d.day}
                          className="flex-1 flex flex-col items-center gap-1"
                        >
                          <span className="text-xs text-muted-foreground">
                            {d.count}
                          </span>
                          <div
                            className="w-full bg-primary/80 rounded-t-sm"
                            style={{ height: `${(d.count / maxBar) * 100}%` }}
                          />
                          <span className="text-xs text-muted-foreground">
                            {d.day}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-2 gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Top Services</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {[
                        { name: "Standard Cleaning", pct: 38 },
                        { name: "Deep Cleaning", pct: 27 },
                        { name: "Move-In/Out", pct: 18 },
                        { name: "Kitchen/Bathroom", pct: 17 },
                      ].map((s) => (
                        <div key={s.name}>
                          <div className="flex justify-between text-sm mb-1">
                            <span>{s.name}</span>
                            <span className="text-muted-foreground">
                              {s.pct}%
                            </span>
                          </div>
                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <div
                              className="h-full bg-primary rounded-full"
                              style={{ width: `${s.pct}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">
                        Provider Performance
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {providers
                        .filter((p) => p.isApproved)
                        .sort((a, b) => b.rating - a.rating)
                        .map((p) => (
                          <div
                            key={p.id}
                            className="flex items-center justify-between"
                          >
                            <div className="flex items-center gap-2">
                              <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">
                                {p.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </div>
                              <span className="text-sm">{p.name}</span>
                            </div>
                            <span className="text-sm font-medium">
                              ⭐ {p.rating}
                            </span>
                          </div>
                        ))}
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}
