import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Lock, Mail, Crown, Shield, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { z } from 'zod';

// Universal access code for all customers (14 characters)
const UNIVERSAL_ACCESS_CODE = "VIPACCESS2025$";

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const signUpSchema = z.object({
  email: z.string().email('Invalid email address'),
  accessCode: z.string().min(14, 'Access code must be 14 characters').max(17, 'Invalid access code'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
  acceptTerms: z.boolean().refine((val) => val === true, {
    message: "You must accept the terms of use",
  }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

const WHATSAPP_SUPPORT = "https://wa.me/14374735348"; // Canadian WhatsApp support

const Auth = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [accessCode, setAccessCode] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [isPasswordReset, setIsPasswordReset] = useState(false);
  const [isRecovery, setIsRecovery] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');

  useEffect(() => {
    // Listen for auth changes first
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'PASSWORD_RECOVERY') {
        // User clicked the email link to reset password
        setIsSignUp(false);
        setIsPasswordReset(false);
        setIsRecovery(true);
        (window as any)._recovery = true; // mark recovery to avoid accidental redirects
      }
      if (session && event === 'SIGNED_IN') {
        // If we're coming from recovery, stay on this page to set new password
        if ((window as any)._recovery) return;
        navigate('/suppliers');
      }
    });

    // Then check existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session && !(window as any)._recovery) {
        navigate('/suppliers');
      }
    });

    // Detect recovery via URL (fallback)
    if (typeof window !== 'undefined' && (window.location.hash.includes('type=recovery') || new URLSearchParams(window.location.search).get('type') === 'recovery')) {
      (window as any)._recovery = true;
      setIsSignUp(false);
      setIsPasswordReset(false);
    }

    return () => subscription.unsubscribe();
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate inputs
    const validation = isSignUp 
      ? signUpSchema.safeParse({ 
          email, 
          password, 
          confirmPassword,
          accessCode: accessCode.toUpperCase().replace(/\s/g, ''),
          acceptTerms 
        })
      : loginSchema.safeParse({ email, password });

    if (!validation.success) {
      toast.error(validation.error.errors[0].message);
      return;
    }

    setLoading(true);

    try {
      if (isSignUp) {
        // Validate universal access code
        const normalizedCode = accessCode.toUpperCase().replace(/\s/g, '');
        if (normalizedCode !== UNIVERSAL_ACCESS_CODE) {
          toast.error('Invalid access code. Use the code from your purchase email.');
          setLoading(false);
          return;
        }

        // Check if email is in authorized buyers (optional, for pack type only)
        const { data: authCheck } = await supabase
          .from('authorized_buyers')
          .select('pack_type, order_id')
          .eq('email', email.toLowerCase().trim())
          .maybeSingle();

        // Default to Starter pack for all new users
        const purchasedPackType = authCheck?.pack_type || 'starter';
        console.log('Found authorized buyer with pack:', purchasedPackType);

        // Get user's IP address
        let userIP = 'unknown';
        try {
          const ipResponse = await fetch('https://api.ipify.org?format=json');
          const ipData = await ipResponse.json();
          userIP = ipData.ip;
          console.log('Registered IP:', userIP);
        } catch (error) {
          console.error('Error fetching IP:', error);
        }

        // Register new user
        const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/`,
          },
        });

        if (signUpError) {
          if (signUpError.message.includes('User already registered')) {
            toast.error('This email is already registered. Please login.');
            setIsSignUp(false);
          } else {
            toast.error(signUpError.message);
          }
          setLoading(false);
          return;
        }

        if (signUpData.user) {
          console.log('User created:', signUpData.user.id);
          
          // Wait for the trigger to create the user_roles entry
          await new Promise(resolve => setTimeout(resolve, 1000));
          
          // Store purchased pack type and registered IP in user_roles
          const { error: roleError } = await supabase
            .from('user_roles')
            .update({ 
              pack_type: purchasedPackType,
              registered_ip: userIP
            })
            .eq('user_id', signUpData.user.id);

          if (roleError) {
            console.error('Error setting pack type:', roleError);
            toast.error('Error configuring access package. Please contact support.');
          } else {
            console.log('Pack type set to', purchasedPackType, 'successfully');
            const packName = purchasedPackType === 'vip-diamond' ? 'VIP Diamond' : 
                           purchasedPackType === 'all-in-one' ? 'All-in-One' : 'Starter';
            toast.success(`${packName} account created successfully! Please login to continue.`);
          }
          
          setIsSignUp(false);
          setPassword('');
          setConfirmPassword('');
          setAccessCode('');
          setAcceptTerms(false);
        }
      } else {
        // Login
        const { data: authData, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) {
          if (error.message.includes('Invalid login credentials')) {
            toast.error('Invalid email or password. Please check your credentials.');
          } else {
            toast.error(error.message);
          }
          return;
        }

        if (authData.user) {
          toast.success('Login successful! Redirecting to VIP area...');
          // Navigation will be handled by useEffect
        }
      }
    } catch (error: any) {
      console.error('Auth error:', error);
      toast.error(error.message || 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleSendResetCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetEmail) {
      toast.error('Please enter your email address');
      return;
    }

    const emailValidation = z.string().email().safeParse(resetEmail);
    if (!emailValidation.success) {
      toast.error('Invalid email address');
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(
        resetEmail.toLowerCase().trim(),
        { redirectTo: `${window.location.origin}/auth` }
      );

      if (error) throw error;

      toast.success('Recovery email sent! Check your inbox.');
    } catch (error: any) {
      console.error('Send reset code error:', error);
      toast.error(error.message || 'Failed to send reset code');
    } finally {
      setLoading(false);
    }
  };

  const handleSendDefaultResetLink = async () => {
    if (!resetEmail) {
      toast.error('Please enter your email address');
      return;
    }

    const emailValidation = z.string().email().safeParse(resetEmail);
    if (!emailValidation.success) {
      toast.error('Invalid email address');
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(
        resetEmail.toLowerCase().trim(),
        { redirectTo: `${window.location.origin}/auth` }
      );

      if (error) throw error;

      toast.success('Recovery email sent! Check your inbox and spam folder.');
    } catch (error: any) {
      console.error('Default reset link error:', error);
      toast.error(error.message || 'Failed to send reset email');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!newPassword || !confirmNewPassword) {
      toast.error('Please fill in both password fields');
      return;
    }

    if (newPassword !== confirmNewPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (newPassword.length < 8) {
      toast.error('Password must be at least 8 characters');
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) throw error;

      toast.success('Password updated successfully. Please log in with your new password.');
      // End recovery session and go back to login
      await supabase.auth.signOut();
      setIsRecovery(false);
      setIsPasswordReset(false);
      setNewPassword('');
      setConfirmNewPassword('');
    } catch (error: any) {
      console.error('Update password error:', error);
      toast.error(error.message || 'Failed to update password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-2 sm:p-4 md:p-6 bg-white">
      {/* Animated Bubble Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${20 + Math.random() * 60}px`,
              height: `${20 + Math.random() * 60}px`,
              background: i % 3 === 0 
                ? 'rgba(220, 38, 38, 0.1)' 
                : i % 3 === 1 
                ? 'rgba(0, 0, 0, 0.05)' 
                : 'rgba(220, 38, 38, 0.05)',
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${10 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>

      <Card className="relative z-10 w-full max-w-md bg-white border-2 border-gray-200 shadow-xl p-4 sm:p-6 md:p-8 mx-2 my-4 sm:my-6">
        {/* Member Header */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="inline-flex items-center justify-center mb-3 sm:mb-4">
            <img 
              src="/lovable-uploads/reseller-club-logo.png" 
              alt="The Reseller Club" 
              className="h-20 sm:h-24 md:h-32 w-auto object-contain"
            />
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            {isPasswordReset ? 'RESET PASSWORD' : isSignUp ? 'CREATE ACCOUNT' : 'VIP ACCESS'}
          </h1>
          <div className="flex items-center justify-center gap-1.5 sm:gap-2 text-gray-600">
            <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-primary" />
            <p className="text-xs sm:text-sm uppercase tracking-wider sm:tracking-widest">
              {isPasswordReset ? 'Reset Your Password' : isSignUp ? 'Premium Member Registration' : 'Premium Member Login'}
            </p>
            <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-primary" />
          </div>
        </div>

        {/* Premium Features Banner */}
        <div className="bg-gradient-to-r from-gray-50 via-gray-100 to-gray-50 border border-gray-200 rounded-lg p-3 sm:p-4 mb-4 sm:mb-6">
          <div className="flex items-center justify-center gap-2 sm:gap-4 text-[10px] sm:text-xs text-gray-600">
            <div className="flex items-center gap-0.5 sm:gap-1">
              <Crown className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-primary" />
              <span className="hidden sm:inline">Exclusive Access</span>
              <span className="sm:hidden">Exclusive</span>
            </div>
            <div className="w-px h-3 sm:h-4 bg-gray-300"></div>
            <div className="flex items-center gap-0.5 sm:gap-1">
              <Shield className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-primary" />
              <span className="hidden sm:inline">Secure Login</span>
              <span className="sm:hidden">Secure</span>
            </div>
            <div className="w-px h-3 sm:h-4 bg-gray-300"></div>
            <div className="flex items-center gap-0.5 sm:gap-1">
              <Sparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-primary" />
              <span className="hidden sm:inline">VIP Area</span>
              <span className="sm:hidden">VIP</span>
            </div>
          </div>
        </div>

        {isRecovery ? (
          <form onSubmit={handleUpdatePassword} className="space-y-4 sm:space-y-5">
            <div className="space-y-1.5 sm:space-y-2">
              <Label htmlFor="new-password" className="text-gray-900 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-semibold">
                <Lock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" />
                New Password
              </Label>
              <Input
                id="new-password"
                type="password"
                placeholder="••••••••"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="bg-white border-gray-300 text-gray-900 placeholder:text-gray-400 focus:border-primary focus:ring-primary/50 h-10 sm:h-11 md:h-12 text-sm sm:text-base"
                required
              />
            </div>
            <div className="space-y-1.5 sm:space-y-2">
              <Label htmlFor="confirm-new-password" className="text-gray-900 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-semibold">
                <Lock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" />
                Confirm Password
              </Label>
              <Input
                id="confirm-new-password"
                type="password"
                placeholder="••••••••"
                value={confirmNewPassword}
                onChange={(e) => setConfirmNewPassword(e.target.value)}
                className="bg-white border-gray-300 text-gray-900 placeholder:text-gray-400 focus:border-primary focus:ring-primary/50 h-10 sm:h-11 md:h-12 text-sm sm:text-base"
                required
              />
            </div>
            <Button 
              type="submit" 
              className="w-full bg-primary hover:bg-primary/90 text-white h-10 sm:h-11 md:h-12 font-bold text-sm sm:text-base"
              disabled={loading}
            >
              {loading ? 'UPDATING...' : 'SET NEW PASSWORD'}
            </Button>
            <p className="text-xs text-gray-500 text-center">After updating, you’ll be asked to log in again.</p>
          </form>
        ) : isPasswordReset ? (
          <>
            <form onSubmit={handleSendResetCode} className="space-y-4 sm:space-y-5">
              <div className="space-y-1.5 sm:space-y-2">
                <Label htmlFor="reset-email" className="text-gray-900 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-semibold">
                  <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" />
                  Email Address
                </Label>
                <Input
                  id="reset-email"
                  type="email"
                  placeholder="you@example.com"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  className="bg-white border-gray-300 text-gray-900 placeholder:text-gray-400 focus:border-primary focus:ring-primary/50 h-10 sm:h-11 md:h-12 text-sm sm:text-base"
                  required
                />
                <p className="text-xs text-gray-500">We’ll send a secure link to reset your password.</p>
              </div>
              <Button 
                type="submit" 
                className="w-full bg-primary hover:bg-primary/90 text-white h-10 sm:h-11 md:h-12 font-bold text-sm sm:text-base"
                disabled={loading}
              >
                {loading ? 'SENDING...' : 'SEND RESET EMAIL'}
              </Button>
            </form>

            <Button
              type="button"
              variant="ghost"
              className="w-full mt-4 h-10 sm:h-11 text-sm sm:text-base"
              onClick={() => {
                setIsPasswordReset(false);
                setResetEmail('');
              }}
            >
              Back to Login
            </Button>
          </>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
          <div className="space-y-1.5 sm:space-y-2">
            <Label htmlFor="email" className="text-gray-900 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-semibold">
              <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" />
              Email {isSignUp && !isPasswordReset && <span className="text-[10px] sm:text-xs text-gray-600">(use your purchase email)</span>}
              {isPasswordReset && <span className="text-[10px] sm:text-xs text-gray-600">(registered account)</span>}
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-white border-gray-300 text-gray-900 placeholder:text-gray-400 focus:border-primary focus:ring-primary/50 h-10 sm:h-11 md:h-12 text-sm sm:text-base"
              required
            />
          </div>

          {isSignUp && !isPasswordReset && (
            <div className="space-y-1.5 sm:space-y-2">
              <Label htmlFor="accessCode" className="text-gray-900 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-semibold">
                <Shield className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" />
                Access Code <span className="text-[10px] sm:text-xs text-gray-600">(14 characters)</span>
              </Label>
              <Input
                id="accessCode"
                type="text"
                placeholder="XXXX-XXXX-XXXX-XX"
                value={accessCode}
                onChange={(e) => setAccessCode(e.target.value.toUpperCase())}
                maxLength={17}
                className="bg-white border-gray-300 text-gray-900 placeholder:text-gray-400 focus:border-primary focus:ring-primary/50 h-10 sm:h-11 md:h-12 font-mono tracking-wider text-sm sm:text-base"
                required
              />
            </div>
          )}

          {!isPasswordReset && (
            <div className="space-y-1.5 sm:space-y-2">
              <Label htmlFor="password" className="text-gray-900 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-semibold">
                <Lock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" />
                {isSignUp ? 'Create Password' : 'Password'} {isSignUp && <span className="text-[10px] sm:text-xs text-gray-600">(minimum 8 characters)</span>}
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-white border-gray-300 text-gray-900 placeholder:text-gray-400 focus:border-primary focus:ring-primary/50 h-10 sm:h-11 md:h-12 text-sm sm:text-base"
                required
              />
            </div>
          )}

          {isSignUp && (
            <>
              <div className="space-y-1.5 sm:space-y-2">
                <Label htmlFor="confirmPassword" className="text-gray-900 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-semibold">
                  <Lock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" />
                  Confirm Password
                </Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="bg-white border-gray-300 text-gray-900 placeholder:text-gray-400 focus:border-primary focus:ring-primary/50 h-10 sm:h-11 md:h-12 text-sm sm:text-base"
                  required
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3 p-4 bg-gray-50 border border-gray-200 rounded-lg">
                  <input
                    type="checkbox"
                    id="acceptTerms"
                    checked={acceptTerms}
                    onChange={(e) => setAcceptTerms(e.target.checked)}
                    className="mt-1 w-4 h-4 rounded border-gray-300 bg-white checked:bg-primary focus:ring-primary focus:ring-offset-0"
                    required
                  />
                  <label htmlFor="acceptTerms" className="text-sm text-gray-600 flex-1 cursor-pointer">
                    I agree to the{' '}
                    <button
                      type="button"
                      onClick={() => setShowTerms(true)}
                      className="text-primary hover:underline font-semibold"
                    >
                      Terms of Use
                    </button>
                  </label>
                </div>
              </div>
            </>
          )}

          <Button
            type="submit"
            disabled={loading}
            className="w-full h-11 sm:h-12 md:h-13 bg-gradient-to-r from-primary via-accent to-primary text-white font-bold text-sm sm:text-base md:text-lg uppercase tracking-wider shadow-[0_0_30px_rgba(220,38,38,0.5)] hover:shadow-[0_0_50px_rgba(220,38,38,0.8)] transition-all duration-300 hover:scale-[1.02] border border-primary/50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Processing...
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <Shield className="w-5 h-5" />
                {isPasswordReset ? 'SEND RECOVERY EMAIL' : isSignUp ? 'CREATE VIP ACCOUNT' : 'ENTER VIP AREA'}
                {!isPasswordReset && <Crown className="w-5 h-5" />}
              </span>
            )}
          </Button>

           {!isSignUp && (
            <div className="text-center">
              <button
                type="button"
                onClick={() => setIsPasswordReset(true)}
                className="text-sm text-primary hover:underline font-semibold"
              >
                Forgot your password?
              </button>
            </div>
          )}
          </form>
        )}

        {/* Toggle Login/Signup/Password Reset */}
        <div className="mt-4 sm:mt-6 text-center space-y-2 sm:space-y-3">
          <button
            type="button"
            onClick={() => {
              if (isPasswordReset) {
                setIsPasswordReset(false);
                setEmail('');
              } else {
                setIsSignUp(!isSignUp);
                setPassword('');
                setConfirmPassword('');
                setAccessCode('');
                setAcceptTerms(false);
              }
            }}
            className="text-primary hover:text-primary/80 transition-colors font-medium text-xs sm:text-sm"
          >
            {isPasswordReset 
              ? '← Back to Login'
              : isSignUp 
                ? '← Back to Login' 
                : 'First time? Create your account →'}
          </button>
          
          <p className="text-gray-600 text-xs sm:text-sm">
            {isPasswordReset
              ? 'Remember your password? Back to login'
              : isSignUp 
                ? 'Use your purchase email to create your account'
                : 'Use your credentials to access'}
          </p>
          
          {!isSignUp && (
            <p className="text-gray-500 text-[10px] sm:text-xs">
              Don't have access yet?{' '}
              <button
                type="button"
                onClick={() => navigate('/')}
                className="text-primary hover:underline font-semibold cursor-pointer"
              >
                Buy a package on the home page
              </button>
            </p>
          )}
        </div>

        {/* Security Badge */}
        <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-200">
          <div className="flex items-center justify-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs text-gray-500">
            <Lock className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
            <span>Secure and encrypted connection</span>
          </div>
        </div>
      </Card>

      {/* Back to Home Link */}
      <button
        onClick={() => navigate('/')}
        className="absolute top-3 left-3 sm:top-4 sm:left-4 md:top-6 md:left-6 text-gray-600 hover:text-gray-900 transition-colors flex items-center gap-1 sm:gap-2 z-20"
      >
        <span className="text-xl sm:text-2xl">←</span>
        <span className="text-[10px] sm:text-xs md:text-sm uppercase tracking-wider">Back to Home</span>
      </button>

      {/* Terms of Use Modal */}
      {showTerms && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-md">
          <Card className="max-w-2xl w-full max-h-[90vh] sm:max-h-[85vh] overflow-y-auto bg-white border-gray-200 shadow-2xl">
            <div className="p-6 space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-gray-200">
                <Shield className="w-7 h-7 text-primary" />
                <h2 className="text-2xl font-bold text-gray-900">Terms of Use - VIP Area</h2>
              </div>

              <div className="space-y-5 text-gray-900">
                <div className="space-y-3 bg-red-50 border border-red-200 rounded-lg p-4">
                  <h3 className="font-bold text-lg text-primary flex items-center gap-2">
                    <span className="text-2xl">⚠️</span>
                    1. NO ACCOUNT SHARING
                  </h3>
                  <p className="text-sm leading-relaxed">
                    VIP area access is <strong className="text-primary">personal and non-transferable</strong>. Sharing your credentials 
                    (email, password, or access code) with third parties will result in:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-sm ml-4">
                    <li><strong className="text-primary">Permanent ban</strong> from the platform</li>
                    <li><strong className="text-primary">Immediate loss</strong> of all VIP benefits</li>
                    <li><strong className="text-primary">No refund</strong> of paid amount</li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <h3 className="font-bold text-lg text-primary">2. Responsible Use</h3>
                  <ul className="list-disc list-inside space-y-2 text-sm ml-4">
                    <li>Use content exclusively for legitimate business purposes</li>
                    <li>Do not distribute, resell, or reproduce platform content</li>
                    <li>Maintain confidentiality of supplier information</li>
                    <li>Respect the policies of each supplier listed on the platform</li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <h3 className="font-bold text-lg text-primary">3. Account Security</h3>
                  <ul className="list-disc list-inside space-y-2 text-sm ml-4">
                    <li>You are responsible for keeping your credentials secure</li>
                    <li>Use a strong and unique password</li>
                    <li>Do not share your access code with anyone</li>
                    <li>Notify us immediately of any unauthorized use</li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <h3 className="font-bold text-lg text-primary">4. Intellectual Property</h3>
                  <ul className="list-disc list-inside space-y-2 text-sm ml-4">
                    <li>All content is protected by copyright</li>
                    <li>Access does not confer property rights over the content</li>
                    <li>Copying, distributing, or modifying content without authorization is prohibited</li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <h3 className="font-bold text-lg text-primary">5. Violations and Penalties</h3>
                  <p className="text-sm">Violation of any term will result in:</p>
                  <ul className="list-disc list-inside space-y-2 text-sm ml-4">
                    <li>Immediate suspension of access without prior notice</li>
                    <li>Permanent ban from the platform</li>
                    <li>Loss of all benefits without refund</li>
                    <li>Possible legal action</li>
                  </ul>
                </div>

                <div className="bg-red-50 border-2 border-red-200 rounded-lg p-5 mt-6">
                  <p className="text-sm font-bold text-primary leading-relaxed">
                    ⚠️ IMPORTANT NOTICE: By creating your account, you declare that you have read, understood, and fully accepted 
                    all the terms above. Failure to comply with these terms will result in 
                    <span className="text-gray-900"> permanent ban without any possibility of refund</span>.
                  </p>
                </div>
              </div>

              <div className="pt-4">
                <Button
                  onClick={() => setShowTerms(false)}
                  className="w-full bg-gradient-to-r from-primary to-primary/90 h-12 font-bold"
                >
                  <Crown className="w-5 h-5 mr-2" />
                  I Understand the Terms
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default Auth;
