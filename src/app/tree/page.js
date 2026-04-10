'use client';
import { useState, useRef } from 'react';
import Link from 'next/link';
import ProtectedRoute from '../../components/ProtectedRoute';
import { auth } from '../../firebase';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';

export default function TreePage() {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef(null);
  const router = useRouter();

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/login');
  };

  const handleMouseDown = (e) => {
    setDragging(true);
    dragStart.current = { x: e.clientX - position.x, y: e.clientY - position.y };
  };

  const handleMouseMove = (e) => {
    if (!dragging) return;
    setPosition({ x: e.clientX - dragStart.current.x, y: e.clientY - dragStart.current.y });
  };

  const handleMouseUp = () => setDragging(false);

  const handleWheel = (e) => {
    e.preventDefault();
    setScale((s) => Math.min(Math.max(s - e.deltaY * 0.001, 0.3), 20));
  };

  return (
    <ProtectedRoute>
      <div style={{ fontFamily: 'Georgia, serif', height: '100vh', display: 'flex', flexDirection: 'column', background: '#faf9f7' }}>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 32px', borderBottom: '1px solid #e8e4df', background: '#faf9f7', height: '56px' }}>
          <div style={{ display: 'flex', gap: '32px' }}>
            <Link href="/members" style={{ textDecoration: 'none', color: '#b0a89e', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase' }}>
              Родственники
            </Link>
            <Link href="/tree" style={{ textDecoration: 'none', color: '#3a3a3a', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', borderBottom: '1px solid #3a3a3a', paddingBottom: '2px' }}>
              Дерево
            </Link>
          </div>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <Link href="/profile" style={{ textDecoration: 'none', color: '#b0a89e', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase' }}>
              Личный кабинет
            </Link>
            <button onClick={handleLogout} style={{ background: 'none', border: '1px solid #e8e4df', borderRadius: '8px', padding: '6px 14px', fontSize: '11px', letterSpacing: '1px', color: '#b0a89e', cursor: 'pointer', textTransform: 'uppercase' }}>
              Выйти
            </button>
          </div>
        </div>

        <div style={{ position: 'absolute', right: '24px', top: '80px', display: 'flex', flexDirection: 'column', gap: '8px', zIndex: 10 }}>
          <button onClick={() => setScale(s => Math.min(s + 0.2, 20))} style={{ width: '36px', height: '36px', borderRadius: '8px', border: '1px solid #e8e4df', background: 'white', fontSize: '18px', cursor: 'pointer', color: '#3a3a3a' }}>+</button>
          <button onClick={() => setScale(s => Math.max(s - 0.2, 0.3))} style={{ width: '36px', height: '36px', borderRadius: '8px', border: '1px solid #e8e4df', background: 'white', fontSize: '18px', cursor: 'pointer', color: '#3a3a3a' }}>−</button>
          <button onClick={() => { setScale(1); setPosition({ x: 0, y: 0 }); }} style={{ width: '36px', height: '36px', borderRadius: '8px', border: '1px solid #e8e4df', background: 'white', fontSize: '11px', cursor: 'pointer', color: '#b0a89e' }}>↺</button>
        </div>

        <div
          style={{ flex: 1, overflow: 'hidden', cursor: dragging ? 'grabbing' : 'grab' }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onWheel={handleWheel}
        >
          <div style={{ transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`, transformOrigin: 'center center', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: dragging ? 'none' : 'transform 0.1s' }}>
            <img src="/tree.png" alt="Семейное дерево" style={{ maxWidth: '90vw', maxHeight: '85vh', objectFit: 'contain', userSelect: 'none', pointerEvents: 'none' }} />
          </div>
        </div>

      </div>
    </ProtectedRoute>
  );
}