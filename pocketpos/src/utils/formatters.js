/**
 * Utility functions for formatting currency, dates, and generating invoice numbers
 */

export const formatRupiah = (number) => {
  if (number === null || number === undefined || isNaN(number)) {
    return 'Rp 0';
  }
  return 'Rp ' + Number(number).toLocaleString('id-ID');
};

export const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

export const formatTime = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const formatDateTime = (dateString) => {
  return `${formatDate(dateString)} • ${formatTime(dateString)}`;
};

export const generateInvoiceNumber = () => {
  const date = new Date();
  const year = date.getFullYear().toString().slice(-2);
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  return `TRX-${year}${month}${day}-${randomSuffix}`;
};

