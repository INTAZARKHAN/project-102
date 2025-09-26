import Image from "next/image"

export default function HomePage() {
  return (
    <section className="text-center py-12">
      <h1 className="text-4xl font-bold mb-4">🌾 Farming and Its Growth Worldwide</h1>
      <p className="text-lg max-w-2xl mx-auto mb-6">
        Farming is the backbone of human civilization. From ancient agriculture
        to modern smart farming, agriculture has evolved to feed billions of
        people worldwide.
      </p>
      <div className="flex justify-center">
        <Image
          src="/khan.jpg"
          alt="Farming Growth"
          width={300}
          height={150}
          className="rounded-lg shadow-lg"
        />
      </div>
    </section>
  )
}
