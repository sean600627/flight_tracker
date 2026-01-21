import { FlightData } from '@/lib/types';

interface FlightCardProps {
    flight: FlightData;
}

export default function FlightCard({ flight }: FlightCardProps) {
    const getStatusColor = (status: string) => {
        const s = status.toLowerCase();
        if (s === 'active' || s === 'landed') return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
        if (s === 'scheduled') return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
        if (s === 'delayed') return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
        if (s === 'cancelled' || s === 'incident' || s === 'diverted') return 'text-rose-400 bg-rose-400/10 border-rose-400/20';
        return 'text-slate-400 bg-slate-400/10 border-slate-400/20';
    };

    const formatTime = (isoString: string) => {
        if (!isoString) return '--:--';
        return new Date(isoString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    // Calculate duration if valid times exist (naive approximation)
    const getDuration = () => {
        if (!flight.departure.scheduled || !flight.arrival.scheduled) return '--';
        const start = new Date(flight.departure.scheduled).getTime();
        const end = new Date(flight.arrival.scheduled).getTime();
        const diff = end - start;
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        return `${hours}h ${minutes}m`;
    };

    const generateGoogleCalendarUrl = () => {
        if (!flight.departure.scheduled || !flight.arrival.scheduled) return undefined;

        const formatDate = (dateString: string) => {
            return new Date(dateString).toISOString().replace(/-|:|\.\d\d\d/g, "");
        };

        const start = formatDate(flight.departure.scheduled);
        const end = formatDate(flight.arrival.scheduled);
        const title = `Flight ${flight.airline.name} ${flight.flight.iata}`;
        const details = `Flight from ${flight.departure.airport} (${flight.departure.iata}) to ${flight.arrival.airport} (${flight.arrival.iata}).\nStatus: ${flight.flight_status}\nTerminal: ${flight.departure.terminal || 'N/A'}\nGate: ${flight.departure.gate || 'N/A'}`;
        const location = `${flight.departure.airport}`;

        return `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${start}/${end}&details=${encodeURIComponent(details)}&location=${encodeURIComponent(location)}`;
    };

    const calendarUrl = generateGoogleCalendarUrl();
    const Wrapper = calendarUrl ? 'a' : 'div';
    const wrapperProps = calendarUrl ? {
        href: calendarUrl,
        target: "_blank",
        rel: "noopener noreferrer",
        className: "block w-full max-w-2xl mx-auto cursor-pointer"
    } : {
        className: "block w-full max-w-2xl mx-auto"
    };

    return (
        <Wrapper {...wrapperProps}>
            <div className="glass rounded-2xl p-6 w-full transition-all duration-300 hover:scale-[1.01] hover:shadow-lg hover:shadow-blue-500/10">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
                            {flight.airline.name}
                        </h3>
                        <p className="text-slate-400 font-mono text-sm tracking-widest">{flight.flight.iata}</p>
                    </div>
                    <div className={`px-4 py-1.5 rounded-full text-sm font-semibold border backdrop-blur-sm capitalize ${getStatusColor(flight.flight_status)}`}>
                        {flight.flight_status}
                    </div>
                </div>

                <div className="flex justify-between items-center relative">
                    {/* Origin */}
                    <div className="text-left w-1/3">
                        <div className="text-4xl font-bold text-white mb-1">{flight.departure.iata}</div>
                        <div className="text-slate-400 text-sm truncate">{flight.departure.airport}</div>
                        <div className="text-white font-mono mt-2">
                            {formatTime(flight.departure.scheduled)}
                        </div>
                        <div className="text-slate-500 text-xs mt-1">{flight.departure.timezone}</div>
                    </div>

                    {/* Flight Path Visual */}
                    <div className="flex-1 flex flex-col items-center justify-center px-4">
                        <div className="w-full h-px bg-slate-700 relative">
                            <div className="absolute top-1/2 left-0 w-2 h-2 rounded-full bg-blue-500 transform -translate-y-1/2"></div>
                            <div className="absolute top-1/2 right-0 w-2 h-2 rounded-full bg-blue-500 transform -translate-y-1/2"></div>
                            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#0f172a] p-2">
                                <svg className="w-6 h-6 text-blue-400 transform rotate-90" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
                                </svg>
                            </div>
                        </div>
                        <div className="text-slate-500 text-xs mt-3 text-center">{getDuration()}</div>
                    </div>

                    {/* Destination */}
                    <div className="text-right w-1/3">
                        <div className="text-4xl font-bold text-white mb-1">{flight.arrival.iata}</div>
                        <div className="text-slate-400 text-sm truncate">{flight.arrival.airport}</div>
                        <div className="text-white font-mono mt-2">
                            {formatTime(flight.arrival.scheduled)}
                        </div>
                        <div className="text-slate-500 text-xs mt-1">{flight.arrival.timezone}</div>
                    </div>
                </div>

                <div className="mt-6 pt-6 border-t border-slate-700/50 flex justify-between text-sm">
                    <div className="flex flex-col">
                        <span className="text-slate-500 uppercase tracking-wider text-xs">Terminal</span>
                        <span className="text-white font-mono text-lg">{flight.departure.terminal || '--'}</span>
                    </div>

                    <div className="flex flex-col text-right">
                        <span className="text-slate-500 uppercase tracking-wider text-xs">Gate</span>
                        <span className="text-white font-mono text-lg">{flight.departure.gate || '--'}</span>
                    </div>
                </div>
            </div>
        </Wrapper>
    );
}
