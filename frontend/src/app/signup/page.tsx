import { Suspense } from "react";
import AuthForm from "@/src/components/AuthForm";

export default function Signup() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <AuthForm mode="signup" />
    </Suspense>
  );
}
