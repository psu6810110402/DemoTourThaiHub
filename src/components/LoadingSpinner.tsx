interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
}

export default function LoadingSpinner({ size = 'md', text }: LoadingSpinnerProps) {
  return (
    <div className={`loading-spinner-wrapper size-${size}`}>
      <div className="loading-spinner">
        <div className="spinner-ring"></div>
        <div className="spinner-ring"></div>
        <div className="spinner-ring"></div>
      </div>
      {text && <p className="loading-text">{text}</p>}
    </div>
  );
}

// Skeleton Loading for Cards
export function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton skeleton-image"></div>
      <div className="skeleton-content">
        <div className="skeleton skeleton-title"></div>
        <div className="skeleton skeleton-text"></div>
        <div className="skeleton skeleton-text short"></div>
      </div>
    </div>
  );
}

// Skeleton Loading for Stats
export function SkeletonStat() {
  return (
    <div className="skeleton-stat">
      <div className="skeleton skeleton-icon"></div>
      <div className="skeleton skeleton-number"></div>
      <div className="skeleton skeleton-label"></div>
    </div>
  );
}
