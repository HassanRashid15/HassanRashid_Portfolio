import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { Calendar, Clock, User, Mail, MessageSquare, Trash2, RefreshCw, AlertCircle } from 'lucide-react';
import BookingManager from '../utils/bookingManager';

interface Booking {
  id: string;
  dateTime: Date;
  name: string;
  email: string;
  message: string;
  bookedAt: Date;
}

export function BookingAdmin() {
  const [bookings, setBookings] = useState<Booking[]>([]);

  const loadBookings = () => {
    const allBookings = BookingManager.getBookings();
    setBookings(allBookings);
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleClearAll = () => {
    if (confirm('Are you sure you want to clear all bookings? This cannot be undone.')) {
      BookingManager.clearAllBookings();
      loadBookings();
    }
  };

  const getTodayCount = () => {
    return BookingManager.getTodayBookings().length;
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <Calendar className="w-8 h-8 text-primary" />
            Booking Management
          </h1>
          <div className="flex gap-3">
            <button
              onClick={handleClearAll}
              className="flex items-center gap-2 px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Clear All
            </button>
            <button
              onClick={loadBookings}
              className="flex items-center gap-2 px-4 py-2 bg-primary/20 text-primary rounded-lg hover:bg-primary/30 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
            <div className="text-gray-400 text-sm mb-1">Total Bookings</div>
            <div className="text-2xl font-bold">{bookings.length}</div>
          </div>
          <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
            <div className="text-gray-400 text-sm mb-1">Today's Bookings</div>
            <div className="text-2xl font-bold text-blue-400">{getTodayCount()}</div>
          </div>
          <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
            <div className="text-gray-400 text-sm mb-1">Available Slots</div>
            <div className="text-2xl font-bold text-green-400">
              {BookingManager.getAvailableSlots(new Date()).length}
            </div>
          </div>
        </div>

        {/* Bookings List */}
        <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-4">All Bookings</h2>
            
            {bookings.length === 0 ? (
              <div className="text-center py-12">
                <AlertCircle className="w-12 h-12 text-gray-500 mx-auto mb-4" />
                <p className="text-gray-400">No bookings found</p>
                <p className="text-gray-500 text-sm mt-2">Bookings are stored in your browser's local storage</p>
              </div>
            ) : (
              <div className="space-y-4">
                {bookings
                  .sort((a, b) => b.dateTime.getTime() - a.dateTime.getTime())
                  .map((booking) => (
                    <div
                      key={booking.id}
                      className="bg-gray-700/50 rounded-lg p-4 border border-gray-600"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-300 border-green-500/50">
                              BOOKED
                            </span>
                            <div className="flex items-center gap-2 text-gray-300">
                              <Calendar className="w-4 h-4" />
                              <span>{format(booking.dateTime, "EEEE, MMMM d, yyyy")}</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-300">
                              <Clock className="w-4 h-4" />
                              <span>{format(booking.dateTime, "h:mm a")}</span>
                            </div>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-gray-300">
                              <User className="w-4 h-4" />
                              <span>{booking.name}</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-300">
                              <Mail className="w-4 h-4" />
                              <span>{booking.email}</span>
                            </div>
                            <div className="flex items-start gap-2 text-gray-300">
                              <MessageSquare className="w-4 h-4 mt-1" />
                              <span className="text-sm">{booking.message}</span>
                            </div>
                            <div className="text-xs text-gray-500">
                              Booked on: {format(booking.bookedAt, "MMM d, yyyy 'at' h:mm a")}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-8 bg-gray-800 rounded-xl border border-gray-700 p-6">
          <h3 className="text-lg font-semibold mb-3">Simple Frontend Booking System</h3>
          <div className="space-y-2 text-gray-300">
            <p>• Bookings are stored in browser localStorage only</p>
            <p>• Each booking reserves a 60-minute time slot</p>
            <p>• No backend or database required</p>
            <p>• Data persists across browser sessions</p>
            <p>• Clear all bookings to reset the system</p>
          </div>
        </div>
      </div>
    </div>
  );
}
