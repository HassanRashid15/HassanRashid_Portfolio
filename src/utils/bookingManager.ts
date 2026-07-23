import { format, addMinutes, isAfter, isBefore, startOfDay, endOfDay } from 'date-fns';

interface BookedSlot {
  id: string;
  dateTime: Date;
  name: string;
  email: string;
  message: string;
  bookedAt: Date;
}

class BookingManager {
  private static readonly STORAGE_KEY = 'portfolio_bookings';
  private static readonly SLOT_DURATION_MINUTES = 60;

  // Get all bookings from localStorage (simple frontend only)
  static getBookings(): BookedSlot[] {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (!stored) return [];
      
      const bookings = JSON.parse(stored) as Array<{
        id: string;
        dateTime: string;
        name: string;
        email: string;
        message: string;
        bookedAt: string;
      }>;
      return bookings.map((booking) => ({
        ...booking,
        dateTime: new Date(booking.dateTime),
        bookedAt: new Date(booking.bookedAt)
      }));
    } catch (error) {
      return [];
    }
  }

  // Save bookings to localStorage
  private static saveBookings(bookings: BookedSlot[]): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(bookings));
    } catch (error) {
      console.error('Error saving bookings:', error);
    }
  }

  // Check if a slot is available (simple check)
  static isSlotAvailable(dateTime: Date): boolean {
    const bookings = this.getBookings();
    const slotStart = dateTime;
    const slotEnd = addMinutes(slotStart, this.SLOT_DURATION_MINUTES);

    // Check if slot conflicts with any existing booking
    return !bookings.some(booking => {
      const bookingStart = booking.dateTime;
      const bookingEnd = addMinutes(bookingStart, this.SLOT_DURATION_MINUTES);

      return (
        (isAfter(slotStart, bookingStart) && isBefore(slotStart, bookingEnd)) ||
        (isAfter(slotEnd, bookingStart) && isBefore(slotEnd, bookingEnd))
      );
    });
  }

  // Book a slot (simple frontend only)
  static bookSlot(dateTime: Date, name: string, email: string, message: string): BookedSlot | null {
    if (!this.isSlotAvailable(dateTime)) {
      return null; // Slot not available
    }

    const booking: BookedSlot = {
      id: Date.now().toString(),
      dateTime,
      name,
      email,
      message,
      bookedAt: new Date()
    };

    const bookings = this.getBookings();
    bookings.push(booking);
    this.saveBookings(bookings);

    return booking;
  }

  // Get available time slots for a specific date
  static getAvailableSlots(date: Date): Date[] {
    const availableSlots: Date[] = [];
    const startHour = 9; // 9 AM
    const endHour = 17; // 5 PM
    
    // Generate all possible slots
    for (let hour = startHour; hour < endHour; hour++) {
      for (let minutes = 0; minutes < 60; minutes += 30) { // Every 30 minutes
        const slotTime = new Date(date);
        slotTime.setHours(hour, minutes, 0, 0);
        
        // Only show future slots
        if (isAfter(slotTime, new Date()) && this.isSlotAvailable(slotTime)) {
          availableSlots.push(new Date(slotTime));
        }
      }
    }
    
    return availableSlots;
  }

  // Clear all bookings (for testing/reset)
  static clearAllBookings(): void {
    localStorage.removeItem(this.STORAGE_KEY);
  }

  // Get today's bookings only
  static getTodayBookings(): BookedSlot[] {
    const today = startOfDay(new Date());
    const tomorrow = addMinutes(today, 24 * 60);
    
    return this.getBookings().filter(booking => 
      isAfter(booking.dateTime, today) && isBefore(booking.dateTime, tomorrow)
    );
  }
}

export default BookingManager;
