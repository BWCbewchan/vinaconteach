import { redirect } from 'next/navigation';

export default function AdminPage() {
    redirect('/admin/dashboard');

    // This return is unreachable but satisfies the React Component contract
    return null;
}
