"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, MicOff } from "lucide-react";
import { meetingMeta, transcriptLines } from "@/data/transcript";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

export default function TranscriptCard() {
  const [visibleCount, setVisibleCount] = useState(2);
  const [isRecording, setIsRecording] = useState(true);

  useEffect(() => {
    if (visibleCount >= transcriptLines.length) return;
    const timer = setTimeout(() => setVisibleCount((v) => v + 1), 1600);
    return () => clearTimeout(timer);
  }, [visibleCount]);

  const visibleLines = transcriptLines.slice(0, visibleCount);

  return (
    <Card padding="sm" className="overflow-hidden p-0">
      <div className="px-4 py-3 border-b border-[#f1f5f9] flex items-center justify-between bg-[#f8fafc]">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#ef4444]" />
            <div className="w-3 h-3 rounded-full bg-[#f59e0b]" />
            <div className="w-3 h-3 rounded-full bg-[#10b981]" />
          </div>
          <span className="text-[12px] font-medium text-[#64748b] ml-1">
            {meetingMeta.title}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <motion.div
            animate={{ scale: isRecording ? [1, 1.15, 1] : 1 }}
            transition={{ repeat: isRecording ? Infinity : 0, duration: 1.5 }}
            className="flex items-center gap-1.5"
          >
            <div className={`w-2 h-2 rounded-full ${isRecording ? "bg-[#ef4444]" : "bg-[#94a3b8]"}`} />
            <span className="text-[11px] font-semibold text-[#ef4444]">
              {isRecording ? "REC" : "PAUSED"}
            </span>
          </motion.div>
          <button
            type="button"
            onClick={() => setIsRecording(!isRecording)}
            className="p-1 rounded-md hover:bg-[#f1f5f9] transition-colors cursor-pointer"
            aria-label="Toggle recording"
          >
            {isRecording ? (
              <Mic className="w-3.5 h-3.5 text-[#0369a1]" />
            ) : (
              <MicOff className="w-3.5 h-3.5 text-[#94a3b8]" />
            )}
          </button>
        </div>
      </div>

      <div className="p-4 space-y-4 max-h-[340px] overflow-y-auto">
        <AnimatePresence initial={false}>
          {visibleLines.map((line) => (
            <motion.div
              key={line.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className={`flex gap-3 rounded-xl p-2 -mx-2 ${line.highlight ? "bg-[#f0f9ff]/80" : ""}`}
            >
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white flex-shrink-0 mt-0.5"
                style={{ backgroundColor: line.color }}
              >
                {line.initials}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                  <span className="text-[12px] font-semibold text-[#0f172a]">{line.speaker}</span>
                  <span className="text-[11px] text-[#94a3b8]">{line.time}</span>
                  {line.highlight && (
                    <Badge variant="blue" className="text-[10px] py-0 px-1.5">
                      Key point
                    </Badge>
                  )}
                </div>
                <p className="text-[13px] text-[#334155] leading-relaxed">{line.text}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {visibleCount < transcriptLines.length && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-full bg-[#f1f5f9] flex items-center justify-center">
              <div className="flex gap-0.5">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                    className="w-1 h-1 rounded-full bg-[#94a3b8]"
                  />
                ))}
              </div>
            </div>
            <span className="text-[12px] text-[#94a3b8] italic">Transcribing...</span>
          </motion.div>
        )}
      </div>

      <div className="px-4 py-2.5 border-t border-[#f1f5f9] bg-[#f8fafc] flex items-center justify-between">
        <span className="text-[11px] text-[#94a3b8]">
          {meetingMeta.participants} speakers · {meetingMeta.duration}
        </span>
        <span className="text-[11px] font-medium text-[#0369a1]">Speaker-aware transcript</span>
      </div>
    </Card>
  );
}
