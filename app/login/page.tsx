import { cookies } from 'next/headers';
import { bacaUser } from '../../lib/auth';
import FormUser from './form-user';

export const dynamic = 'force-dynamic';

export default async function Login() {
  const nama = bacaUser((await cookies()).get('user')?.value);
  return <section><div className="w"><FormUser nama={nama} /></div></section>;
}
