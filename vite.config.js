import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  server: {
    port: 5175,
    open: false
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        fundService: resolve(__dirname, 'fund-service.html'),
        financialServices: resolve(__dirname, 'financial-services.html'),
        fundResearch: resolve(__dirname, 'fund-research.html'),
        blog: resolve(__dirname, 'blog.html'),
        admin: resolve(__dirname, 'admin.html'),
        calculator: resolve(__dirname, 'calculator.html'),
        riskProfiling: resolve(__dirname, 'risk-profiling.html'),
        sid: resolve(__dirname, 'sid.html'),
        disclaimer: resolve(__dirname, 'disclaimer.html'),
        privacyPolicy: resolve(__dirname, 'privacy-policy.html'),
        grievance: resolve(__dirname, 'grievance.html'),
        clientAgreement: resolve(__dirname, 'client-agreement.html')
      }
    }
  }
});
