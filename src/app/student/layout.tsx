import DashboardLayout from "@/app/components/DashboardLayout";

// Force update
export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <DashboardLayout role="student">
            {children}
        </DashboardLayout>
    );
}
