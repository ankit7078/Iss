import React, { useState } from "react";
import { Sun, Moon, Calendar, MapPin, Clock, Star } from "lucide-react";

export default function EventView() {
    const [darkMode, setDarkMode] = useState(false);

    const eventData = {
        title: "Meditation Yoga Workshop",
        image:
            "https://images.unsplash.com/photo-1552196563-55cd4e45efb3?auto=format&fit=crop&w=1200&q=80",
        eventStart: "8/21/2025",
        eventEnd: "8/29/2025",
        visibilityStart: "8/29/2025",
        visibilityEnd: "8/30/2025",
        difficulty: "Advanced",
        duration: "2 Hours",
        yogaType: "Meditation",
        entrance: "Free",
        status: "Pending",
        address: "Dehradun",
    };

    return (
        <div className={darkMode ? "dark" : ""}>
            <div className="min-h-screen bg-gradient-to-b from-gray-50 via-gray-100 to-gray-200 dark:from-gray-900 dark:via-gray-950 dark:to-black text-gray-900 dark:text-gray-100 transition duration-500">

                {/* Event Card */}
                <main className="max-w-5xl mx-auto mt-8 md:mt-12 p-4 md:p-8 bg-white dark:bg-gray-800 rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-700">

                    {/* Hero Image */}
                    <div className="relative w-full h-56 md:h-80 rounded-2xl overflow-hidden group">
                        <img
                            src={eventData.image}
                            alt={eventData.title}
                            className="w-full h-full object-cover transform group-hover:scale-105 transition duration-700"
                        />
                        <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-6 text-white">
                            <h2 className="text-2xl md:text-4xl font-bold drop-shadow-lg">
                                {eventData.title}
                            </h2>
                            <p className="flex items-center gap-2 text-sm mt-2 opacity-90">
                                <Calendar size={16} /> {eventData.eventStart} – {eventData.eventEnd}
                            </p>
                            <p className="flex items-center gap-2 text-sm opacity-90">
                                <MapPin size={16} /> {eventData.address}
                            </p>
                        </div>
                    </div>

                    {/* Details */}
                    <div className="mt-8">
                        <h3 className="text-lg md:text-xl font-bold mb-4 border-l-4 border-purple-600 pl-3">
                            Event Information
                        </h3>

                        {/* Table for desktop */}
                        <div className="hidden md:block">
                            <table className="w-full text-sm md:text-base border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
                                <tbody>
                                    {Object.entries(eventData).map(([key, value]) => {
                                        if (["title", "image", "address", "eventStart", "eventEnd"].includes(key)) return null;
                                        return (
                                            <tr
                                                key={key}
                                                className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                                            >
                                                <td className="p-3 font-semibold capitalize text-purple-700 dark:text-purple-300">
                                                    {key.replace(/([A-Z])/g, " $1")}
                                                </td>
                                                <td className="p-3">{value}</td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>

                        {/* Card style for mobile */}
                        <div className="grid gap-4 md:hidden">
                            {Object.entries(eventData).map(([key, value]) => {
                                if (["title", "image", "address", "eventStart", "eventEnd"].includes(key)) return null;
                                return (
                                    <div
                                        key={key}
                                        className="p-4 bg-gray-100 dark:bg-gray-700 rounded-xl shadow-md hover:shadow-lg transition"
                                    >
                                        <p className="font-semibold capitalize text-purple-700 dark:text-purple-300">
                                            {key.replace(/([A-Z])/g, " $1")}
                                        </p>
                                        <p className="text-sm mt-1">{value}</p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
