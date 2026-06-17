"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Building2, Send, CheckCircle, MapPin, Clock } from "lucide-react";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
const useCases = [
  "Team productivity",
  "Sales call intelligence",
  "Product meetings",
  "Enterprise rollout",
  "Security review",
  "Other",
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [useCase, setUseCase] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div className="pt-20 min-h-screen bg-[#f8fafc]">
      <section className="py-16 bg-white border-b border-[#e2e8f0]">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold text-[#0f172a] tracking-tight mb-4"
          >
            Request a demo
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[18px] text-[#64748b] max-w-xl mx-auto"
          >
            Tell us about your team and we&apos;ll show you how MeetMind AI fits your workflow.
          </motion.p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="space-y-6">
            {[
              { icon: Mail, title: "Email", value: "hello@meetmind.ai" },
              { icon: Building2, title: "Sales", value: "sales@meetmind.ai" },
            ].map(({ icon: Icon, title, value }) => (
              <Card key={title} padding="sm">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#e0f2fe] flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#0369a1]" />
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold text-[#0f172a]">{title}</p>
                    <a href={`mailto:${value}`} className="text-[13px] text-[#0369a1] hover:underline">
                      {value}
                    </a>
                  </div>
                </div>
              </Card>
            ))}

            <Card className="bg-[#0f172a] text-white border-[#1e293b]">
              <h3 className="text-[15px] font-semibold mb-4">Office</h3>
              <div className="space-y-3 text-[13px] text-[#94a3b8]">
                <div className="flex gap-3">
                  <MapPin className="w-4 h-4 flex-shrink-0" />
                  <span>340 Pine St, Suite 800, San Francisco, CA 94104</span>
                </div>
                <div className="flex gap-3">
                  <Clock className="w-4 h-4 flex-shrink-0" />
                  <span>Mon–Fri, 9AM–6PM PST</span>
                </div>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-2">
            <Card padding="lg">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-[#d1fae5] rounded-full flex items-center justify-center mx-auto mb-5">
                    <CheckCircle className="w-8 h-8 text-[#10b981]" />
                  </div>
                  <h3 className="text-[22px] font-bold text-[#0f172a] mb-2">Request received</h3>
                  <p className="text-[15px] text-[#64748b]">
                    We typically respond within 2 business hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <Input label="First name" name="firstName" required placeholder="Sarah" />
                    <Input label="Last name" name="lastName" required placeholder="Kim" />
                  </div>
                  <Input
                    label="Work email"
                    name="email"
                    type="email"
                    required
                    placeholder="sarah@company.com"
                  />
                  <Input label="Company" name="company" placeholder="Acme Corp" />
                  <div>
                    <label className="block text-[13px] font-semibold text-[#334155] mb-1.5">
                      Team size
                    </label>
                    <select
                      name="teamSize"
                      className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] text-[14px] bg-white focus:outline-none focus:ring-2 focus:ring-[#0369a1]/30"
                    >
                      <option value="">Select size</option>
                      <option>1–5</option>
                      <option>6–25</option>
                      <option>26–100</option>
                      <option>101–500</option>
                      <option>500+</option>
                    </select>
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold text-[#334155] mb-2">Use case</p>
                    <div className="flex flex-wrap gap-2">
                      {useCases.map((uc) => (
                        <button
                          key={uc}
                          type="button"
                          onClick={() => setUseCase(uc)}
                          className={`text-[13px] font-medium px-3 py-1.5 rounded-lg border cursor-pointer transition-all ${
                            useCase === uc
                              ? "bg-[#e0f2fe] text-[#0369a1] border-[#bae6fd]"
                              : "bg-[#f8fafc] text-[#64748b] border-[#e2e8f0]"
                          }`}
                        >
                          {uc}
                        </button>
                      ))}
                    </div>
                  </div>
                  <Textarea
                    label="Message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell us about your meeting workflow and what you're looking for..."
                  />
                  <Button type="submit" disabled={loading} className="w-full">
                    {loading ? "Sending..." : (
                      <>
                        <Send className="w-4 h-4" />
                        Send demo request
                      </>
                    )}
                  </Button>
                </form>
              )}
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
