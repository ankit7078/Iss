import { Home, User } from "lucide-react";
import { Dashboard } from "../pages/Dashboard";
import { UsersPage } from "../components/pages/UsersPage";

export const SidbarNavigations = [
    {
        name: "dashboard",
        id: "dashboard",
        icon: Home,
        href: "/dashboard",
        component: Dashboard,
        roles: ["Super Admin"],
        Permission: "Read Users"

    },
    {
        name: "users",
        id: "users",
        icon: User,
        href: "/dashboard/users",
        component: UsersPage,
        roles: ["Super Admin"],
        Permission: "Read Users"

    },
]

export const NonSiderbarNavigations = [
    {
        name: "profile",
        id: "profile",
        href: "/dashboard/profile",
        // Component:Profile,
        roles: ["User", "Property Manager", "Seo Manager", "Editor", "Super Admin"],
    }
]

export const AuthNavigations = [
    {
        name: "Login",
        id: "login",
        href: "/",
        // component: Login,
        guestOnly: true,
    }
]

export const PublicNavigations = [
    {
        name: "Forgot Password",
        href: "/forgot-password",
        // component: Forgotpassword,
        public: true,
    }
]
export const NonLayoutNavigations = [
    {
        name: "Forgot Password Swal",
        href: "/forgot-password/:email",
        // component: ForgotpasswordSwal,
        public: true,
    }
]