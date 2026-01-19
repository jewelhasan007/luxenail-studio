
import React, { useState } from 'react';
import { SERVICES } from '../constants';
import { Calendar as CalendarIcon, Clock, CheckCircle, ChevronRight, ChevronLeft } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const TIME_SLOTS = [
  '09:00 AM', '10:30 AM', '12:00 PM', '02:00 PM', '03:30 PM', '05:00 PM'
];

const BookingSystem: React.FC = () => {
  const { user, setAppointments, setAuthModalOpen } = useAppContext();
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState(SERVICES[0]);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [isBooked, setIsBooked] = useState(false);

  const handleBooking = () => {
    if (!user) {
        setAuthModalOpen(true);
        return;
    }
    
    const newAppointment = {
      id: Math.random().toString(36).substr(2, 9),
      userId: user.id,
      userName: user.name,
      service: selectedService.name,
      date: selectedDate,
      time: selectedTime,
      status: 'confirmed' as const
    };
    
    setAppointments(prev => [...prev, newAppointment]);
    setIsBooked(true);
  };

  if (isBooked) {
    return (
      <div className="max-w-xl mx-auto py-20 px-4 text-center">
        <div className="bg-rose-50 rounded-3xl p-10 shadow-lg border border-rose-100">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={48} />
          </div>
          <h2 className="text-3xl font-serif text-gray-900 mb-4">Booking Confirmed!</h2>
          <p className="text-gray-600 mb-8">
            Thank you, {user?.name}. Your appointment for <strong>{selectedService.name}</strong> on <strong>{selectedDate}</strong> at <strong>{selectedTime}</strong> has been successfully scheduled.
          </p>
          <div className="flex flex-col gap-3">
            <button 
              onClick={() => setIsBooked(false)}
              className="text-rose-600 font-medium hover:underline"
            >
              Book another appointment
            </button>
            <a href="#/profile" className="bg-rose-600 text-white px-8 py-3 rounded-full hover:bg-rose-700 transition-all inline-block mt-4">
              View My Appointments
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-4xl font-serif text-gray-900">Book Appointment</h2>
        <div className="flex gap-2">
            {[1, 2, 3].map(i => (
                <div key={i} className={`h-2 w-8 rounded-full ${step >= i ? 'bg-rose-600' : 'bg-rose-100'}`} />
            ))}
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-rose-50">
        <div className="grid md:grid-cols-12">
          {/* Sidebar Info */}
          <div className="md:col-span-4 bg-rose-50 p-8 border-r border-rose-100">
            <h3 className="text-xl font-serif mb-6 text-rose-900">Selection Summary</h3>
            <div className="space-y-6">
              <div className="flex flex-col">
                <span className="text-xs uppercase tracking-widest text-rose-400 font-bold mb-1">Service</span>
                <span className="font-medium text-gray-800">{selectedService.name}</span>
                <span className="text-sm text-gray-500">{selectedService.duration} • ${selectedService.price}</span>
              </div>
              {selectedDate && (
                <div className="flex flex-col">
                  <span className="text-xs uppercase tracking-widest text-rose-400 font-bold mb-1">Date</span>
                  <span className="font-medium text-gray-800">{selectedDate}</span>
                </div>
              )}
              {selectedTime && (
                <div className="flex flex-col">
                  <span className="text-xs uppercase tracking-widest text-rose-400 font-bold mb-1">Time</span>
                  <span className="font-medium text-gray-800">{selectedTime}</span>
                </div>
              )}
            </div>
          </div>

          {/* Booking Steps */}
          <div className="md:col-span-8 p-8">
            {step === 1 && (
              <div className="animate-in fade-in slide-in-from-right duration-500">
                <h4 className="text-lg font-medium mb-6 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-rose-600 text-white flex items-center justify-center text-sm">1</span>
                  Select a Service
                </h4>
                <div className="space-y-4">
                  {SERVICES.map((service) => (
                    <div
                      key={service.id}
                      onClick={() => setSelectedService(service)}
                      className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex justify-between items-center ${
                        selectedService.id === service.id 
                          ? 'border-rose-600 bg-rose-50 shadow-sm' 
                          : 'border-rose-100 hover:border-rose-300'
                      }`}
                    >
                      <div>
                        <p className="font-bold text-gray-900">{service.name}</p>
                        <p className="text-sm text-gray-500">{service.duration}</p>
                      </div>
                      <p className="font-serif text-rose-600 text-lg">${service.price}</p>
                    </div>
                  ))}
                </div>
                <button 
                  onClick={() => setStep(2)}
                  className="w-full mt-8 bg-rose-600 text-white py-4 rounded-xl font-medium hover:bg-rose-700 transition-all flex items-center justify-center gap-2"
                >
                  Next Step <ChevronRight size={18} />
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="animate-in fade-in slide-in-from-right duration-500">
                <h4 className="text-lg font-medium mb-6 flex items-center gap-2">
                   <button onClick={() => setStep(1)} className="p-1 hover:bg-rose-100 rounded-full text-rose-600">
                        <ChevronLeft size={20} />
                   </button>
                  <span className="w-8 h-8 rounded-full bg-rose-600 text-white flex items-center justify-center text-sm">2</span>
                  Choose Date & Time
                </h4>
                
                <div className="mb-6">
                  <p className="text-sm font-medium text-gray-600 mb-3">Available Dates</p>
                  <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
                    {['Nov 20, 2023', 'Nov 21, 2023', 'Nov 22, 2023', 'Nov 23, 2023', 'Nov 24, 2023'].map(date => (
                      <button
                        key={date}
                        onClick={() => setSelectedDate(date)}
                        className={`px-4 py-3 rounded-xl border-2 shrink-0 transition-all ${
                          selectedDate === date 
                            ? 'border-rose-600 bg-rose-600 text-white' 
                            : 'border-rose-100 text-gray-600 hover:border-rose-300'
                        }`}
                      >
                        <span className="block text-[10px] uppercase font-bold opacity-80">{date.split(',')[0]}</span>
                        <span className="block font-bold">{date.split(' ')[1].replace(',', '')}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-8">
                  <p className="text-sm font-medium text-gray-600 mb-3">Available Slots</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {TIME_SLOTS.map(time => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`py-3 rounded-xl border-2 transition-all flex items-center justify-center gap-2 ${
                          selectedTime === time 
                            ? 'border-rose-600 bg-rose-600 text-white' 
                            : 'border-rose-100 text-gray-600 hover:border-rose-300'
                        }`}
                      >
                        <Clock size={16} />
                        {time}
                      </button>
                    ))}
                  </div>
                </div>

                <button 
                  disabled={!selectedDate || !selectedTime}
                  onClick={() => setStep(3)}
                  className="w-full bg-rose-600 text-white py-4 rounded-xl font-medium hover:bg-rose-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Final Review <ChevronRight size={18} />
                </button>
              </div>
            )}

            {step === 3 && (
               <div className="animate-in fade-in slide-in-from-right duration-500">
                <h4 className="text-lg font-medium mb-6 flex items-center gap-2">
                   <button onClick={() => setStep(2)} className="p-1 hover:bg-rose-100 rounded-full text-rose-600">
                        <ChevronLeft size={20} />
                   </button>
                  <span className="w-8 h-8 rounded-full bg-rose-600 text-white flex items-center justify-center text-sm">3</span>
                  Confirm Appointment
                </h4>

                <div className="bg-rose-50/50 rounded-2xl p-6 border border-rose-100 mb-8 space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-rose-100/50">
                    <span className="text-gray-500">Service</span>
                    <span className="font-bold text-gray-800">{selectedService.name}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-rose-100/50">
                    <span className="text-gray-500">Appointment Time</span>
                    <span className="font-bold text-gray-800">{selectedDate} at {selectedTime}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-rose-100/50">
                    <span className="text-gray-500">Studio Location</span>
                    <span className="font-bold text-gray-800">123 Luxury Ave, Milan</span>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-gray-900 font-serif text-xl">Total</span>
                    <span className="font-serif text-2xl text-rose-600">${selectedService.price}</span>
                  </div>
                </div>

                <p className="text-xs text-gray-500 mb-6 italic">
                  * A confirmation email will be sent upon booking. You can cancel or reschedule up to 24 hours before your appointment.
                </p>

                <button 
                  onClick={handleBooking}
                  className="w-full bg-rose-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-rose-700 transition-all shadow-lg hover:shadow-rose-200"
                >
                  Book Appointment Now
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingSystem;
