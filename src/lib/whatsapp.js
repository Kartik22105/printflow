// Helper to open WhatsApp "click to chat" with a prefilled message.
export function sendWhatsApp(number, orderId, overrideMessage) {
  if (!number) return false;
  // Normalize: remove non-digit characters
  const normalized = String(number).replace(/\D/g, "");
  // Basic validation: must be digits and reasonable length (8-15)
  if (!/^[0-9]{8,15}$/.test(normalized)) return false;

  const defaultMsg = `Your order ${orderId} has been placed ✅\n\nWe will contact you shortly to confirm details.\n– Team PrintFlow`;
  const message = overrideMessage || defaultMsg;
  const url = `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;

  try {
    window.open(url, "_blank");
    return true;
  } catch (err) {
    // ignore errors (e.g., window blocked)
    return false;
  }
}
