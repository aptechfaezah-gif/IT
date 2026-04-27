import PageTransition from '@/components/PageTransition';
import AuthShell from '@/components/AuthShell';
import LoginForm from './LoginForm';

export const metadata = {
  title: 'Login',
};

export default function LoginPage() {
  return (
    <PageTransition>
      <AuthShell title="Login" subtitle="Masuk untuk melanjutkan.">
        <LoginForm />
      </AuthShell>
    </PageTransition>
  );
}

