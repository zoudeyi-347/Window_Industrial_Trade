export type CatalogEvent =
  | 'view_item'
  | 'select_item'
  | 'view_item_list'
  | 'generate_lead'
  | 'download_catalog'
  | 'click_email';

export interface Analytics {
  track(event: CatalogEvent, productId?: string): void;
}

// Phase 1 exposes a typed integration point without recording browsing activity.
export const analytics: Analytics = { track() {} };
