'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import ProtectedRoute from '../../components/ProtectedRoute';
import { auth, db } from '../../firebase';
import { signOut } from 'firebase/auth';
import { collection, getDocs, addDoc, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import RichEditor from '../../components/RichEditor';

export default function AdminPage() {
  const [members, setMembers] = useState([]);
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: '', dates: '', info: '' });
  const [editing, setEditing] = useState(null);
  const [activeTab, setActiveTab] = useState('members');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const fileInputRef = useRef(null);
  const router = useRouter();

  const fetchMembers = async () => {
    const snapshot = await getDocs(collection(db, 'members'));
    setMembers(snapshot.docs.map(d => ({ id: d.id, ...d.data() })));
  };

  const fetchUsers = async () => {
    const snapshot = await getDocs(collection(db, 'users'));
    setUsers(snapshot.docs.map(d => ({ id: d.id, ...d.data() })));
  };

  useEffect(() => { fetchMembers(); fetchUsers(); }, []); // eslint-disable-line react-hooks/set-state-in-effect

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/login');
  };

  const compressToBase64 = (file, maxWidth = 400, quality = 0.65) => {
    return new Promise((resolve) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        URL.revokeObjectURL(url);
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = url;
    });
  };

  const handlePhotoChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const base64 = await compressToBase64(file);
    setPhotoFile(base64);
    setPhotoPreview(base64);
  };

  const handleAdd = async () => {
    if (!form.name) return;
    setLoading(true);
    setError('');
    try {
      const data = { ...form };
      if (photoFile) data.photoUrl = photoFile;
      await addDoc(collection(db, 'members'), data);
      setForm({ name: '', dates: '', info: '' });
      setPhotoFile(null);
      setPhotoPreview(null);
      await fetchMembers();
      setActiveTab('members');
    } catch (err) {
      console.error(err);
      setError('Ошибка сохранения: ' + err.message);
    }
    setLoading(false);
  };

  const handleDelete = async (m) => {
    await deleteDoc(doc(db, 'members', m.id));
    await fetchMembers();
  };

  const handleEdit = (m) => {
    setEditing(m);
    setForm({ name: m.name, dates: m.dates, info: m.info });
    setPhotoFile(null);
    setPhotoPreview(m.photoUrl || null);
    setActiveTab('add');
  };

  const handleUpdate = async () => {
    if (!form.name) return;
    setLoading(true);
    setError('');
    try {
      const updatedData = { ...form };
      if (photoFile) updatedData.photoUrl = photoFile;
      await updateDoc(doc(db, 'members', editing.id), updatedData);
    } catch (err) {
      console.error(err);
      setError('Ошибка сохранения: ' + err.message);
      setLoading(false);
      return;
    }
    setEditing(null);
    setForm({ name: '', dates: '', info: '' });
    setPhotoFile(null);
    setPhotoPreview(null);
    await fetchMembers();
    setActiveTab('members');
    setLoading(false);
  };

  const handleRemovePhoto = () => {
    setPhotoFile(null);
    setPhotoPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const inputStyle = { width: '100%', padding: '10px 14px', border: '1px solid #e8e4df', borderRadius: '10px', fontSize: '14px', background: '#faf9f7', outline: 'none', boxSizing: 'border-box', color: '#3a3a3a', marginBottom: '12px' };
  const tabStyle = (active) => ({ padding: '8px 20px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontSize: '12px', letterSpacing: '1px', textTransform: 'uppercase', background: active ? '#3a3a3a' : 'transparent', color: active ? 'white' : '#b0a89e' });

  return (
    <ProtectedRoute>
      <div style={{ fontFamily: 'Georgia, serif', minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#faf9f7', color: '#3a3a3a' }}>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 32px', borderBottom: '1px solid #e8e4df', background: '#faf9f7', height: '56px' }}>
          <div style={{ display: 'flex', gap: '32px' }}>
            <Link href="/members" style={{ textDecoration: 'none', color: '#b0a89e', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase' }}>Родственники</Link>
            <Link href="/tree" style={{ textDecoration: 'none', color: '#b0a89e', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase' }}>Дерево</Link>
          </div>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <Link href="/profile" style={{ textDecoration: 'none', color: '#b0a89e', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase' }}>Личный кабинет</Link>
            <Link href="/admin" style={{ textDecoration: 'none', color: '#3a3a3a', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', borderBottom: '1px solid #3a3a3a', paddingBottom: '2px' }}>Админ</Link>
            <button onClick={handleLogout} style={{ background: 'none', border: '1px solid #e8e4df', borderRadius: '8px', padding: '6px 14px', fontSize: '11px', letterSpacing: '1px', color: '#b0a89e', cursor: 'pointer', textTransform: 'uppercase' }}>Выйти</button>
          </div>
        </div>

        <div style={{ padding: '40px 60px' }}>
          <h1 style={{ fontSize: '22px', fontWeight: '400', marginBottom: '32px' }}>Панель управления</h1>

          <div style={{ display: 'flex', gap: '8px', marginBottom: '32px' }}>
            <button style={tabStyle(activeTab === 'members')} onClick={() => { setActiveTab('members'); setEditing(null); setForm({ name: '', dates: '', info: '' }); setPhotoFile(null); setPhotoPreview(null); }}>
              Родственники ({members.length})
            </button>
            <button style={tabStyle(activeTab === 'add')} onClick={() => setActiveTab('add')}>
              {editing ? 'Редактировать' : 'Добавить'}
            </button>
            <button style={tabStyle(activeTab === 'users')} onClick={() => setActiveTab('users')}>
              Пользователи ({users.length})
            </button>
          </div>

          {activeTab === 'members' && (
            <div style={{ background: '#f5f2ee', borderRadius: '16px', border: '1px solid #e8e4df', overflow: 'hidden' }}>
              {members.length === 0 && (
                <div style={{ padding: '40px', textAlign: 'center', color: '#b0a89e', fontSize: '14px' }}>Пока нет родственников</div>
              )}
              {members.map((m, i) => (
                <div key={m.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 24px', borderBottom: i < members.length - 1 ? '1px solid #e8e4df' : 'none' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#ddd8d0', overflow: 'hidden', flexShrink: 0 }}>
                      {m.photoUrl && <img src={m.photoUrl} alt={m.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
                    </div>
                    <div>
                      <div style={{ fontWeight: '600', fontSize: '14px' }}>{m.name}</div>
                      <div style={{ fontSize: '12px', color: '#b0a89e' }}>{m.dates}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button onClick={() => handleEdit(m)} style={{ background: 'none', border: '1px solid #e8e4df', borderRadius: '8px', padding: '6px 14px', fontSize: '11px', color: '#3a3a3a', cursor: 'pointer' }}>Изменить</button>
                    <button onClick={() => handleDelete(m)} style={{ background: 'none', border: '1px solid #e8e4df', borderRadius: '8px', padding: '6px 14px', fontSize: '11px', color: '#c0392b', cursor: 'pointer' }}>Удалить</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'users' && (
            <div style={{ background: '#f5f2ee', borderRadius: '16px', border: '1px solid #e8e4df', overflow: 'hidden' }}>
              {users.length === 0 && (
                <div style={{ padding: '40px', textAlign: 'center', color: '#b0a89e', fontSize: '14px' }}>Нет зарегистрированных пользователей</div>
              )}
              {users.map((u, i) => (
                <div key={u.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 24px', borderBottom: i < users.length - 1 ? '1px solid #e8e4df' : 'none' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#ddd8d0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', color: '#9a8f85' }}>
                      {u.email?.[0]?.toUpperCase()}
                    </div>
                    <div>
                      <div style={{ fontWeight: '600', fontSize: '14px' }}>{u.email}</div>
                      <div style={{ fontSize: '12px', color: '#b0a89e' }}>
                        {u.createdAt?.toDate ? u.createdAt.toDate().toLocaleDateString('ru-RU') : '—'}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'add' && (
            <div style={{ maxWidth: '100%' }}>
              <div style={{ background: '#f5f2ee', borderRadius: '16px', padding: '32px', border: '1px solid #e8e4df' }}>
                <p style={{ margin: '0 0 20px', fontSize: '13px', color: '#9a8f85', letterSpacing: '1px', textTransform: 'uppercase' }}>
                  {editing ? 'Редактирование' : 'Новый родственник'}
                </p>

                {/* Фото */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '20px' }}>
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    style={{ width: '90px', height: '90px', borderRadius: '50%', background: '#ddd8d0', overflow: 'hidden', flexShrink: 0, cursor: 'pointer', border: '2px dashed #c8c0b8', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}
                  >
                    {photoPreview
                      ? <img src={photoPreview} alt="preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      : <span style={{ fontSize: '24px', color: '#9a8f85' }}>+</span>
                    }
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      style={{ display: 'block', background: 'none', border: '1px solid #e8e4df', borderRadius: '8px', padding: '7px 16px', fontSize: '12px', color: '#3a3a3a', cursor: 'pointer', marginBottom: '8px' }}
                    >
                      {photoPreview ? 'Изменить фото' : 'Загрузить фото'}
                    </button>
                    {photoPreview && (
                      <button
                        type="button"
                        onClick={handleRemovePhoto}
                        style={{ display: 'block', background: 'none', border: 'none', fontSize: '12px', color: '#c0392b', cursor: 'pointer', padding: '0' }}
                      >
                        Удалить фото
                      </button>
                    )}
                    <p style={{ margin: '8px 0 0', fontSize: '11px', color: '#b0a89e' }}>JPG, PNG до 5 МБ</p>
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoChange}
                    style={{ display: 'none' }}
                  />
                </div>

                <input style={inputStyle} placeholder="ФИО" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                <input style={inputStyle} placeholder="Даты жизни (например: 1950 — 2020)" value={form.dates} onChange={e => setForm({ ...form, dates: e.target.value })} />
                <div style={{ marginBottom: '12px' }}>
                  <RichEditor
                    content={form.info}
                    onChange={(val) => setForm({ ...form, info: val })}
                  />
                </div>
                <button onClick={editing ? handleUpdate : handleAdd} disabled={loading} style={{ width: '100%', padding: '13px', background: '#3a3a3a', color: 'white', border: 'none', borderRadius: '10px', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', cursor: 'pointer', opacity: loading ? 0.6 : 1 }}>
                  {loading ? 'Сохранение...' : editing ? 'Сохранить' : 'Добавить'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}
