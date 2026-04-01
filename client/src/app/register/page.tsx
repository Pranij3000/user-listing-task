import RegisterForm from "@/src/components/forms/RegisterForm";
import Link from "next/link";

export default function page() {
  return (
    <>
      <section className="my-23">
        <div className="container max-w-xl px-5 mx-auto">
          <h1 className="text-2xl mb-2">Register</h1>
          <Link
            href="/login"
            className="text-gray-700 text-sm"
          >
            Already Registered? Go to Login
          </Link>
          <RegisterForm />
        </div>
      </section>
    </>
  );
}
