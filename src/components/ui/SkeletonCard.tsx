import { motion } from 'framer-motion';

interface SkeletonCardProps {
  count?: number;
}

function SkeletonItem() {
  return (
    <div className="rounded-2xl overflow-hidden">
      <div className="skeleton aspect-square" />
      <div className="p-4 space-y-2">
        <div className="skeleton h-3 w-16 rounded" />
        <div className="skeleton h-4 w-3/4 rounded" />
        <div className="skeleton h-3 w-1/2 rounded" />
        <div className="skeleton h-5 w-24 rounded" />
      </div>
    </div>
  );
}

export default function SkeletonCard({ count = 4 }: SkeletonCardProps) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.1 }}>
          <SkeletonItem />
        </motion.div>
      ))}
    </>
  );
}
