import Image from "next/image";
import aboutImg from "../../public/about.png";
import watermarkImg from "../../public/watermark.png";

const benefits = [
  {
    title: "100K+ Models",
    description:
      "Access our vast library of community-created 3D models, from practical tools to artistic creations.",
  },
  {
    title: "Active Community",
    description:
      "Join thousands of makers who share tips, provide feedback, and collaborate on projects.",
  },
  {
    title: "Free to Use",
    description:
      "Most models are free to download, with optional premium features for power users.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-white text-neutral-900">
      <section className="mx-auto flex max-w-6xl flex-col items-center gap-12 px-6 py-20 md:flex-row md:gap-20 md:py-28">
        <div className="flex w-full justify-center md:w-1/2">
          <Image
            className="h-auto w-full max-w-md object-contain drop-shadow-xl"
            src={aboutImg}
            alt="3D printing model"
            priority
          />
        </div>

        <div className="w-full max-w-xl text-center md:w-1/2 md:text-left">
          <p className="mb-4 text-base font-semibold text-blue-600">
            About PrintForge
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-neutral-900 md:text-5xl">
            Empowering makers worldwide
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-neutral-500">
            Founded in 2023, PrintForge has quickly become the go-to platform
            for 3D printing enthusiasts, makers, and professional designers to
            share and discover amazing STL files for 3D printing. Our mission
            is to foster a vibrant community where creativity meets technology,
            enabling anyone to bring their ideas to life through 3D printing.
          </p>
        </div>
      </section>

      <section className="border-y border-neutral-200 bg-neutral-50">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 text-center md:grid-cols-3 md:gap-0 md:py-16">
          {benefits.map((benefit) => (
            <div
              className="px-4 md:border-r md:border-neutral-200 last:md:border-r-0"
              key={benefit.title}
            >
              <p className="text-2xl font-bold tracking-tight text-neutral-900">
                {benefit.title}
              </p>
              <p className="mx-auto mt-3 max-w-xs text-base leading-relaxed text-neutral-500">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
