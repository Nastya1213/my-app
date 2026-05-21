import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import Footer from '@/components/Footer';
import Header from '@/components/Header/Header';
import ProfileView from '@/components/Profile/ProfileView';
import { getUserById } from '@/lib/users';

export default async function ProfilePage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect('/login');
  }

  const user = await getUserById(session.user.id);

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="relative overflow-visible bg-[linear-gradient(180deg,#ffffff_0%,#f5f9f9_42%,#ffffff_100%)]">
        <div className="pointer-events-none absolute left-0 top-16 h-72 w-72 rounded-full bg-[#51A8B1]/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-20 right-0 h-80 w-80 rounded-full bg-[#787F87]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-12 md:py-16">
          <ProfileView user={user} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
