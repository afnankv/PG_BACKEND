module.exports = (guest) => {
  return (
    guest?.name &&
    /^\d{10}$/.test(guest.contact) &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guest.email) &&
    ['monthly', 'daily'].includes(guest.paymentCycle) &&
    ['with-food', 'without-food'].includes(guest.foodPreference) &&
    ['joining-soon', 'currently-staying', 'already-left'].includes(guest.stayStatus)
  );
};
