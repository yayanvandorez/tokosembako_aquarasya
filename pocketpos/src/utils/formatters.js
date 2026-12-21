/**
 * Utility functions for formatting currency, dates, URL validation, and unique invoice numbers
 */

let invoiceSequence = 0;

export const formatRupiah = (number) => {
  if (number === null || number === undefined || isNaN(number)) {
    return 'Rp 0';
  }
  const rounded = Math.round(Number(number));
  return 'Rp ' + rounded.toLocaleString('id-ID');
};

const toValidDate = (dateString) => {
  if (!dateString) return null;
  const date = new Date(dateString);
  return isNaN(date.getTime()) ? null : date;
};

export const formatDate = (dateString) => {
  const date = toValidDate(dateString);
  if (!date) return '-';
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

export const formatTime = (dateString) => {
  const date = toValidDate(dateString);
  if (!date) return '-';
  return date.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const formatDateTime = (dateString) => {
  return `${formatDate(dateString)} • ${formatTime(dateString)}`;
};

/**
 * Generates a collision-free invoice ID:
 * TRX-YYMMDD-HHMMSS-<seq>-<rand>
 * Uses a monotonic sequence counter + base36 suffix so even 10,000+ rapid calls
 * in the same millisecond produce strictly unique IDs.
 */
export const generateInvoiceNumber = (existingIds = []) => {
  const existingSet = existingIds instanceof Set ? existingIds : new Set(existingIds);
  const date = new Date();
  const year = date.getFullYear().toString().slice(-2);
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  const prefix = `TRX-${year}${month}${day}-${hours}${minutes}${seconds}`;

  for (let attempt = 0; attempt < 50; attempt++) {
    invoiceSequence = (invoiceSequence + 1) % 1000000;
    const seq = String(invoiceSequence).padStart(4, '0');
    const rand = Math.floor(Math.random() * 1296)
      .toString(36)
      .toUpperCase()
      .padStart(2, '0');
    const candidate = `${prefix}-${seq}-${rand}`;
    if (!existingSet.has(candidate)) {
      return candidate;
    }
  }

  invoiceSequence += 1;
  return `${prefix}-${Date.now()}-${invoiceSequence}`;
};

export const isValidHttpUrl = (url) => {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  return /^https?:\/\/.+/i.test(trimmed);
};
