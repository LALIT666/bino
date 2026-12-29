"use client";

import { useAuthStore } from "@/src/store/useAuthStore";
import ProtectedRoute from "@/src/components/ProtectedRoute";

export default function ProfilePage() {
  const user = useAuthStore((state) => state.user);

  return (
    <ProtectedRoute>
      {user && (
        <section>
          <h1>Your profile</h1>

          <dl>
            <div>
              <dt>Username</dt>
              <dd>{user.username}</dd>
            </div>

            <div>
              <dt>Email</dt>
              <dd>{user.email}</dd>
            </div>
          </dl>
        </section>
      )}
    </ProtectedRoute>
  );
}
