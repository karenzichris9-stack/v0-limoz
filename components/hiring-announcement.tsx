'use client'

import Link from "next/link"
import { Briefcase, AlertCircle, ArrowRight } from "lucide-react"

export function HiringAnnouncement() {
  return (
    <div className="bg-gradient-to-r from-[#1a472a] via-[#2d5a3d] to-[#1a472a] border-l-4 border-[#ffd700] relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#ffd700] rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          {/* Left side - announcement text */}
          <div className="flex-1 flex items-start gap-4">
            <div className="flex-shrink-0 mt-1">
              <Briefcase className="w-6 h-6 sm:w-8 sm:h-8 text-[#ffd700]" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg sm:text-2xl font-bold text-white mb-2">
                We&apos;re Hiring Professional Drivers
              </h3>
              <p className="text-gray-200 text-sm sm:text-base mb-3">
                Join Rwanda&apos;s premier executive transport company. We&apos;re looking for experienced, professional drivers to join our elite team. Competitive benefits, modern fleet, and professional working environment.
              </p>
              <ul className="space-y-1 text-xs sm:text-sm text-gray-300">
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-[#ffd700] rounded-full" />
                  Valid professional driving license required
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-[#ffd700] rounded-full" />
                  Background check and safety clearance
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-[#ffd700] rounded-full" />
                  Excellent customer service skills
                </li>
              </ul>
            </div>
          </div>

          {/* Right side - CTA button */}
          <div className="w-full sm:w-auto">
            <Link
              href="tel:+250788380013"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-[#ffd700] hover:bg-[#ffed4e] text-gray-900 font-bold rounded-lg transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl group"
            >
              Apply Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <p className="text-xs text-gray-300 mt-2 text-center sm:text-right">
              Call: +250 788 380 013
            </p>
          </div>
        </div>

        {/* Optional: Bottom accent bar */}
        <div className="mt-6 pt-6 border-t border-[#ffd700]/20">
          <p className="text-xs text-gray-400 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-[#ffd700]" />
            Applications reviewed on a rolling basis. Submit your CV and references for consideration.
          </p>
        </div>
      </div>
    </div>
  )
}
