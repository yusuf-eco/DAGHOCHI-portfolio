"use client";

import { useState } from "react";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    // Replace with your form endpoint or email service
    await new Promise((r) => setTimeout(r, 800));
    setStatus("sent");
  };

  return (
    <section
      id="contact"
      className="border-t border-zinc-800/50 bg-[#0a0a0a] py-20 px-4"
    >
      <div className="mx-auto max-w-xl">
        <h2 className="font-serif mb-10 text-center text-3xl font-light tracking-wide text-white md:text-4xl">
          Get in Touch
        </h2>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-6"
        >
          <div>
            <label htmlFor="name" className="mb-2 block text-sm tracking-wider text-zinc-400">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              className="w-full border border-zinc-700 bg-transparent px-4 py-3 text-white placeholder-zinc-600 focus:border-zinc-500 focus:outline-none"
              placeholder="Your name"
            />
          </div>
          <div>
            <label htmlFor="email" className="mb-2 block text-sm tracking-wider text-zinc-400">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="w-full border border-zinc-700 bg-transparent px-4 py-3 text-white placeholder-zinc-600 focus:border-zinc-500 focus:outline-none"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label htmlFor="message" className="mb-2 block text-sm tracking-wider text-zinc-400">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              className="w-full resize-none border border-zinc-700 bg-transparent px-4 py-3 text-white placeholder-zinc-600 focus:border-zinc-500 focus:outline-none"
              placeholder="Your message"
            />
          </div>
          <button
            type="submit"
            disabled={status === "sending"}
            className="mt-2 w-full border border-white py-3 text-sm font-medium tracking-widest text-white transition-colors hover:bg-white hover:text-[#0a0a0a] disabled:opacity-50"
          >
            {status === "sending"
              ? "Sending…"
              : status === "sent"
                ? "Message sent"
                : "Send"}
          </button>
        </form>
      </div>
    </section>
  );
}
