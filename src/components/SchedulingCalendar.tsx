import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { DayPicker } from "react-day-picker";
import { format, setHours, setMinutes, startOfDay } from "date-fns";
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

  // Disable past dates and weekends
  const disabledDays = [
    { before: startOfDay(new Date()) },
    { dayOfWeek: [0, 6] } // Disable weekends
  ];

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
          <div className="bg-secondary/20 rounded-xl p-4 border border-primary/20">
            <DayPicker
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              disabled={disabledDays}
              modifiers={{
                selected: selectedDate
              }}
              modifiersStyles={{
                selected: {
                  backgroundColor: 'hsl(var(--primary))',
                  color: 'white',
                  fontWeight: 'bold'
                }
              }}
              className="rdp-custom"
              styles={{
                head_cell: {
                  color: 'hsl(var(--muted-foreground))',
                  fontWeight: '500'
                },
                cell: {
                  color: 'hsl(var(--foreground))'
                },
                nav_button: {
                  color: 'hsl(var(--foreground))'
                },
                caption: {
                  color: 'hsl(var(--foreground))'
                }
              }}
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

      {/* Plain <style> avoids styled-jsx parsing `{...}` in CSS and stale bundle issues */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .rdp-custom {
          --rdp-background-color: transparent;
          --rdp-selected-color: hsl(var(--primary));
          --rdp-accent-color: hsl(var(--primary));
          --rdp-outline: 2px solid hsl(var(--primary));
          --rdp-outline-selected: 2px solid hsl(var(--primary));
        }
        .rdp-custom .rdp-head_cell {
          color: hsl(var(--muted-foreground));
          font-weight: 500;
        }
        .rdp-custom .rdp-cell {
          color: hsl(var(--foreground));
        }
        .rdp-custom .rdp-nav_button {
          color: hsl(var(--foreground));
        }
        .rdp-custom .rdp-caption {
          color: hsl(var(--foreground));
        }
        .rdp-custom .rdp-day_selected {
          background-color: hsl(var(--primary)) !important;
          color: white !important;
          font-weight: bold;
        }
        /* Disabled days must stay visible — default opacity can look invisible on dark bg */
        .rdp-custom .rdp-button[disabled],
        .rdp-custom .rdp-day_disabled,
        .rdp-custom button[disabled]:not(.rdp-day_selected) {
          opacity: 1 !important;
          color: hsl(var(--muted-foreground)) !important;
          background: hsl(var(--secondary) / 0.35) !important;
          cursor: not-allowed !important;
          text-decoration: line-through;
          border-color: transparent !important;
        }
        .rdp-custom .rdp-button[disabled]:hover,
        .rdp-custom button[disabled]:hover {
          background: hsl(var(--secondary) / 0.35) !important;
        }
      `,
        }}
      />
    </motion.div>
  );
}
