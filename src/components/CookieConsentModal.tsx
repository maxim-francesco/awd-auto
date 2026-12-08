import { useState } from 'react';
import Cookies from 'js-cookie';
import { Link } from 'react-router-dom';

const CookieConsentModal = () => {
  // THE KEY CHANGE:
  // We read the cookie immediately and initialize the state based on its presence.
  // If the cookie exists, `!Cookies.get(...)` will be `false`.
  // If the cookie does NOT exist, `!Cookies.get(...)` will be `true`.
  // This is more direct and avoids lifecycle issues.
  const [showModal, setShowModal] = useState(!Cookies.get('awdAutoCookieConsent'));

  const handleAccept = () => {
    // Set the cookie to remember the choice for 150 days.
    Cookies.set('awdAutoCookieConsent', 'accepted', { expires: 150 });
    // Hide the modal by updating the state.
    setShowModal(false);
  };

  const handleDecline = () => {
    // We still set a cookie to remember the 'decline' choice.
    Cookies.set('awdAutoCookieConsent', 'declined', { expires: 150 });
    // Hide the modal by updating the state.
    setShowModal(false);
  };

  // If the state is false (either from initialization or after a click), render nothing.
  if (!showModal) {
    return null;
  }

  // Otherwise, render the modal.
  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-consent-title"
    >
      <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-white/10 bg-ink-deep p-6 text-center text-ink-foreground shadow-[0_24px_70px_-20px_rgba(0,0,0,0.75)] sm:p-8">
        <h3 id="cookie-consent-title" className="text-xl font-bold leading-snug text-ink-foreground">
          Confidențialitatea ta este importantă pentru noi
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">
          Acest site folosește cookie-uri pentru a îmbunătăți experiența. Prin acceptarea acestora, ne permiți să îți oferim un conținut mai relevant. Poți afla mai multe în{" "}
          <Link to="/politica-confidentialitate" className="font-semibold text-gold underline underline-offset-2 hover:text-gold-soft">
            Politica noastră de Confidențialitate
          </Link>.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            onClick={handleDecline}
            className="min-h-[46px] w-full rounded-lg border border-white/15 bg-white/[0.04] px-6 text-[14px] font-bold text-ink-foreground transition-colors hover:border-white/25 hover:bg-white/[0.08]"
          >
            Refuză
          </button>
          <button
            onClick={handleAccept}
            className="btn-gold min-h-[46px] w-full rounded-lg px-6 text-[14px] font-bold text-ink"
          >
            Acceptă
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieConsentModal;
