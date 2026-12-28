import 'i18next';
import type { defaultNamespace, resources } from './resources';

// Makes t() reject keys that do not exist in the English files.
declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: typeof defaultNamespace;
    resources: (typeof resources)['en'];
  }
}
