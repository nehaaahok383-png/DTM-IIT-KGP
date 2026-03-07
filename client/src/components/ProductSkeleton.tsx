import { motion } from "framer-motion";

export function ProductSkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0.6 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5, repeat: Infinity }}
      className="glass-panel rounded-2xl overflow-hidden flex flex-col"
    >
      {/* Image skeleton */}
      <div className="aspect-[4/3] bg-white/5" />
      
      {/* Content skeleton */}
      <div className="p-4 flex-1 flex flex-col gap-3">
        <div className="h-6 bg-white/10 rounded-lg w-3/4" />
        <div className="h-4 bg-white/10 rounded-lg w-full" />
        <div className="h-4 bg-white/10 rounded-lg w-1/2" />
        <div className="mt-auto h-10 bg-white/10 rounded-xl" />
      </div>
    </motion.div>
  );
}
