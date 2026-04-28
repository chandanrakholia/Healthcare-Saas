import { useEffect, useState } from 'react';
import type { SummaryCard as SummaryCardType } from '@/types';
import { fetchSummaryCards } from '@/services/api';
import { SummaryCard } from '@/components/Card';
import { Skeleton } from '@/components/Loader';
import { formatNumber } from '@/utils/format';
import styles from '../styles/Dashboard.module.css';

export default function DashboardPage() {
  const [cards, setCards] = useState<SummaryCardType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetchSummaryCards().then((data) => {
      if (!cancelled) {
        setCards(data);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className={styles.page}>
      {loading ? (
        <div className={styles.skeletonGrid}>
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} variant="card" />
          ))}
        </div>
      ) : (
        <div className={styles.grid}>
          {cards.map((card) => (
            <SummaryCard
              key={card.id}
              title={card.title}
              value={
                card.id === 'recovery-rate'
                  ? `${card.value}%`
                  : formatNumber(card.value)
              }
              icon={card.icon}
              trend={card.trend}
            />
          ))}
        </div>
      )}

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Recent Activity</h2>
        <div className={styles.recentList}>
          {[
            { name: 'Sarah Johnson', action: 'Lab results updated', time: '2 hours ago' },
            { name: 'Michael Chen', action: 'Appointment completed', time: '4 hours ago' },
            { name: 'Emily Rodriguez', action: 'Prescription renewed', time: '6 hours ago' },
            { name: 'James Thompson', action: 'New referral received', time: 'Yesterday' },
          ].map((item) => (
            <div key={item.name} className={styles.recentItem}>
              <div>
                <div className={styles.recentName}>{item.name}</div>
                <div className={styles.recentMeta}>{item.action}</div>
              </div>
              <span className={styles.recentMeta}>{item.time}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
