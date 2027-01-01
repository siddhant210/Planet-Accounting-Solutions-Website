// Button that turns into a progress ring while something loads, then into a tick. state: "idle", "busy" or "done"
export default function ProgressButton({ state = "idle", className = "", children, disabled, ...rest }) {
  return (
    <button {...rest} className={`btn pb ${state} ${className}`} disabled={disabled || state !== "idle"} aria-busy={state === "busy"}>
      <span className="pb-t">{children}</span>
      <svg className="pb-i" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" pathLength="1" /><path d="M7 12.5l3.2 3.2L17 9" pathLength="1" /></svg>
    </button>
  );
}
