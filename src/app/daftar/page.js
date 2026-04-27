import PageTransition from '@/components/PageTransition';
import AuthShell from '@/components/AuthShell';
import DaftarForm from './DaftarForm';

export const metadata = {
  title: 'Daftar',
};

export default function DaftarPage() {
  return (
    <PageTransition>
      <AuthShell title="Daftar" subtitle="Buat akun baru untuk mulai menggunakan layanan.">
        <DaftarForm />
      </AuthShell>
    </PageTransition>
  );
}

