'use client';

import { useParams } from 'next/navigation';
import PostPage from '@/components/pages/PostPage';

export default function Post() {
  const params = useParams();
  const slug = params.slug as string;

  // In a real application, you would fetch the post data based on the slug
  // For now, we'll pass the slug to the PostPage component
  
  return <PostPage />;
}
