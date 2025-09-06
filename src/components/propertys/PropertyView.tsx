import { useEffect, useRef, Suspense, lazy } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import {
  Heart,
  Mail,
  MapPin,
  Clock,
  Bed,
  Users,
  Wifi,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Image,
  Star,
  HelpCircle,
  Award,
  Briefcase,
  FileText,
  Search,
  Tag,
  BarChart2,
} from "lucide-react";

// Lazy imports for tabs
const tabComponents = {
  enquiry: lazy(() => import("./tabs/EnquiryTab")),
  basic_details: lazy(() => import("./tabs/BasicDetailsTab")),
  location: lazy(() => import("./tabs/LocationTab")),
  working_hours: lazy(() => import("./tabs/WorkingHourseTab")),
  accommodation: lazy(() => import("./tabs/AccommodationTab")),
  amenities: lazy(() => import("./tabs/AmenitiesTab")),
  teachers: lazy(() => import("./tabs/TeachersTab")),
  courses: lazy(() => import("./tabs/CoursesTab")),
  gallery: lazy(() => import("./tabs/FileA")),
  reviews: lazy(() => import("./tabs/ReviewsTab")),
  faqs: lazy(() => import("./tabs/FaqsTab")),
  hiring: lazy(() => import("./tabs/HiringTab")),
  seo: lazy(() => import("./tabs/Seotab")),
  coupons: lazy(() => import("./tabs/CouponsTab")),
};

export function PropertyView() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const scrollRef = useRef(null);

  const tabs = [
    { id: "enquiry", label: "Enquiry", icon: Mail },
    { id: "basic_details", label: "Basic Details", icon: MapPin },
    { id: "location", label: "Location", icon: MapPin },
    { id: "working_hours", label: "Working Hours", icon: Clock },
    { id: "accommodation", label: "Accommodation", icon: Bed },
    { id: "amenities", label: "Amenities", icon: Wifi },
    { id: "teachers", label: "Teachers", icon: Users },
    { id: "courses", label: "Courses", icon: BookOpen },
    { id: "gallery", label: "Gallery", icon: Image },
    { id: "reviews", label: "Reviews", icon: Star },
    { id: "faqs", label: "FAQs", icon: HelpCircle },
    { id: "certifications", label: "Certifications", icon: Award },
    { id: "hiring", label: "Hiring", icon: Briefcase },
    { id: "applications", label: "Applications", icon: FileText },
    { id: "seo", label: "SEO", icon: Search },
    { id: "coupons", label: "Coupons", icon: Tag },
    { id: "analytics", label: "Analytics", icon: BarChart2 },
  ];

  const activeTab = searchParams.get("tab") || "enquiry";

  const scrollTabs = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -200 : 200,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    if (!searchParams.get("tab")) {
      setSearchParams({ tab: "enquiry" });
    }
  }, [searchParams, setSearchParams]);

  const handleTabClick = (tabId) => {
    if (tabId === "analytics") {
      navigate("/analytics"); // Redirect for analytics
    } else {
      setSearchParams({ tab: tabId });
    }
  };

  const ActiveTabComponent =
    tabComponents[activeTab] || (() => <p>Not found</p>);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className=" sm:py-4 sm:py-6 sm:px-3 sm:px-4">
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 mb-6 p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6">
            <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-yellow-400 to-orange-600 rounded-full flex items-center justify-center mx-auto sm:mx-0">
              <span className="text-white font-bold text-xl sm:text-2xl">IY</span>
            </div>
            <div className="flex-1 flex flex-col sm:flex-row sm:justify-between gap-3">
              <div className="text-center sm:text-left">
                <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                  IYENGAR YOGA CENTRE
                </h1>
                <p className="text-gray-600 dark:text-gray-400">Yoga Studio</p>
              </div>
              <div className="flex flex-wrap justify-center sm:justify-end gap-2">
                <button className="inline-flex items-center justify-center px-3 sm:px-4 py-2 rounded-lg text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 w-full sm:w-auto">
                  <Heart className="w-4 h-4 mr-2" />
                  Follow
                </button>
                <button className="inline-flex items-center justify-center px-3 sm:px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 w-full sm:w-auto">
                  <Mail className="w-4 h-4 mr-2" />
                  E-mail
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 mb-6">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between px-3 sm:px-6 py-3 sm:py-4">
              <div
                ref={scrollRef}
                className="flex space-x-4 sm:space-x-8 overflow-x-auto scrollbar-hide"
              >
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => handleTabClick(tab.id)}
                    className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-xs sm:text-sm whitespace-nowrap ${
                      activeTab === tab.id
                        ? "border-blue-500 text-blue-600 dark:text-blue-400"
                        : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                    }`}
                  >
                    <tab.icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>
              <div className="hidden sm:flex items-center space-x-2">
                <button
                  onClick={() => scrollTabs("left")}
                  className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => scrollTabs("right")}
                  className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {activeTab !== "analytics" && (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
            {/* <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-3 sm:mb-4">
              {tabs.find((t) => t.id === activeTab)?.label}
            </h2> */}
            <Suspense fallback={<p>Loading...</p>}>
              <ActiveTabComponent />
            </Suspense>
          </div>
        )}
      </div>
    </div>
  );
}
