import Image from "next/image"
import watermarkImg from '../../../public/watermark.png'

const AboutMissionPage = () => {
  return (
    <div>
        <section className="mx-auto max-w-3xl px-6 py-20 text-center md:py-28">
        <p className="text-base font-semibold text-blue-600">Our vision</p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
          Making ideas tangible
        </h2>
        <div className="mt-8 space-y-5 text-lg leading-relaxed text-neutral-500">
          <p>
            At PrintForge, we believe that 3D printing is revolutionizing the
            way we create, prototype, and manufacture. Our platform serves as a
            bridge between designers and makers, enabling the sharing of
            knowledge and creativity that pushes the boundaries of what&apos;s
            possible with 3D printing.
          </p>
          <p>
            Whether you&apos;re a hobbyist looking for your next weekend project,
            an educator seeking teaching materials, or a professional designer
            wanting to share your creations, PrintForge provides the tools and
            community to support your journey in 3D printing.
          </p>
        </div>
        <Image
          className="mx-auto mt-10 h-auto w-48 opacity-80"
          src={watermarkImg}
          alt="PrintForge"
        />
      </section>
    </div>
  )
}

export default AboutMissionPage