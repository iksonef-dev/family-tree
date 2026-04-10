'use client';
import Link from 'next/link';
import ProtectedRoute from '../../components/ProtectedRoute';
import { useAuth } from '../../context/AuthContext';
import { auth } from '../../firebase';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
  const { user } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/login');
  };

  return (
    <ProtectedRoute>
      <div style={{ fontFamily: 'Georgia, serif', height: '100vh', display: 'flex', flexDirection: 'column', background: '#faf9f7', color: '#3a3a3a' }}>

        {/* Навигация */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 32px', borderBottom: '1px solid #e8e4df', background: '#faf9f7', height: '56px' }}>
          <div style={{ display: 'flex', gap: '32px' }}>
            <Link href="/members" style={{ textDecoration: 'none', color: '#b0a89e', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase' }}>
              Родственники
            </Link>
            <Link href="/tree" style={{ textDecoration: 'none', color: '#b0a89e', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase' }}>
              Дерево
            </Link>
          </div>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <Link href="/profile" style={{ textDecoration: 'none', color: '#3a3a3a', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', borderBottom: '1px solid #3a3a3a', paddingBottom: '2px' }}>
              Личный кабинет
            </Link>
            <button onClick={handleLogout} style={{ background: 'none', border: '1px solid #e8e4df', borderRadius: '8px', padding: '6px 14px', fontSize: '11px', letterSpacing: '1px', color: '#b0a89e', cursor: 'pointer', textTransform: 'uppercase' }}>
              Выйти
            </button>
          </div>
        </div>

        {/* Контент */}
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'flex-start', padding: '60px 40px' }}>
          <div style={{ width: '100%', maxWidth: '560px' }}>

            {/* Аватар и имя */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '28px', marginBottom: '48px' }}>
              <div style={{ width: '90px', height: '90px', borderRadius: '50%', background: '#ddd8d0', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '32px', color: '#b0a89e' }}>
                {user?.email?.[0].toUpperCase()}
              </div>
              <div>
                <h1 style={{ margin: 0, fontSize: '22px', fontWeight: '400' }}>Личный кабинет</h1>
                <p style={{ margin: '6px 0 0', color: '#b0a89e', fontSize: '13px' }}>{user?.email}</p>
              </div>
            </div>

            {/* Информация */}
            <div style={{ background: '#f5f2ee', borderRadius: '16px', padding: '32px', border: '1px solid #e8e4df' }}>
              <div style={{ marginBottom: '24px' }}>
                <div style={{ fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', color: '#b0a89e', marginBottom: '8px' }}>Email</div>
                <div style={{ fontSize: '15px', color: '#3a3a3a' }}>{user?.email}</div>
              </div>
              <div style={{ marginBottom: '24px' }}>
                <div style={{ fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', color: '#b0a89e', marginBottom: '8px' }}>ID пользователя</div>
                <div style={{ fontSize: '13px', color: '#9a8f85', wordBreak: 'break-all' }}>{user?.uid}</div>
              </div>
              <div>
                <div style={{ fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', color: '#b0a89e', marginBottom: '8px' }}>Дата регистрации</div>
                <div style={{ fontSize: '15px', color: '#3a3a3a' }}>{user?.metadata?.creationTime ? new Date(user.metadata.creationTime).toLocaleDateString('ru-RU') : '—'}</div>
              </div>
            </div>

            {/* Кнопка выйти */}
            <button onClick={handleLogout} style={{ marginTop: '24px', width: '100%', padding: '14px', background: 'transparent', border: '1px solid #e8e4df', borderRadius: '12px', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', color: '#b0a89e', cursor: 'pointer' }}>
              Выйти из аккаунта
            </button>

          </div>
        </div>

      </div>
    </ProtectedRoute>
  );
}