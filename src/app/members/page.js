'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import ProtectedRoute from '../../components/ProtectedRoute';
import { auth, db } from '../../firebase';
import { signOut } from 'firebase/auth';
import { collection, getDocs } from 'firebase/firestore';
import { useRouter } from 'next/navigation';

export default function MembersPage() {
  const [members, setMembers] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchMembers = async () => {
      const snapshot = await getDocs(collection(db, 'members'));
      const data = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
      setMembers(data);
      if (data.length > 0) setSelected(data[0]);
      setLoading(false);
    };
    fetchMembers();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/login');
  };

  return (
    <ProtectedRoute>
      <div style={{ fontFamily: 'Georgia, serif', height: '100vh', display: 'flex', flexDirection: 'column', background: '#faf9f7', color: '#3a3a3a' }}>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 32px', borderBottom: '1px solid #e8e4df', background: '#faf9f7', height: '56px' }}>
          <div style={{ display: 'flex', gap: '32px' }}>
            <Link href="/members" style={{ textDecoration: 'none', color: '#3a3a3a', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', borderBottom: '1px solid #3a3a3a', paddingBottom: '2px' }}>Родственники</Link>
            <Link href="/tree" style={{ textDecoration: 'none', color: '#b0a89e', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase' }}>Дерево</Link>
          </div>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <Link href="/profile" style={{ textDecoration: 'none', color: '#b0a89e', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase' }}>Личный кабинет</Link>
            <Link href="/admin" style={{ textDecoration: 'none', color: '#b0a89e', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase' }}>Админ</Link>
            <button onClick={handleLogout} style={{ background: 'none', border: '1px solid #e8e4df', borderRadius: '8px', padding: '6px 14px', fontSize: '11px', letterSpacing: '1px', color: '#b0a89e', cursor: 'pointer', textTransform: 'uppercase' }}>Выйти</button>
          </div>
        </div>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flex: 1, color: '#b0a89e', fontSize: '13px', letterSpacing: '2px' }}>Загрузка...</div>
        ) : (
          <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
            <div style={{ width: '280px', borderRight: '1px solid #e8e4df', overflowY: 'auto', background: '#faf9f7' }}>
              {members.map((m) => (
                <div key={m.id} onClick={() => setSelected(m)} style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '14px 20px', cursor: 'pointer', borderBottom: '1px solid #f0ece7', background: selected?.id === m.id ? '#f0ece7' : 'transparent' }}>
                  <div style={{ width: '46px', height: '46px', borderRadius: '50%', background: '#ddd8d0', flexShrink: 0, overflow: 'hidden' }}>
                      {m.photoUrl && <img src={m.photoUrl} alt={m.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
                    </div>
                  <div>
                    <div style={{ fontWeight: '600', fontSize: '14px', color: '#3a3a3a' }}>{m.name}</div>
                    <div style={{ fontSize: '11px', color: '#b0a89e', marginTop: '2px' }}>{m.dates}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ flex: 1, padding: '50px 60px', overflowY: 'auto' }}>
              {selected ? (
                <>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '30px', marginBottom: '40px' }}>
                    <div style={{ width: '110px', height: '110px', borderRadius: '50%', background: '#ddd8d0', flexShrink: 0, overflow: 'hidden' }}>
                      {selected.photoUrl && <img src={selected.photoUrl} alt={selected.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
                    </div>
                    <div>
                      <h1 style={{ margin: 0, fontSize: '26px', fontWeight: '400', color: '#3a3a3a' }}>{selected.name}</h1>
                      <p style={{ margin: '8px 0 0', color: '#b0a89e', fontSize: '13px', letterSpacing: '1px' }}>{selected.dates}</p>
                    </div>
                  </div>
                  <div style={{ background: '#f5f2ee', borderRadius: '16px', padding: '36px 40px', minHeight: '200px', fontSize: '15px', lineHeight: '1.9', color: '#5a5550', border: '1px solid #e8e4df' }}>
                    <div dangerouslySetInnerHTML={{ __html: selected.info }} />
                  </div>
                </>
              ) : (
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', color: '#b0a89e', fontSize: '13px' }}>
                  Выберите родственника
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}