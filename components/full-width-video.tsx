"use client"

export function FullWidthVideo() {
  return (
    <section className="w-full bg-white py-0">
      <div className="w-full max-w-full">
        <video
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download-EcUJPjGxQsl3NcOqyAoOWjMRcl0r6u.mp4"
          controls
          autoPlay
          muted
          loop
          className="w-full h-auto block"
          style={{ aspectRatio: "16/9", objectFit: "cover" }}
        />
      </div>
    </section>
  )
}
