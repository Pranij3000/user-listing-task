import LoginForm from "@/src/components/forms/LoginForm";

export default function page() {
  return (
    <>
      <section className="my-23">
        <div className="container max-w-xl px-5 mx-auto">
          <h1 className="text-2xl">Login</h1>
          <LoginForm />
        </div>
      </section>
    </>
  );
}
