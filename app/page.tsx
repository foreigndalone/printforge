import Image from "next/image";
import hero from "../public/hero.png";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-6 py-12">
      <section
        className="mx-auto flex w-full max-w-6xl flex-col items-center justify-center gap-12 md:flex-row md:gap-20"
        aria-labelledby="hero-title"
      >
        <div className="flex max-w-xl flex-col items-center text-center md:items-start md:text-left">
          <p className="mb-4 text-base font-semibold text-blue-600">
            Your go-to platform for 3D printing files
          </p>
          <h1
            id="hero-title"
            className="text-5xl font-bold leading-tight tracking-tight text-neutral-900 md:text-6xl"
          >
            Discover what’s possible with 3D printing
          </h1>
          <p className="mt-6 max-w-lg text-xl leading-relaxed text-neutral-500">
            Join our community of creators and explore a vast library of
            user-submitted models.
          </p>
          <a
            className="mt-8 rounded-full bg-blue-600 px-6 py-3 font-medium text-white transition-colors hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
            href="#models"
          >
            Browse models
          </a>
        </div>

        <div className="flex shrink-0 justify-center" aria-hidden="true">
          <Image
            className="h-120 w-120 max-w-sm object-contain drop-shadow-xl md:max-w-md"
            src={hero}
            alt=""
          />
        </div>
      </section>
    </main>
  );
}
