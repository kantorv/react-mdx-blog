import type { ThumbKind } from '../catalog/templateCatalog';

/** The product pages, in the sidebar's order: where each lives, its name, its drawing and the site it follows. */
export const PRODUCT_PAGES: readonly { id: string; to: string; titleKey: string; thumb: ThumbKind; slot: number; follows: readonly string[] }[] = [
    { id: 'scanner', to: '/templates/product-page/scanner', titleKey: 'nav.productScanner', thumb: 'scanner', slot: 5, follows: ['scanrepo.dev'] },
    { id: 'service', to: '/templates/product-page/service', titleKey: 'nav.productService', thumb: 'service', slot: 1, follows: ['inngest.com', 'resend.com'] },
    { id: 'service-agent', to: '/templates/product-page/service-agent', titleKey: 'nav.productServiceAgent', thumb: 'serviceAgent', slot: 6, follows: ['agent-log-gif'] },
    { id: 'guide', to: '/templates/product-page/guide', titleKey: 'nav.productGuide', thumb: 'guide', slot: 0, follows: ['sdlc.dev'] },
];

export const PRODUCT_PAGES_BASE = '/templates/product-page';
