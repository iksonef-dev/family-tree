import { AuthProvider } from '../context/AuthContext';
import './globals.css';

export const metadata = { title: 'Семейное дерево' };

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body style={{ margin: 0, padding: 0, background: '#faf9f7' }}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}