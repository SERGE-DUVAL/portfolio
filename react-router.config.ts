import type { Config } from '@react-router/dev/config';
import { prerenderPaths } from './src/lib/routes';

export default {
  appDirectory: 'src',
  // Site 100 % statique : chaque page est pré-rendue en HTML au build (SEO, partage LinkedIn).
  ssr: false,
  prerender: () => prerenderPaths(),
} satisfies Config;
