'use client';

export default function RingBinder() {
  const ringCount = 18;

  return (
    <div className="ring-binder" aria-hidden="true">
      <div className="ring-binder__rail">
        {Array.from({ length: ringCount }, (_, i) => (
          <div key={i} className="ring-binder__ring">
            <div className="ring-binder__ring-inner" />
          </div>
        ))}
      </div>
    </div>
  );
}
