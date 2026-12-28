// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces

import type { RequestClient } from '#data/api/helpers/RequestClient.js';

declare global {
  namespace App {
    // interface Error {}
    interface Locals {
      serverClient: RequestClient;
    }
    interface PageData {
      SEO?: {
        canonical?: string;
        description?: string;
        image?: string;
        noindex?: boolean;
        title: string;
        type?: 'article' | 'website';
      };
    }
    interface Platform {
      cf: CfProperties;
      ctx: ExecutionContext;
      env: Env;
    }
    // interface PageState {}
    // interface Platform {}
  }

  const __APP_VERSION__: string;
}
