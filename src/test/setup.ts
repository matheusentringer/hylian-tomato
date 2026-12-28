import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';
import '../i18n/i18n';

afterEach(cleanup);

// jsdom has no layout, so it does not implement scrolling.
Element.prototype.scrollIntoView = () => {};
