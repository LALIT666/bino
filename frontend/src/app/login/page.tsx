import { Suspense } from "react";
import AuthForm from "@/src/components/AuthForm";
export default function Login() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <AuthForm mode="login" />
    </Suspense>
  );
}
