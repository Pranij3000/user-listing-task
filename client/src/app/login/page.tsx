import LoginForm from "@/src/components/forms/LoginForm";
import Link from "next/link";

export default function page() {
  return (
    <>
      <section className="my-23">
        <div className="container max-w-xl px-5 mx-auto">
          <h1 className="text-2xl mb-2">Login</h1>
          <Link
            href="/register"
            className="text-gray-700 text-sm"
          >
            Register first?
          </Link>
          <LoginForm />
        </div>
      </section>
    </>
  );
}
