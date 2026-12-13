import { cookies } from 'next/headers';
import { COOKIE, sesiValid } from '../../lib/auth';
import { baca } from '../../lib/settings';
import Panel from './panel';

export const dynamic = 'force-dynamic';

export default async function Admin() {
  const masuk = sesiValid((await cookies()).get(COOKIE)?.value);
  return <section><div className="w"><Panel awal={masuk ? await baca() : null} /></div></section>;
}
