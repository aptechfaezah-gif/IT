'use client';

import { motion } from 'framer-motion';
import BlogCard from '@/components/BlogCard';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
};

export default function BlogGridClient({ posts = [] }) {
  return (
    <motion.div className="row g-4" variants={container} initial="hidden" animate="show">
      {posts.map((post) => (
        <motion.div key={post.id} className="col-md-6 col-lg-4" variants={item}>
          <BlogCard post={post} />
        </motion.div>
      ))}
    </motion.div>
  );
}

