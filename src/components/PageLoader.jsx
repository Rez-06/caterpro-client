export default function PageLoader() {
  return (
    <div role="status" className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-primary">
      <svg width="96" height="96" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        {[24, 32, 40].map((x, i) => <path key={x} className="steam" style={{ animationDelay: `${i * 0.3}s` }} d={`M${x} 18c-3-3 3-5 0-9`} />)}
        <path d="M12 46a20 20 0 0 1 40 0M32 26v-3M8 46h48M14 52h36" />
      </svg>
      <p className="font-display text-2xl">Preparing your table</p>
    </div>
  );
}
