import RegisterForm from "@/src/components/forms/RegisterForm";

export default function page() {
  return (
    <>
      <section className="my-23">
        <div className="container max-w-xl px-5 mx-auto">
          <h1 className="text-2xl">Register</h1>
          <RegisterForm />
        </div>
      </section>
    </>
  );
}
