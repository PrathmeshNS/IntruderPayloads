import { AppRouter } from '@/routes/AppRouter';
import { SmoothProvider } from '@/hooks/useLenis';

export default function App() {
  return <SmoothProvider><AppRouter /></SmoothProvider>;
}
