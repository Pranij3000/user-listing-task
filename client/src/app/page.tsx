import Link from "next/link";

export default function Home() {
  return (
    <>
      <section className="homepage h-dvh flex items-center justify-center">
        <div className="links-wrapper">
          <h1 className="text-4xl md:text-5xl font-semibold mb-7">Frontend Task</h1>
          <ul>
            <li>
              <Link
                className="text-[16px] md:text-xl hover:text-blue-600"
                href="/register"
              >
                Go to Register page
              </Link>
            </li>
            <li>
              <Link
                className="text-[16px] md:text-xl hover:text-blue-600"
                href="/login"
              >
                Go to Login page
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
