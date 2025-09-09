'use client';

import { useParams } from 'next/navigation';
import ForgotPasswordPage from '@/components/pages/ForgotPasswordPage';

export default function ResetPassword() {
  const params = useParams();
  const token = params.token as string;

  return <ForgotPasswordPage resetToken={token} />;
}
