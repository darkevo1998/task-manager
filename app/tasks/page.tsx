import { redirect } from 'next/navigation';
import { getCurrentUserAction } from '../../data/server-actions/auth-actions';
import { getTasksAction } from '../../data/server-actions/task-actions';
import { CreateTaskForm } from '../../presentation/components/tasks/CreateTaskForm';
import { TasksSection } from '../../presentation/components/tasks/TasksSection';
import { SignOutButton } from '../../presentation/components/auth/SignOutButton';

export const dynamic = 'force-dynamic';

export default async function TasksPage() {
  const userResult = await getCurrentUserAction();
  
  if (!userResult.success || !userResult.user) {
    redirect('/signin');
  }

  // Get all tasks - filtering will be done client-side
  const tasksResult = await getTasksAction();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Task Manager</h1>
            <p className="text-gray-600 mt-1">Welcome, {userResult.user.email}</p>
          </div>
          <SignOutButton />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <CreateTaskForm />
          </div>
          <TasksSection tasks={tasksResult.tasks} />
        </div>
      </div>
    </div>
  );
}

