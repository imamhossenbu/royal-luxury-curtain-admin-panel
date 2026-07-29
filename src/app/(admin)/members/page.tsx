import { AdminListClient } from "@/components/members/AdminListClient";

export const metadata = {
  title: "Members — Admin Panel",
};

export default function MembersPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-5">
      <div className="md:hidden">
        <h2 className="text-xl font-bold text-black">Members</h2>
        <p className="text-sm text-black/40 mt-0.5">Manage admin accounts</p>
      </div>
      <div className="hidden md:block mb-2">
        <h2 className="text-2xl font-bold text-black">Members</h2>
        <p className="text-sm text-black/40 mt-1">Team & permissions</p>
      </div>
      <AdminListClient />
    </div>
  );
}
