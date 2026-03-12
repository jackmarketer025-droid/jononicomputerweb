"use client";

export default function DashboardPage() {
  return (
    <div className="flex items-center justify-center h-screen bg-background">
      <div className="w-full max-w-md p-8 space-y-6 rounded-lg shadow-md bg-card">
        <h1 className="text-2xl font-bold text-center text-foreground">Admin Dashboard</h1>
        <p className="text-center text-muted-foreground">Welcome to the admin dashboard!</p>
      </div>
    </div>
  );
}
