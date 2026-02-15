import DashboardLayout from "@/app/components/DashboardLayout";

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <DashboardLayout role="rnd">
            {children}
        </DashboardLayout>
    );
}
