'use server';

import { SignUpUseCase } from '../../domain/use-cases/auth/SignUpUseCase';
import { SignInUseCase } from '../../domain/use-cases/auth/SignInUseCase';
import { UserRepositoryImpl } from '../repositories/UserRepositoryImpl';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Singleton instances
const userRepository = new UserRepositoryImpl();
const signUpUseCase = new SignUpUseCase(userRepository);
const signInUseCase = new SignInUseCase(userRepository);

export async function signUpAction(email: string, password: string) {
  const result = await signUpUseCase.execute({ email, password });
  
  if (!result.success) {
    return { success: false, error: result.error };
  }

  return { success: true };
}

export async function signInAction(email: string, password: string) {
  const result = await signInUseCase.execute({ email, password });
  
  if (!result.success) {
    return { success: false, error: result.error };
  }

  // Create JWT token
  const token = jwt.sign(
    { userId: result.user!.id, email: result.user!.email },
    JWT_SECRET,
    { expiresIn: '7d' }
  );

  // Set cookie
  const cookieStore = await cookies();
  cookieStore.set('auth-token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });

  return { success: true, user: result.user };
}

export async function signOutAction() {
  const cookieStore = await cookies();
  cookieStore.delete('auth-token');
  return { success: true };
}

export async function getCurrentUserAction() {
  const cookieStore = await cookies();
  const token = cookieStore.get('auth-token')?.value;

  if (!token) {
    return { success: false, user: null };
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string; email: string };
    const user = await userRepository.findById(decoded.userId);
    
    if (!user) {
      return { success: false, user: null };
    }

    return { success: true, user: { id: user.id, email: user.email } };
  } catch (error) {
    return { success: false, user: null };
  }
}

