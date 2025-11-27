import styles from './StatCard.module.css';

interface StatCardProps {
  title: string;
  value: string | number;
  unit?: string;
  icon?: string;
}

export default function StatCard({ title, value, unit, icon }: StatCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        {icon && <span className={styles.icon}>{icon}</span>}
        <h3 className={styles.title}>{title}</h3>
      </div>
      <div className={styles.value}>
        {value}
        {unit && <span className={styles.unit}>{unit}</span>}
      </div>
    </div>
  );
}


