export default function RootLoading() {
  return (
    <div
      className="fixed top-0 left-0 right-0 z-[9998] h-1 bg-[var(--color-primary)]/15 overflow-hidden"
      aria-label="Loading"
    >
      <div
        className="h-full w-1/4 bg-[var(--color-primary)]"
        style={{
          animation: "route-progress 1.2s ease-in-out infinite",
        }}
      />
    </div>
  );
}
