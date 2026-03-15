import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import {
  ADD_ONS,
  MOCK_BOOKINGS,
  MOCK_PROVIDERS,
  PRICING,
  SERVICE_ICONS,
  getPrice,
} from "../data";
import type { Booking, BookingStatus, HomeSize, ServiceType } from "../types";

interface Props {
  onBack: () => void;
}

const HOME_SIZES: HomeSize[] = ["Studio", "1BHK", "2BHK", "3BHK", "4BHK+"];
const SERVICE_TYPES = Object.keys(SERVICE_ICONS) as ServiceType[];

const STATUS_STEPS: BookingStatus[] = [
  "provider_assigned",
  "on_the_way",
  "arrived",
  "cleaning_started",
  "completed",
];

const STATUS_LABELS: Record<string, string> = {
  pending: "Pending",
  provider_assigned: "Provider Assigned",
  on_the_way: "On the Way",
  arrived: "Arrived",
  cleaning_started: "Cleaning Started",
  completed: "Completed",
  cancelled: "Cancelled",
};

function StatusBadge({ status }: { status: BookingStatus }) {
  const colors: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-800",
    provider_assigned: "bg-blue-100 text-blue-800",
    on_the_way: "bg-purple-100 text-purple-800",
    arrived: "bg-orange-100 text-orange-800",
    cleaning_started: "bg-cyan-100 text-cyan-800",
    completed: "bg-green-100 text-green-800",
    cancelled: "bg-red-100 text-red-800",
  };
  return (
    <span
      className={`px-2 py-1 rounded-full text-xs font-medium ${colors[status] || ""}`}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}

export default function CustomerView({ onBack }: Props) {
  const [bookings, setBookings] = useState<Booking[]>(MOCK_BOOKINGS);
  const [view, setView] = useState<"home" | "booking" | "tracking" | "review">(
    "home",
  );
  const [bookingStep, setBookingStep] = useState(1);
  const [selectedService, setSelectedService] = useState<ServiceType | null>(
    null,
  );
  const [selectedSize, setSelectedSize] = useState<HomeSize | null>(null);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [scheduleType, setScheduleType] = useState<"now" | "later">("now");
  const [scheduleDate, setScheduleDate] = useState("");
  const [address, setAddress] = useState(
    "42, Koramangala 5th Block, Bengaluru",
  );
  const [selectedProviderId, setSelectedProviderId] = useState<string | null>(
    null,
  );
  const [activeBookingId, setActiveBookingId] = useState<string | null>(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewTip, setReviewTip] = useState(0);

  const activeBooking = bookings.find((b) => b.id === activeBookingId);
  const myBookings = bookings.filter((b) => b.customerId === "c1");
  const upcomingBookings = myBookings.filter(
    (b) => !["completed", "cancelled"].includes(b.status),
  );

  const availableProviders = MOCK_PROVIDERS.filter(
    (p) => p.isOnline && p.isApproved,
  );
  const selectedProvider = availableProviders.find(
    (p) => p.id === selectedProviderId,
  );

  const totalPrice =
    selectedService && selectedSize
      ? getPrice(selectedService, selectedSize, selectedAddOns, PRICING)
      : 0;

  function confirmBooking() {
    if (!selectedService || !selectedSize || !selectedProvider) return;
    const newBooking: Booking = {
      id: `b${Date.now()}`,
      customerId: "c1",
      customerName: "Sidhant Jha",
      providerId: selectedProvider.id,
      providerName: selectedProvider.name,
      serviceType: selectedService,
      homeSize: selectedSize,
      addOns: selectedAddOns,
      scheduledAt:
        scheduleType === "now"
          ? new Date(Date.now() + 3600000).toISOString()
          : scheduleDate,
      status: "provider_assigned",
      totalPrice,
      address,
      createdAt: new Date().toISOString(),
    };
    setBookings((prev) => [newBooking, ...prev]);
    setActiveBookingId(newBooking.id);
    setView("tracking");
    setBookingStep(1);
  }

  function advanceStatus(bookingId: string) {
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id !== bookingId) return b;
        const idx = STATUS_STEPS.indexOf(b.status as BookingStatus);
        if (idx < STATUS_STEPS.length - 1) {
          const next = STATUS_STEPS[idx + 1];
          return { ...b, status: next };
        }
        return b;
      }),
    );
  }

  function submitReview() {
    if (!activeBookingId) return;
    setBookings((prev) =>
      prev.map((b) =>
        b.id === activeBookingId
          ? {
              ...b,
              review: {
                rating: reviewRating,
                comment: reviewComment,
                tip: reviewTip,
              },
            }
          : b,
      ),
    );
    setView("home");
  }

  function formatDate(iso: string) {
    return new Date(iso).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  if (view === "tracking" && activeBooking) {
    const statusIdx = STATUS_STEPS.indexOf(
      activeBooking.status as BookingStatus,
    );
    return (
      <div className="min-h-screen bg-background">
        <header className="flex items-center gap-4 px-6 py-4 border-b border-border bg-card">
          <Button variant="ghost" size="sm" onClick={() => setView("home")}>
            &larr; Back
          </Button>
          <h1 className="font-display font-bold text-lg">Live Tracking</h1>
        </header>
        <div className="max-w-lg mx-auto px-6 py-8 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                Booking #{activeBooking.id}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Service</span>
                <span className="font-medium">{activeBooking.serviceType}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Provider</span>
                <span className="font-medium">
                  {activeBooking.providerName}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Amount</span>
                <span className="font-medium">₹{activeBooking.totalPrice}</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Service Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {STATUS_STEPS.map((s, i) => (
                  <div key={s} className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                        i <= statusIdx
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {i < statusIdx ? "✓" : i + 1}
                    </div>
                    <span
                      className={`text-sm ${i <= statusIdx ? "text-foreground font-medium" : "text-muted-foreground"}`}
                    >
                      {STATUS_LABELS[s]}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {activeBooking.status !== "completed" ? (
            <Button
              className="w-full"
              onClick={() => advanceStatus(activeBooking.id)}
            >
              Simulate Next Status
            </Button>
          ) : (
            <Button className="w-full" onClick={() => setView("review")}>
              Rate & Review
            </Button>
          )}
        </div>
      </div>
    );
  }

  if (view === "review") {
    return (
      <div className="min-h-screen bg-background">
        <header className="flex items-center gap-4 px-6 py-4 border-b border-border bg-card">
          <Button variant="ghost" size="sm" onClick={() => setView("home")}>
            &larr; Back
          </Button>
          <h1 className="font-display font-bold text-lg">Rate Your Service</h1>
        </header>
        <div className="max-w-lg mx-auto px-6 py-8 space-y-6">
          <Card>
            <CardContent className="pt-6 space-y-5">
              <div>
                <p className="text-sm font-medium mb-3">
                  How was your experience?
                </p>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      type="button"
                      key={n}
                      onClick={() => setReviewRating(n)}
                      className={`text-2xl transition-transform ${n <= reviewRating ? "scale-110" : "opacity-30"}`}
                    >
                      ⭐
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm font-medium mb-2">Leave a comment</p>
                <Textarea
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Share your experience..."
                  rows={3}
                />
              </div>
              <div>
                <p className="text-sm font-medium mb-2">Add a tip</p>
                <div className="flex gap-2">
                  {[0, 50, 100, 200].map((t) => (
                    <button
                      type="button"
                      key={t}
                      onClick={() => setReviewTip(t)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                        reviewTip === t
                          ? "bg-primary text-primary-foreground border-primary"
                          : "border-border hover:border-primary"
                      }`}
                    >
                      {t === 0 ? "No tip" : `₹${t}`}
                    </button>
                  ))}
                </div>
              </div>
              <Button className="w-full" onClick={submitReview}>
                Submit Review
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (view === "booking") {
    return (
      <div className="min-h-screen bg-background">
        <header className="flex items-center gap-4 px-6 py-4 border-b border-border bg-card">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              if (bookingStep > 1) setBookingStep((s) => s - 1);
              else setView("home");
            }}
          >
            &larr;
          </Button>
          <div className="flex-1">
            <h1 className="font-display font-bold text-lg">Book a Cleaning</h1>
            <div className="flex gap-1 mt-1">
              {[1, 2, 3, 4, 5, 6, 7].map((s) => (
                <div
                  key={s}
                  className={`h-1 flex-1 rounded-full ${s <= bookingStep ? "bg-primary" : "bg-muted"}`}
                />
              ))}
            </div>
          </div>
        </header>

        <div className="max-w-lg mx-auto px-6 py-8">
          {bookingStep === 1 && (
            <div>
              <h2
                className="font-semibold text-xl mb-6"
                data-ocid="booking.step1.select"
              >
                Select Service Type
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {SERVICE_TYPES.map((s) => (
                  <button
                    type="button"
                    key={s}
                    onClick={() => setSelectedService(s)}
                    className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                      selectedService === s
                        ? "border-primary bg-secondary"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <span className="text-2xl">{SERVICE_ICONS[s]}</span>
                    <span className="text-sm font-medium text-center">{s}</span>
                  </button>
                ))}
              </div>
              <Button
                className="w-full mt-6"
                disabled={!selectedService}
                onClick={() => setBookingStep(2)}
              >
                Continue
              </Button>
            </div>
          )}

          {bookingStep === 2 && (
            <div>
              <h2
                className="font-semibold text-xl mb-6"
                data-ocid="booking.step2.select"
              >
                Choose Home Size
              </h2>
              <div className="grid grid-cols-3 gap-3">
                {HOME_SIZES.map((size) => (
                  <button
                    type="button"
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-4 rounded-xl border-2 font-medium text-sm transition-all ${
                      selectedSize === size
                        ? "border-primary bg-secondary"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              <Button
                className="w-full mt-6"
                disabled={!selectedSize}
                onClick={() => setBookingStep(3)}
              >
                Continue
              </Button>
            </div>
          )}

          {bookingStep === 3 && (
            <div>
              <h2 className="font-semibold text-xl mb-6">Optional Add-ons</h2>
              <div className="space-y-3">
                {ADD_ONS.map((ao) => (
                  <button
                    type="button"
                    key={ao.id}
                    onClick={() =>
                      setSelectedAddOns((prev) =>
                        prev.includes(ao.name)
                          ? prev.filter((x) => x !== ao.name)
                          : [...prev, ao.name],
                      )
                    }
                    className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                      selectedAddOns.includes(ao.name)
                        ? "border-primary bg-secondary"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <span className="font-medium">{ao.name}</span>
                    <span className="text-primary font-semibold">
                      +₹{ao.price}
                    </span>
                  </button>
                ))}
              </div>
              <Button className="w-full mt-6" onClick={() => setBookingStep(4)}>
                Continue
              </Button>
            </div>
          )}

          {bookingStep === 4 && (
            <div>
              <h2 className="font-semibold text-xl mb-6">
                When do you need it?
              </h2>
              <div className="grid grid-cols-2 gap-3 mb-6">
                {(["now", "later"] as const).map((t) => (
                  <button
                    type="button"
                    key={t}
                    onClick={() => setScheduleType(t)}
                    className={`py-5 rounded-xl border-2 font-medium capitalize transition-all ${
                      scheduleType === t
                        ? "border-primary bg-secondary"
                        : "border-border"
                    }`}
                  >
                    {t === "now" ? "⚡ Book Now" : "📅 Schedule Later"}
                  </button>
                ))}
              </div>
              {scheduleType === "later" && (
                <Input
                  type="datetime-local"
                  value={scheduleDate}
                  onChange={(e) => setScheduleDate(e.target.value)}
                  className="mb-4"
                />
              )}
              <Button className="w-full" onClick={() => setBookingStep(5)}>
                Continue
              </Button>
            </div>
          )}

          {bookingStep === 5 && (
            <div>
              <h2 className="font-semibold text-xl mb-6">Confirm Address</h2>
              <Textarea
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter your full address"
                rows={3}
                className="mb-6"
              />
              <Button
                className="w-full"
                disabled={!address.trim()}
                onClick={() => setBookingStep(6)}
              >
                Continue
              </Button>
            </div>
          )}

          {bookingStep === 6 && (
            <div>
              <h2 className="font-semibold text-xl mb-6">
                Choose Your Cleaner
              </h2>
              <div className="space-y-3">
                {availableProviders.map((p) => (
                  <button
                    type="button"
                    key={p.id}
                    onClick={() => setSelectedProviderId(p.id)}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${
                      selectedProviderId === p.id
                        ? "border-primary bg-secondary"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                      {p.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div className="flex-1 text-left">
                      <p className="font-medium">{p.name}</p>
                      <p className="text-sm text-muted-foreground">
                        ⭐ {p.rating} · {p.totalReviews} reviews
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-primary font-semibold">
                        ETA ~45 min
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {p.jobsCompleted} jobs done
                      </p>
                    </div>
                  </button>
                ))}
              </div>
              <Button
                className="w-full mt-6"
                disabled={!selectedProviderId}
                onClick={() => setBookingStep(7)}
              >
                Continue
              </Button>
            </div>
          )}

          {bookingStep === 7 && selectedService && selectedSize && (
            <div>
              <h2 className="font-semibold text-xl mb-6">Price Breakdown</h2>
              <Card className="mb-6">
                <CardContent className="pt-5 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      {selectedService} ({selectedSize})
                    </span>
                    <span>
                      ₹
                      {PRICING.find(
                        (p) =>
                          p.serviceType === selectedService &&
                          p.homeSize === selectedSize,
                      )?.price ?? 0}
                    </span>
                  </div>
                  {selectedAddOns.map((ao) => {
                    const addon = ADD_ONS.find((a) => a.name === ao);
                    return (
                      <div key={ao} className="flex justify-between text-sm">
                        <span className="text-muted-foreground">{ao}</span>
                        <span>₹{addon?.price ?? 0}</span>
                      </div>
                    );
                  })}
                  <div className="border-t border-border pt-3 flex justify-between font-bold">
                    <span>Total</span>
                    <span className="text-primary">₹{totalPrice}</span>
                  </div>
                  {selectedProvider && (
                    <div className="text-sm text-muted-foreground border-t border-border pt-3">
                      Provider: <strong>{selectedProvider.name}</strong> · ⭐{" "}
                      {selectedProvider.rating}
                    </div>
                  )}
                </CardContent>
              </Card>
              <Button
                className="w-full"
                data-ocid="booking.confirm_button"
                onClick={confirmBooking}
              >
                Confirm &amp; Pay ₹{totalPrice}
              </Button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Home view
  return (
    <div className="min-h-screen bg-background">
      <header className="flex items-center justify-between px-6 py-4 border-b border-border bg-card">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground text-sm font-bold">R</span>
          </div>
          <span className="font-display font-bold text-xl">RESET</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground">Sidhant Jha
          </span>
          <Button variant="ghost" size="sm" onClick={onBack}>
            Exit
          </Button>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-6 py-8 space-y-8">
        {/* Book Now CTA */}
        <div className="rounded-2xl bg-gradient-to-r from-primary to-primary/70 p-8 text-primary-foreground">
          <h2 className="font-display text-2xl font-bold mb-2">
            Good morning, Sidhant!
          </h2>
          <p className="text-primary-foreground/80 mb-6">
            Your home deserves a refresh today.
          </p>
          <Button
            size="lg"
            className="bg-white text-primary hover:bg-white/90"
            data-ocid="booking.primary_button"
            onClick={() => setView("booking")}
          >
            Book a Cleaning Now
          </Button>
        </div>

        {/* Service grid */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Services</h3>
          <div className="grid grid-cols-4 gap-3">
            {SERVICE_TYPES.map((s) => (
              <button
                type="button"
                key={s}
                onClick={() => {
                  setSelectedService(s);
                  setView("booking");
                  setBookingStep(2);
                }}
                className="flex flex-col items-center gap-2 p-3 rounded-xl border border-border bg-card hover:border-primary transition-all"
              >
                <span className="text-xl">{SERVICE_ICONS[s]}</span>
                <span className="text-xs text-center leading-tight">
                  {s.split(" ")[0]}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Upcoming */}
        <Tabs defaultValue="upcoming">
          <TabsList>
            <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>
          <TabsContent value="upcoming" className="space-y-3 mt-4">
            {upcomingBookings.length === 0 ? (
              <p className="text-muted-foreground text-sm text-center py-8">
                No upcoming bookings
              </p>
            ) : (
              upcomingBookings.map((b, i) => (
                <Card key={b.id} data-ocid={`job.item.${i + 1}`}>
                  <CardContent className="pt-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-medium">{b.serviceType}</p>
                        <p className="text-sm text-muted-foreground">
                          {b.homeSize} · {formatDate(b.scheduledAt)}
                        </p>
                        {b.providerName && (
                          <p className="text-sm text-primary mt-1">
                            {b.providerName}
                          </p>
                        )}
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <StatusBadge status={b.status} />
                        <p className="text-sm font-semibold">₹{b.totalPrice}</p>
                      </div>
                    </div>
                    {!["pending", "completed", "cancelled"].includes(
                      b.status,
                    ) && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="mt-3"
                        onClick={() => {
                          setActiveBookingId(b.id);
                          setView("tracking");
                        }}
                      >
                        Track
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>
          <TabsContent value="history" className="space-y-3 mt-4">
            {myBookings
              .filter((b) => b.status === "completed")
              .map((b, i) => (
                <Card key={b.id} data-ocid={`job.item.${i + 1}`}>
                  <CardContent className="pt-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-medium">{b.serviceType}</p>
                        <p className="text-sm text-muted-foreground">
                          {b.homeSize} · {formatDate(b.scheduledAt)}
                        </p>
                        {b.review && (
                          <p className="text-sm mt-1">
                            {"⭐".repeat(b.review.rating)} &ldquo;
                            {b.review.comment}&rdquo;
                          </p>
                        )}
                      </div>
                      <div className="text-right">
                        <StatusBadge status={b.status} />
                        <p className="text-sm font-semibold mt-1">
                          ₹{b.totalPrice}
                        </p>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="mt-3"
                      onClick={() => setView("booking")}
                    >
                      Rebook
                    </Button>
                  </CardContent>
                </Card>
              ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
