import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Heart, Music } from "lucide-react";

export default function WeddingWebsite() {
  const weddingDate = new Date("July 4, 2026 00:00:00").getTime();

  const [timeLeft, setTimeLeft] = useState(getTimeRemaining());
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    attending: "yes",
    guests: 1,
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const audioRef = useRef(null);

  function getTimeRemaining() {
    const now = new Date().getTime();
    const difference = weddingDate - now;

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeRemaining());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (musicPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }

    setMusicPlaying(!musicPlaying);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const response = await fetch("https://formspree.io/f/xqedqbnz", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitted(true);
      } else {
        const data = await response.json();
        setError(data?.errors?.[0]?.message || "Submission failed");
      }
    } catch (err) {
      setError("Network error. Please try again.");
    }
  };

  return (
    <div className="bg-neutral-50 text-neutral-800 font-serif scroll-smooth">
      {/* Background Music */}
      <audio
        ref={audioRef}
        src="/music.mp3"
        loop
      />

      <button
        onClick={toggleMusic}
        className="fixed bottom-6 right-6 bg-white shadow-xl p-4 rounded-full z-50"
      >
        <Music size={20} />
      </button>

      {/* HERO */}
      <section className="h-screen flex flex-col items-center justify-center text-center px-6 bg-[url('https://images.unsplash.com/photo-1509927083803-4bd519298ac4')] bg-cover bg-center relative">
        <div className="absolute inset-0 bg-black/30" />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="relative bg-white/80 backdrop-blur-xl p-12 rounded-2xl shadow-2xl"
        >
          <h1 className="text-5xl md:text-7xl mb-6 tracking-wide">
            Savvas & Andri
          </h1>
          <p className="text-xl mb-4 uppercase tracking-[0.3em]">
            July 4th, 2026
          </p>
          <p className="italic">A celebration of love</p>
        </motion.div>
      </section>

      {/* COUNTDOWN */}
      <section className="py-24 text-center bg-white">
        <h2 className="text-4xl mb-12">Countdown to Forever</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {Object.entries(timeLeft).map(([label, value]) => (
            <Card key={label} className="rounded-2xl shadow-xl">
              <CardContent className="p-10">
                <p className="text-4xl font-bold">{value}</p>
                <p className="uppercase tracking-widest text-sm mt-2">
                  {label}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* OUR STORY */}
      <section className="py-32 px-6 bg-neutral-100 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-4xl mb-10">Our Story</h2>
          <p className="text-lg leading-relaxed">
            From the first hello to forever — our journey has been filled with
            laughter, growth, and unconditional love. We cannot wait to gather
            our favorite people in one place to begin this new chapter.
          </p>
        </motion.div>
      </section>

      {/* RSVP */}
      <section className="py-32 px-6 bg-neutral-100">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl mb-10">RSVP</h2>

          {submitted ? (
            <p className="text-xl">Thank you for your response 🤍</p>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-6 text-left bg-white p-10 rounded-2xl shadow-xl"
            >
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                required
                onChange={handleChange}
                className="w-full border p-3 rounded-xl"
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                required
                onChange={handleChange}
                className="w-full border p-3 rounded-xl"
              />
              <select
                name="attending"
                onChange={handleChange}
                className="w-full border p-3 rounded-xl"
              >
                <option value="yes">Joyfully Accepts</option>
                <option value="no">Regretfully Declines</option>
              </select>
              <input
                type="number"
                name="guests"
                min="1"
                max="5"
                onChange={handleChange}
                className="w-full border p-3 rounded-xl"
                placeholder="Number of Guests"
              />
              <textarea
                name="message"
                placeholder="Leave us a message"
                onChange={handleChange}
                className="w-full border p-3 rounded-xl"
              />

              {error && (
                <p className="text-red-500 text-sm">{error}</p>
              )}

              <Button className="w-full rounded-2xl py-6 text-lg">
                Send RSVP
              </Button>
            </form>
          )}
        </div>
      </section>

      <footer className="py-12 text-center text-sm text-neutral-500">
        Savvas & Andri — July 4th, 2026
      </footer>
    </div>
  );
}
