'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowLeft, 
  CheckCircle, 
  Loader2, 
  Shield,
  AlertCircle,
  Clock
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

// TypeScript interfaces
interface EmailFormData {
  email: string;
}

interface PasswordResetData {
  password: string;
  confirmPassword: string;
  token?: string;
}

interface FormErrors {
  email?: string;
  password?: string;
  confirmPassword?: string;
  general?: string;
}

interface PasswordStrength {
  score: number;
  feedback: string[];
  isValid: boolean;
}

interface ForgotPasswordPageProps {
  onSendResetEmail?: (email: string) => Promise<void>;
  onResetPassword?: (data: PasswordResetData) => Promise<void>;
  resetToken?: string;
}

type Step = 'email' | 'confirmation' | 'reset' | 'success';

const ForgotPasswordPage: React.FC<ForgotPasswordPageProps> = ({
  onSendResetEmail,
  onResetPassword,
  resetToken
}) => {
  const [currentStep, setCurrentStep] = useState<Step>('email');
  const [emailData, setEmailData] = useState<EmailFormData>({ email: '' });
  const [passwordData, setPasswordData] = useState<PasswordResetData>({
    password: '',
    confirmPassword: '',
    token: resetToken
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);

  // Initialize step based on token presence
  useEffect(() => {
    if (resetToken) {
      setCurrentStep('reset');
      setPasswordData(prev => ({ ...prev, token: resetToken }));
    }
  }, [resetToken]);

  // Resend timer countdown
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [resendTimer]);

  // Password strength validation
  const validatePasswordStrength = (password: string): PasswordStrength => {
    const feedback: string[] = [];
    let score = 0;

    if (password.length >= 8) score += 1;
    else feedback.push('At least 8 characters');

    if (/[a-z]/.test(password)) score += 1;
    else feedback.push('One lowercase letter');

    if (/[A-Z]/.test(password)) score += 1;
    else feedback.push('One uppercase letter');

    if (/\d/.test(password)) score += 1;
    else feedback.push('One number');

    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) score += 1;
    else feedback.push('One special character');

    return {
      score,
      feedback,
      isValid: score >= 4
    };
  };

  // Email validation
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Form validation for email step
  const validateEmailForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!emailData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!validateEmail(emailData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Form validation for password reset step
  const validatePasswordForm = (): boolean => {
    const newErrors: FormErrors = {};
    const passwordStrength = validatePasswordStrength(passwordData.password);

    if (!passwordData.password) {
      newErrors.password = 'New password is required';
    } else if (!passwordStrength.isValid) {
      newErrors.password = 'Password does not meet security requirements';
    }

    if (!passwordData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (passwordData.password !== passwordData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle email form submission
  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateEmailForm()) return;

    setIsSubmitting(true);
    setErrors({});

    try {
      if (onSendResetEmail) {
        await onSendResetEmail(emailData.email);
      } else {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
      }
      
      setCurrentStep('confirmation');
      setResendTimer(60); // 60 second cooldown
    } catch (error) {
      setErrors({
        general: 'Failed to send reset email. Please try again.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle password reset submission
  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validatePasswordForm()) return;

    setIsSubmitting(true);
    setErrors({});

    try {
      if (onResetPassword) {
        await onResetPassword(passwordData);
      } else {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
      }
      
      setCurrentStep('success');
    } catch (error) {
      setErrors({
        general: 'Failed to reset password. Please try again or request a new reset link.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle resend email
  const handleResendEmail = async () => {
    if (resendTimer > 0) return;

    setIsSubmitting(true);
    try {
      if (onSendResetEmail) {
        await onSendResetEmail(emailData.email);
      } else {
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
      setResendTimer(60);
    } catch (error) {
      setErrors({
        general: 'Failed to resend email. Please try again.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle input changes
  const handleEmailChange = (value: string) => {
    setEmailData({ email: value });
    if (errors.email) {
      setErrors(prev => ({ ...prev, email: undefined }));
    }
  };

  const handlePasswordChange = (field: 'password' | 'confirmPassword', value: string) => {
    setPasswordData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  // Get password strength indicator
  const getPasswordStrengthColor = (score: number): string => {
    if (score <= 1) return 'bg-red-500';
    if (score <= 2) return 'bg-orange-500';
    if (score <= 3) return 'bg-yellow-500';
    if (score <= 4) return 'bg-green-400';
    return 'bg-green-500';
  };

  const getPasswordStrengthText = (score: number): string => {
    if (score <= 1) return 'Very Weak';
    if (score <= 2) return 'Weak';
    if (score <= 3) return 'Fair';
    if (score <= 4) return 'Good';
    return 'Strong';
  };

  const passwordStrength = validatePasswordStrength(passwordData.password);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        {/* Logo/Branding */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-block">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">BlogSystem</h1>
            <p className="text-sm text-gray-600">
              {currentStep === 'email' && 'Reset your password'}
              {currentStep === 'confirmation' && 'Check your email'}
              {currentStep === 'reset' && 'Create new password'}
              {currentStep === 'success' && 'Password updated'}
            </p>
          </Link>
        </div>

        {/* Progress Indicator */}
        <div className="mb-6">
          <div className="flex items-center justify-center space-x-2">
            {['email', 'confirmation', 'reset', 'success'].map((step, index) => (
              <div key={step} className="flex items-center">
                <div
                  className={`
                    w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium
                    ${['email', 'confirmation', 'reset', 'success'].indexOf(currentStep) >= index
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-500'
                    }
                  `}
                >
                  {index + 1}
                </div>
                {index < 3 && (
                  <div
                    className={`
                      w-8 h-0.5 mx-1
                      ${['email', 'confirmation', 'reset', 'success'].indexOf(currentStep) > index
                        ? 'bg-blue-600'
                        : 'bg-gray-200'
                      }
                    `}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-white border border-gray-200 rounded-sm shadow-sm p-8">
          {/* Back to Login Link */}
          <div className="mb-6">
            <Link
              href="/login"
              className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              Back to Sign In
            </Link>
          </div>

          {/* General Error Message */}
          {errors.general && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-sm flex items-start">
              <AlertCircle className="w-4 h-4 text-red-600 mt-0.5 mr-2 flex-shrink-0" />
              <p className="text-sm text-red-600">{errors.general}</p>
            </div>
          )}

          {/* Step 1: Email Request */}
          {currentStep === 'email' && (
            <div>
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Reset Password</h2>
                <p className="text-sm text-gray-600">
                  Enter your email address and we'll send you a link to reset your password.
                </p>
              </div>

              <form onSubmit={handleEmailSubmit} className="space-y-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="h-4 w-4 text-gray-400" />
                    </div>
                    <input
                      id="email"
                      type="email"
                      value={emailData.email}
                      onChange={(e) => handleEmailChange(e.target.value)}
                      className={`
                        w-full pl-10 pr-3 py-2 border rounded-sm text-sm
                        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                        ${errors.email ? 'border-red-300 bg-red-50' : 'border-gray-300'}
                      `}
                      placeholder="Enter your email address"
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      autoFocus
                    />
                  </div>
                  {errors.email && (
                    <p id="email-error" className="mt-1 text-xs text-red-600">
                      {errors.email}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-sm transition-colors"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Sending Reset Link...
                    </>
                  ) : (
                    'Send Reset Link'
                  )}
                </Button>
              </form>
            </div>
          )}

          {/* Step 2: Email Sent Confirmation */}
          {currentStep === 'confirmation' && (
            <div className="text-center">
              <div className="mb-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-green-600" />
                </div>
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Check Your Email</h2>
                <p className="text-sm text-gray-600 mb-4">
                  We've sent a password reset link to:
                </p>
                <p className="text-sm font-medium text-gray-900 mb-4">
                  {emailData.email}
                </p>
                <p className="text-xs text-gray-500">
                  The link will expire in 15 minutes for security reasons.
                </p>
              </div>

              <div className="space-y-3">
                <Button
                  onClick={handleResendEmail}
                  variant="outline"
                  size="lg"
                  disabled={resendTimer > 0 || isSubmitting}
                  className="w-full"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Resending...
                    </>
                  ) : resendTimer > 0 ? (
                    <>
                      <Clock className="w-4 h-4 mr-2" />
                      Resend in {resendTimer}s
                    </>
                  ) : (
                    'Resend Email'
                  )}
                </Button>

                <div className="text-xs text-gray-500">
                  <p>Didn't receive the email? Check your spam folder or</p>
                  <Link href="/contact" className="text-blue-600 hover:text-blue-700">
                    contact support
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Password Reset */}
          {currentStep === 'reset' && (
            <div>
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Create New Password</h2>
                <p className="text-sm text-gray-600">
                  Choose a strong password to secure your account.
                </p>
              </div>

              <form onSubmit={handlePasswordSubmit} className="space-y-4">
                {/* New Password Field */}
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                    New Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-4 w-4 text-gray-400" />
                    </div>
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      value={passwordData.password}
                      onChange={(e) => handlePasswordChange('password', e.target.value)}
                      className={`
                        w-full pl-10 pr-10 py-2 border rounded-sm text-sm
                        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                        ${errors.password ? 'border-red-300 bg-red-50' : 'border-gray-300'}
                      `}
                      placeholder="Enter new password"
                      aria-describedby={errors.password ? 'password-error' : 'password-help'}
                      autoFocus
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4 text-gray-400 hover:text-gray-600" />
                      ) : (
                        <Eye className="h-4 w-4 text-gray-400 hover:text-gray-600" />
                      )}
                    </button>
                  </div>

                  {/* Password Strength Indicator */}
                  {passwordData.password && (
                    <div className="mt-2">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-gray-600">Password strength:</span>
                        <span className={`text-xs font-medium ${
                          passwordStrength.score <= 2 ? 'text-red-600' :
                          passwordStrength.score <= 3 ? 'text-yellow-600' : 'text-green-600'
                        }`}>
                          {getPasswordStrengthText(passwordStrength.score)}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-1.5">
                        <div
                          className={`h-1.5 rounded-full transition-all duration-300 ${getPasswordStrengthColor(passwordStrength.score)}`}
                          style={{ width: `${(passwordStrength.score / 5) * 100}%` }}
                        />
                      </div>
                      {passwordStrength.feedback.length > 0 && (
                        <div className="mt-1">
                          <p className="text-xs text-gray-600 mb-1">Requirements:</p>
                          <ul className="text-xs text-gray-500 space-y-0.5">
                            {passwordStrength.feedback.map((item, index) => (
                              <li key={index} className="flex items-center">
                                <div className="w-1 h-1 bg-gray-400 rounded-full mr-2" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}

                  {errors.password && (
                    <p id="password-error" className="mt-1 text-xs text-red-600">
                      {errors.password}
                    </p>
                  )}
                </div>

                {/* Confirm Password Field */}
                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
                    Confirm New Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-4 w-4 text-gray-400" />
                    </div>
                    <input
                      id="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={passwordData.confirmPassword}
                      onChange={(e) => handlePasswordChange('confirmPassword', e.target.value)}
                      className={`
                        w-full pl-10 pr-10 py-2 border rounded-sm text-sm
                        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                        ${errors.confirmPassword ? 'border-red-300 bg-red-50' : 'border-gray-300'}
                      `}
                      placeholder="Confirm new password"
                      aria-describedby={errors.confirmPassword ? 'confirm-password-error' : undefined}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center"
                      aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-4 w-4 text-gray-400 hover:text-gray-600" />
                      ) : (
                        <Eye className="h-4 w-4 text-gray-400 hover:text-gray-600" />
                      )}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <p id="confirm-password-error" className="mt-1 text-xs text-red-600">
                      {errors.confirmPassword}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={isSubmitting || !passwordStrength.isValid}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-sm transition-colors"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Updating Password...
                    </>
                  ) : (
                    'Update Password'
                  )}
                </Button>
              </form>
            </div>
          )}

          {/* Step 4: Success Confirmation */}
          {currentStep === 'success' && (
            <div className="text-center">
              <div className="mb-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Password Updated!</h2>
                <p className="text-sm text-gray-600 mb-6">
                  Your password has been successfully updated. You can now sign in with your new password.
                </p>
              </div>

              <div className="space-y-3">
                <Link href="/login">
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-sm transition-colors"
                  >
                    Sign In Now
                  </Button>
                </Link>

                <div className="flex items-center justify-center text-xs text-gray-500">
                  <Shield className="w-3 h-3 mr-1" />
                  Your account is now secure with the new password
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Additional Links */}
        <div className="mt-6 text-center">
          <div className="flex items-center justify-center space-x-4 text-xs text-gray-500">
            <Link href="/privacy" className="hover:text-gray-700 transition-colors">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link href="/terms" className="hover:text-gray-700 transition-colors">
              Terms of Service
            </Link>
            <span>•</span>
            <Link href="/contact" className="hover:text-gray-700 transition-colors">
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
