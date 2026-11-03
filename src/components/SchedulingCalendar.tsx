'use client';

import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";
import { DayPicker } from "react-day-picker";
import { setHours, setMinutes, startOfDay, startOfMonth } from "date-fns";
import { Clock, Calendar, Check, ArrowLeft, User, Mail, MessageSquare } from "lucide-react";
import "react-day-picker/dist/style.css";

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface SchedulingCalendarProps {
  formData: FormData;
  onBack: () => void;
  onComplete: (dateTime: Date) => void;
}

const timeSlots = [
  "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"
];

export function SchedulingCalendar({ formData, onBack, onComplete }: SchedulingCalendarProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const today = useMemo(() => startOfDay(new Date()), []);
  const currentMonth = useMemo(() => startOfMonth(today), [today]);

  // Only disable dates before today — today and future stay selectable
  const isDateDisabled = (date: Date) =>
    startOfDay(date).getTime() < today.getTime();

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
  };

  const handleConfirm = async () => {
    if (!selectedDate || !selectedTime) return;

    setIsSubmitting(true);
    
    // Parse the selected time and combine with selected date
    const [time, period] = selectedTime.split(' ');
    const [hours, minutes] = time.split(':').map(Number);
    const periodHours = period === 'PM' && hours !== 12 ? hours + 12 : hours === 12 && period === 'AM' ? 0 : hours;
    
    const scheduledDateTime = setMinutes(setHours(selectedDate, periodHours), minutes);
    
    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    onComplete(scheduledDateTime);
    setIsSubmitting(false);
  };

  const isFormValid = selectedDate && selectedTime;

  return (
    <motion.div
      initial={{ rotateY: 90, opacity: 0 }}
      animate={{ rotateY: 0, opacity: 1 }}
      exit={{ rotateY: -90, opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="w-full"
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className="relative overflow-hidden p-12 px-2 md:px-12 pt-0">
        {/* User info summary */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8 p-4 bg-secondary/30 rounded-xl border border-primary/20"
        >
          <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
            <User className="w-4 h-4 text-primary" />
            Meeting Details
          </h4>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-white/80">
              <User className="w-3 h-3" />
              <span>{formData.name}</span>
            </div>
            <div className="flex items-center gap-2 text-white/80">
              <Mail className="w-3 h-3" />
              <span>{formData.email}</span>
            </div>
            <div className="flex items-center gap-2 text-white/80">
              <MessageSquare className="w-3 h-3" />
              <span className="truncate">{formData.message}</span>
            </div>
          </div>
        </motion.div>

        {/* Calendar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary" />
            Select a Date
          </h3>
          <div className="w-full bg-secondary/20 rounded-xl p-4 border border-primary/20">
            <DayPicker
              mode="single"
              selected={selectedDate}
              onSelect={(date) => {
                if (!date || isDateDisabled(date)) {
                  setSelectedDate(undefined);
                  setSelectedTime("");
                  return;
                }
                setSelectedDate(date);
              }}
              disabled={isDateDisabled}
              startMonth={currentMonth}
              defaultMonth={currentMonth}
              today={today}
              modifiers={{
                selected: selectedDate,
              }}
              modifiersClassNames={{
                disabled: "rdp-day-disabled",
              }}
              modifiersStyles={{
                selected: {
                  backgroundColor: 'transparent',
                  color: 'inherit',
                },
              }}
              className="rdp-custom w-full"
            />
          </div>
        </motion.div>

        {/* Time Slots */}
        <AnimatePresence>
          {selectedDate && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="mb-8"
            >
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" />
                Select a Time
              </h3>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {timeSlots.map((timeSlot) => (
                  <motion.button
                    key={timeSlot}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleTimeSelect(timeSlot)}
                    className={`p-3 rounded-xl border-2 transition-all ${
                      selectedTime === timeSlot
                        ? 'bg-primary text-white border-primary'
                        : 'bg-secondary/20 text-white/80 border-primary/20 hover:border-primary/40'
                    }`}
                  >
                    {timeSlot}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onBack}
            className="flex-1 px-6 py-3 bg-secondary/30 text-white rounded-xl font-medium transition-all border border-primary/20 hover:bg-secondary/40 flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </motion.button>

          <motion.button
            whileHover={{ scale: isFormValid ? 1.02 : 1 }}
            whileTap={{ scale: isFormValid ? 0.98 : 1 }}
            onClick={handleConfirm}
            disabled={!isFormValid || isSubmitting}
            className={`flex-1 px-6 py-3 rounded-xl font-medium transition-all flex items-center justify-center gap-2 ${
              isFormValid && !isSubmitting
                ? 'bg-gradient-to-r from-primary to-accent text-primary-foreground hover:shadow-lg hover:shadow-primary/25'
                : 'bg-secondary/20 text-white/50 cursor-not-allowed'
            }`}
          >
            {isSubmitting ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                />
                Scheduling...
              </>
            ) : (
              <>
                <Check className="w-4 h-4" />
                Confirm Meeting
              </>
            )}
          </motion.button>
        </motion.div>
      </div>

      <style>{`
        .rdp-custom {
          --rdp-accent-color: hsl(var(--primary));
          --rdp-accent-background-color: hsl(var(--primary) / 0.15);
          --rdp-today-color: hsl(var(--primary));
          --rdp-disabled-opacity: 0.35;
          --rdp-day-width: 100%;
          --rdp-day-height: 44px;
          --rdp-day_button-width: 42px;
          --rdp-day_button-height: 42px;
          --rdp-day_button-border-radius: 9999px;
          width: 100%;
          max-width: 100%;
        }

        .rdp-custom.rdp-root,
        .rdp-custom .rdp-months,
        .rdp-custom .rdp-month,
        .rdp-custom .rdp-month_grid {
          width: 100%;
          max-width: 100%;
        }

        .rdp-custom .rdp-month_grid {
          table-layout: fixed;
        }

        .rdp-custom .rdp-weekday,
        .rdp-custom .rdp-day {
          width: calc(100% / 7);
        }

        .rdp-custom .rdp-day {
          text-align: center;
        }

        .rdp-custom .rdp-day_button {
          width: 42px;
          height: 42px;
          margin: 0 auto;
          border-radius: 9999px !important;
        }

        .rdp-custom .rdp-caption_label,
        .rdp-custom .rdp-month_caption {
          color: hsl(var(--foreground));
          font-weight: 600;
        }

        .rdp-custom .rdp-button_previous,
        .rdp-custom .rdp-button_next {
          color: hsl(var(--primary));
        }

        .rdp-custom .rdp-button_previous[disabled],
        .rdp-custom .rdp-button_previous[aria-disabled="true"] {
          opacity: 0.35;
          pointer-events: none;
          cursor: not-allowed;
        }

        .rdp-custom .rdp-selected,
        .rdp-custom .rdp-day_selected {
          background: transparent !important;
        }

        .rdp-custom .rdp-selected .rdp-day_button,
        .rdp-custom .rdp-day_selected .rdp-day_button,
        .rdp-custom [data-selected="true"] .rdp-day_button,
        .rdp-custom .rdp-selected .rdp-day_button[aria-selected="true"] {
          background-color: hsl(var(--primary)) !important;
          color: white !important;
          font-weight: 700;
          border-radius: 9999px !important;
          width: 42px !important;
          height: 42px !important;
        }

        .rdp-custom .rdp-disabled,
        .rdp-custom .rdp-day-disabled,
        .rdp-custom .rdp-disabled .rdp-day_button,
        .rdp-custom .rdp-day-disabled .rdp-day_button {
          color: hsl(var(--muted-foreground)) !important;
          opacity: 0.35 !important;
          cursor: not-allowed !important;
          text-decoration: line-through;
          pointer-events: none !important;
        }

        .rdp-custom .rdp-disabled .rdp-day_button:hover,
        .rdp-custom .rdp-day-disabled .rdp-day_button:hover {
          background: transparent !important;
        }
      `}</style>
    </motion.div>
  );
}
