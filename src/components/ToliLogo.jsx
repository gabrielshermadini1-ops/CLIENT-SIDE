function ToliLogo() {
  return (
    <span className="toli-logo">
      <span className="toli-logo-mark" aria-hidden="true">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
          <path d="M9.5 8h5M12 8v6.5" />
          <circle cx="12" cy="18" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      </span>
      <span className="toli-logo-text">
        TOLI<span className="brand-dot">.</span>
      </span>
    </span>
  );
}

export default ToliLogo;
