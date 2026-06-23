"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

// 1. ADD THIS INTERFACE
interface CreateBookingProps {
  roomId: string;
  roomName: string;
}

// 2. USE THE INTERFACE HERE
const API_URL = process.env.NEXT_PUBLIC_API_URL;

export function CreateBookingForm({ roomId, roomName }: CreateBookingProps) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(formData: FormData) {
    const requestData = {
      title: formData.get("title"),
      roomId: roomId,
      startTime: formData.get("startTime"),
      endTime: formData.get("endTime"),
      type: Number(formData.get("type")),
      organizerEmail: formData.get("organizerEmail"),
      description: formData.get("description"),
    };

    try {
      const response = await fetch(`${API_URL}/api/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestData),
      });

      if (!response.ok) {
        // Parse the error message from the API
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to create booking");
      }

      router.refresh(); // Refresh data
      router.push("/bookings"); // Redirect
    } catch (err: any) {
      console.error("Submission error:", err);
      setError(err.message || "An unexpected error occurred");
    }
  }

  return (
    <form action={handleSubmit} className="space-y-4 p-4 border rounded shadow-sm bg-white dark:bg-gray-800">
      <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">
        Book: {roomName}
      </h2>
      
      {error && <p className="text-red-500 text-sm">{error}</p>}

      <input name="title" placeholder="Booking Title" required className="w-full border p-2 rounded dark:bg-gray-700" />
      
      <div className="grid grid-cols-2 gap-4">
        <input type="datetime-local" name="startTime" required className="w-full border p-2 rounded dark:bg-gray-700" />
        <input type="datetime-local" name="endTime" required className="w-full border p-2 rounded dark:bg-gray-700" />
      </div>

      <select name="type" className="w-full border p-2 rounded dark:bg-gray-700">
        <option value={0}>Meeting</option>
        <option value={1}>Workshop</option>
      </select>

      <input type="email" name="organizerEmail" placeholder="Organizer Email" required className="w-full border p-2 rounded dark:bg-gray-700" />

      <textarea name="description" placeholder="Description (optional)" className="w-full border p-2 rounded dark:bg-gray-700" />

      <button type="submit" className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
        Create Booking
      </button>
    </form>
  );
}