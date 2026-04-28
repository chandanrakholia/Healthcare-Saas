import { type ReactNode, memo } from 'react';
import { cn } from '@/utils/cn';
import styles from './Card.module.css';

interface CardProps {
  children: ReactNode;
  hoverable?: boolean;
  className?: string;
}

export const Card = memo(function Card({
  children,
  hoverable = false,
  className,
}: CardProps) {
  return (
    <div className={cn(styles.card, hoverable && styles.hoverable, className)}>
      {children}
    </div>
  );
});

interface SummaryCardProps {
  title: string;
  value: string | number;
  icon: string;
  trend?: {
    direction: 'up' | 'down';
    percentage: number;
  };
}

export const SummaryCard = memo(function SummaryCard({
  title,
  value,
  icon,
  trend,
}: SummaryCardProps) {
  return (
    <Card hoverable>
      <div className={styles.header}>
        <span className={styles.title}>{title}</span>
        <span className={styles.icon}>{icon}</span>
      </div>
      <div className={styles.value}>{value}</div>
      {trend && (
        <div
          className={
            trend.direction === 'up' ? styles.trendUp : styles.trendDown
          }
        >
          {trend.direction === 'up' ? '↑' : '↓'} {trend.percentage}% from last
          month
        </div>
      )}
    </Card>
  );
});
