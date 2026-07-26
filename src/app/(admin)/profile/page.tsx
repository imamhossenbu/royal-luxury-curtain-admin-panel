import { ProfileUpdateForm } from "@/components/profile/ProfileUpdateForm";
import { ChangePasswordForm } from "@/components/profile/ChangePasswordForm";

export default function ProfilePage() {
  return (
    <div className="max-w-xl mx-auto space-y-5 pb-20">
      <h2 className="text-xl font-bold text-black">My Profile</h2>

      <div className="bg-white border border-peach/20 rounded-2xl p-5">
        <h3 className="text-base font-bold text-black mb-4">Update Info</h3>
        <ProfileUpdateForm />
      </div>

      <div className="bg-white border border-peach/20 rounded-2xl p-5">
        <h3 className="text-base font-bold text-black mb-4">Security</h3>
        <ChangePasswordForm />
      </div>
    </div>
  );
}
