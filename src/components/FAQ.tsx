"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "Why real-time vs. a regular AI notetaker?",
    answer: "Unlike traditional bots that join your meeting and send notes hours later, Cluely works in real-time on your machine. This means you get instant answers during the meeting when you actually need them, without any awkward bots joining the call."
  },
  {
    question: "Who is Cluely for?",
    answer: "Cluely is built for professionals who want an edge in meetings—sales reps, founders, PMs, and engineers who need quick answers, live notes, or language translation without making others feel like they are being recorded."
  },
  {
    question: "Is Cluely free?",
    answer: "Cluely offers a free tier so you can test the waters. For power users needing unlimited transcription and advanced AI features, we offer premium plans tailored to your needs."
  },
  {
    question: "How is it undetectable in meetings?",
    answer: "Cluely runs locally as an overlay on your machine. It captures system audio directly rather than joining as a participant, so there's no bot in the participant list, and its UI is hidden from standard screen-sharing tools."
  },
  {
    question: "What languages and apps are supported?",
    answer: "We support over 12 languages including English, Spanish, French, German, and Chinese. Cluely works universally across Zoom, Google Meet, Microsoft Teams, Webex, and any other tool that outputs audio on your computer."
  },
  {
    question: "Can I talk to customer support?",
    answer: "Absolutely. We pride ourselves on quick, human support. You can reach out to us anytime via the contact link in our footer or directly through the app."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 bg-black">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-medium mb-12 text-center text-white">Frequently asked questions</h2>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-white/10 rounded-2xl overflow-hidden bg-[#111]">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
              >
                <span className="font-medium text-white">{faq.question}</span>
                <ChevronDown className={cn("w-5 h-5 text-gray-400 transition-transform", openIndex === i && "rotate-180")} />
              </button>
              <div
                className={cn(
                  "px-6 text-gray-400 text-sm leading-relaxed overflow-hidden transition-all duration-200",
                  openIndex === i ? "max-h-96 pb-5 opacity-100" : "max-h-0 opacity-0"
                )}
              >
                {faq.answer}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-32 text-center">
          <h2 className="text-3xl sm:text-4xl font-medium mb-4 text-white">Meeting AI that helps during the call, not after.</h2>
          <p className="text-gray-400 text-lg mb-8">Try Cluely on your next meeting today.</p>
          <a href="#download" className="inline-block bg-white text-black px-8 py-4 rounded-full text-lg font-medium hover:bg-gray-200 transition-colors">
            Download on the App Store
          </a>
        </div>
      </div>
    </section>
  );
}
