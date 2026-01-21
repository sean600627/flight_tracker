'use client';

import { useState } from 'react';
import { FlightData } from '@/lib/types';
import SearchInput from '@/components/SearchInput';
import FlightCard from '@/components/FlightCard';

export default function Home() {
  const [flights, setFlights] = useState<FlightData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (query: string) => {
    if (!query.trim()) {
      setFlights([]);
      setHasSearched(false);
      return;
    }

    setIsLoading(true);
    setHasSearched(true);

    try {
      const res = await fetch(`/api/flights?query=${encodeURIComponent(query)}`);
      const data = await res.json();
      setFlights(data);
    } catch (error) {
      console.error('Failed to fetch flights:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen p-8 md:p-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-500/20 rounded-full blur-[100px] -z-10"></div>

      <div className="max-w-4xl mx-auto flex flex-col items-center space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 pb-2">
            Flight Tracker.
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto">
            Track flights in real-time with our premium flight status tracker.
            Enter your flight number below to get started.
          </p>
        </div>

        <div className="w-full">
          <SearchInput onSearch={handleSearch} isLoading={isLoading} />
        </div>

        <div className="w-full space-y-6">
          {flights.map((flight, index) => (
            // Use index as fallback key if flight_date + number not unique enough, or some unique combo
            <div key={`${flight.flight.iata}-${flight.flight_date}-${index}`} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <FlightCard flight={flight} />
            </div>
          ))}

          {hasSearched && flights.length === 0 && !isLoading && (
            <div className="text-center text-slate-500 animate-in fade-in zoom-in duration-300">
              <p>No flights found matching your search. Try "AA100" or similar.</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
