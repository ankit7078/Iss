import React from "react";
import { MapPin, Globe, Home, Hash } from "lucide-react";

export default function LocationDetails() {
    return (
        <div className="bg-white dark:bg-gray-900 shadow-lg rounded-2xl m-3 dm:m-6 p-8 border border-gray-200 dark:border-gray-700">
            {/* Header */}
            <div className="flex items-center justify-between  pb-3 mb-4">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <MapPin className="w-7 h-7 " />
                    Location
                </h2>
            </div>

            {/* Grid Layout */}
            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                    <p className="flex items-center text-gray-700 dark:text-gray-300">
                        <Home className="w-5 h-5 text-blue-500 mr-2" />
                        <span className="text-base font-semibold mr-2">Address:</span>
                        <span className="text-sm font-normal">Dehradun</span>
                    </p>
                    <p className="flex items-center text-gray-700 dark:text-gray-300">
                        <Globe className="w-5 h-5 text-green-500 mr-2" />
                        <span className="text-base font-semibold mr-2">State:</span>
                        <span className="text-sm font-normal">Uttarakhand</span>
                    </p>
                    <p className="flex items-center text-gray-700 dark:text-gray-300">
                        <Hash className="w-5 h-5 text-purple-500 mr-2" />
                        <span className="text-base font-semibold mr-2">Pincode:</span>
                        <span className="text-sm font-normal">248001</span>
                    </p>
                </div>

                <div className="space-y-4">
                    <p className="flex items-center text-gray-700 dark:text-gray-300">
                        <MapPin className="w-5 h-5 text-red-500 mr-2" />
                        <span className="text-base font-semibold mr-2">City:</span>
                        <span className="text-sm font-normal">Dehradun</span>
                    </p>
                    <p className="flex items-center text-gray-700 dark:text-gray-300">
                        <Globe className="w-5 h-5 text-yellow-500 mr-2" />
                        <span className="text-base font-semibold mr-2">Country:</span>
                        <span className="text-sm font-normal">India</span>
                    </p>
                </div>
            </div>
        </div>
    );
}
