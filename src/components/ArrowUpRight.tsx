/** Font-independent arrow: identical geometry on desktop, Android and iOS. */
export function ArrowUpRight() {
  return (
    <svg className="button-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M6 18 18 6M7 6h11v11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
