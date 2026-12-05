/** @type {import('next').NextConfig} */
const nextConfig = {
  // Gera um servidor mínimo em .next/standalone, usado pela imagem Docker
  output: "standalone",
  // impedem o Next de criar um AGENTS.md na raiz do projeto
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
