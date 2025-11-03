import { redirect } from 'next/navigation';
import { getCurrentUserAction } from '../data/server-actions/auth-actions';

export default async function Home() {
  const userResult = await getCurrentUserAction();
  
  if (userResult.success && userResult.user) {
    redirect('/tasks');
  } else {
    redirect('/signin');
  }
}
