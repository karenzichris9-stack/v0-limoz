'use client'

export function VideoShowcase() {
  return (
    <div className="w-full bg-gradient-to-b from-gray-900 to-black py-6 sm:py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Compact video container */}
        <div className="relative w-full max-w-2xl mx-auto rounded-xl overflow-hidden shadow-2xl border border-[#ffd700]/20 hover:border-[#ffd700]/40 transition-all duration-300">
          <div className="relative w-full pt-[56.25%]">
            <video
              className="absolute inset-0 w-full h-full object-cover"
              controls
              autoPlay
              muted
              loop
              controlsList="nodownload"
            >
              <source src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download-EcUJPjGxQsl3NcOqyAoOWjMRcl0r6u.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>
    </div>
  )
}
