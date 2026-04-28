import { getUserAddresses } from '@/lib/directus-address';
import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { getUserById } from '@/lib/users';
import AddressesClient from './AddressesClient';
import Header from '@/components/Header/Header';

export default async function AddressesPage() {
const session = await auth();

  if (!session?.user?.id) {
    redirect('/login');
  }

  const user = await getUserById(Number(session.user.id));
  if (!user) return null;

  const addresses = await getUserAddresses(user.id);

  return (
    <div>
        <Header />
    <div className="max-w-3xl mx-auto px-4 py-6">
        
      <AddressesClient
        initialAddresses={addresses}
        userId={user.id}
      />
    </div>
    </div>
    
  );
}
