import { memo } from 'react';
import { cn } from '@/utils/cn';
import styles from './Loader.module.css';

type SpinnerSize = 'sm' | 'md' | 'lg';

interface LoaderProps {
  size?: SpinnerSize;
  centered?: boolean;
}

export const Loader = memo(function Loader({
  size = 'md',
  centered = false,
}: LoaderProps) {
  const spinner = (
    <div
      className={cn(styles.spinner, styles[size])}
      role="status"
      aria-label="Loading"
    />
  );

  if (centered) {
    return <div className={styles.center}>{spinner}</div>;
  }

  return spinner;
});

interface SkeletonProps {
  variant?: 'line' | 'card' | 'circle';
  width?: string;
  height?: string;
  className?: string;
}

export const Skeleton = memo(function Skeleton({
  variant = 'line',
  width,
  height,
  className,
}: SkeletonProps) {
  const variantClass =
    variant === 'line'
      ? styles.skeletonLine
      : variant === 'card'
        ? styles.skeletonCard
        : styles.skeletonCircle;

  return (
    <div
      className={cn(styles.skeleton, variantClass, className)}
      style={{ width, height }}
      aria-hidden="true"
    />
  );
});
