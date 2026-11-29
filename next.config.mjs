/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  // Isključeno: React Compiler memoizira formState iz React Hook Forma,
  // pa se greške validacije ne prikazuju.
  reactCompiler: false,
};

export default nextConfig;
