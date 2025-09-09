'use client';

import { useParams } from 'next/navigation';
import EventPage from '@/components/pages/EventPage';

export default function Event() {
  const params = useParams();
  const slug = params.slug as string;

  // In a real application, you would fetch the event data based on the slug
  // For now, we'll pass the slug to the EventPage component
  
  return <EventPage />;
}
