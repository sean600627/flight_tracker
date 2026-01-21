import { NextResponse } from 'next/server';

const API_KEY = '73c7ee3a7653928086515528aa1f0e99';
const BASE_URL = 'http://api.aviationstack.com/v1/flights';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('query');

    if (!query) {
        return NextResponse.json([]);
    }

    try {
        // Aviation Stack filters by flight_iata (e.g. AA123)
        const response = await fetch(`${BASE_URL}?access_key=${API_KEY}&flight_iata=${query}`);

        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }

        const data = await response.json();
        return NextResponse.json(data.data || []);

    } catch (error) {
        console.error('Error fetching flights:', error);
        return NextResponse.json({ error: 'Failed to fetch flight data' }, { status: 500 });
    }
}
