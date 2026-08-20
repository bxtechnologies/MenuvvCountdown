export interface CustomerLead {
  id: string;
  email: string;
  fullName?: string;
  whatsapp?: string;
  source?: string;
  createdAt: string;
  status: 'redirected_to_whop' | 'captured';
}

const STORAGE_KEY = 'menuvv_customer_leads';
const WHOP_URL_KEY = 'menuvv_whop_checkout_url';

// Default fallback Whop URL if not configured
export const DEFAULT_WHOP_URL = 'https://whop.com/checkout/plan_n4G6SB3oQn3Hg';

export const getWhopCheckoutUrl = (): string => {
  if (typeof window === 'undefined') return DEFAULT_WHOP_URL;
  const envUrl = (import.meta as unknown as { env?: { VITE_WHOP_CHECKOUT_URL?: string } }).env?.VITE_WHOP_CHECKOUT_URL;
  const savedUrl = localStorage.getItem(WHOP_URL_KEY);
  if (savedUrl && savedUrl !== 'https://whop.com/checkout' && !savedUrl.includes('chs_vnEnMJSw82PoAw')) {
    return savedUrl;
  }
  return envUrl || DEFAULT_WHOP_URL;
};

export const setWhopCheckoutUrl = (url: string): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(WHOP_URL_KEY, url.trim());
};

export const getSavedLeads = (): CustomerLead[] => {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const saveCustomerLead = (lead: Omit<CustomerLead, 'id' | 'createdAt' | 'status'> & { status?: 'redirected_to_whop' | 'captured' }): CustomerLead => {
  const newLead: CustomerLead = {
    id: `lead_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
    email: lead.email.trim().toLowerCase(),
    fullName: lead.fullName?.trim() || '',
    whatsapp: lead.whatsapp?.trim() || '',
    source: lead.source || 'Direct $1 Access',
    createdAt: new Date().toISOString(),
    status: lead.status || 'redirected_to_whop',
  };

  try {
    const existing = getSavedLeads();
    // Add to top of list, avoiding exact duplicates within the same minute
    const updated = [newLead, ...existing.filter(l => l.email !== newLead.email)];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Failed to save lead to localStorage', err);
  }

  return newLead;
};

export const exportLeadsToCsv = (): void => {
  const leads = getSavedLeads();
  if (leads.length === 0) {
    alert('No saved customer emails found yet.');
    return;
  }

  const headers = ['ID', 'Email', 'Full Name', 'WhatsApp', 'Source', 'Status', 'Date Captured'];
  const rows = leads.map(l => [
    `"${l.id}"`,
    `"${l.email}"`,
    `"${l.fullName || ''}"`,
    `"${l.whatsapp || ''}"`,
    `"${l.source || ''}"`,
    `"${l.status}"`,
    `"${new Date(l.createdAt).toLocaleString()}"`
  ]);

  const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `menuvv_whop_leads_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
