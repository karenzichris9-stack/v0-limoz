"use client"

export function FullWidthVideo() {
  return (
    <section className="py-12 md:py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl">
          <video
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download-EcUJPjGxQsl3NcOqyAoOWjMRcl0r6u.mp4"
            controls
            autoPlay
            muted
            loop
            className="w-full h-auto block rounded-lg shadow-lg"
            style={{ aspectRatio: "16/9", objectFit: "cover" }}
          />
        </div>
      </div>
    </section>
  )
}
