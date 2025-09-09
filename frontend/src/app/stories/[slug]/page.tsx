'use client';

import { useParams } from 'next/navigation';
import StoryPage from '@/components/pages/StoryPage';

export default function Story() {
  const params = useParams();
  const slug = params.slug as string;

  // In a real application, you would fetch the story data based on the slug
  // For now, we'll pass the slug to the StoryPage component
  
  return <StoryPage />;
}
