'use client';
import { useState } from 'react';
import { auth, db } from '../../firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async () => {
    setError('');
    setLoading(true);
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        await setDoc(doc(db, 'users', cred.user.uid), {
          email: cred.user.email,
          createdAt: serverTimestamp(),
        });
      }
      router.push('/members');
    } catch (err) {
      if (err.code === 'auth/invalid-credential') setError('Неверный email или пароль');
      else if (err.code === 'auth/email-already-in-use') setError('Email уже используется');
      else if (err.code === 'auth/weak-password') setError('Пароль минимум 6 символов');
      else if (err.code === 'auth/invalid-email') setError('Неверный формат email');
      else setError('Что-то пошло не так');
    }
    setLoading(false);
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '90vh', background: '#faf9f7' }}>
      <div style={{ width: '360px', padding: '48px', background: 'white', borderRadius: '20px', border: '1px solid #e8e4df' }}>

        <h2 style={{ textAlign: 'center', fontWeight: '400', fontSize: '22px', marginBottom: '8px', color: '#3a3a3a' }}>
          {isLogin ? 'Добро пожаловать' : 'Регистрация'}
        </h2>
        <p style={{ textAlign: 'center', color: '#b0a89e', fontSize: '13px', marginBottom: '36px', letterSpacing: '1px' }}>
          Семейное дерево
        </p>

        {error && (
          <p style={{ color: '#c0392b', fontSize: '13px', textAlign: 'center', marginBottom: '16px', padding: '10px', background: '#fdf0f0', borderRadius: '8px' }}>
            {error}
          </p>
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: '100%', padding: '12px 16px', marginBottom: '12px', border: '1px solid #e8e4df', borderRadius: '10px', fontSize: '14px', background: '#faf9f7', outline: 'none', boxSizing: 'border-box', color: '#3a3a3a' }}
        />

        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: '100%', padding: '12px 16px', marginBottom: '24px', border: '1px solid #e8e4df', borderRadius: '10px', fontSize: '14px', background: '#faf9f7', outline: 'none', boxSizing: 'border-box', color: '#3a3a3a' }}
        />

        <button
          onClick={handleSubmit}
          disabled={loading}
          style={{ width: '100%', padding: '13px', background: '#3a3a3a', color: 'white', border: 'none', borderRadius: '10px', fontSize: '13px', letterSpacing: '2px', textTransform: 'uppercase', cursor: 'pointer', opacity: loading ? 0.6 : 1 }}
        >
          {loading ? 'Загрузка...' : isLogin ? 'Войти' : 'Зарегистрироваться'}
        </button>

        <p style={{ textAlign: 'center', marginTop: '24px', fontSize: '13px', color: '#b0a89e' }}>
          {isLogin ? 'Нет аккаунта?' : 'Уже есть аккаунт?'}{' '}
          <span onClick={() => setIsLogin(!isLogin)} style={{ color: '#3a3a3a', cursor: 'pointer', textDecoration: 'underline' }}>
            {isLogin ? 'Зарегистрироваться' : 'Войти'}
          </span>
        </p>

      </div>
    </div>
  );
}