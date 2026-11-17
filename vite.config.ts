import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'


function figmaAssetResolver() {
  return {
    name: 'figma-asset-resolver',
    resolveId(id) {
      if (id.startsWith('figma:asset/')) {
        const filename = id.replace('figma:asset/', '')
        return path.resolve(__dirname, 'src/assets', filename)
      }
    },
  }
}

function phosphorIconsOptimizer() {
  return {
    name: 'phosphor-icons-optimizer',
    enforce: 'pre' as const,
    transform(code: string, id: string) {
      if (!id.match(/\.[jt]sx?$/)) return null;
      if (!code.includes('@phosphor-icons/react')) return null;

      const regex = /import\s*\{([^}]+)\}\s*from\s*["']@phosphor-icons\/react["'];?/g;
      let hasMatches = false;
      const transformed = code.replace(regex, (_: string, importsStr: string) => {
        hasMatches = true;
        const imports = importsStr.split(',').map((s: string) => s.trim()).filter(Boolean);
        return imports.map((item: string) => {
          const parts = item.split(/\s+as\s+/);
          const iconName = parts[0].trim();
          const alias = parts[1] ? parts[1].trim() : iconName;
          return `import { ${iconName} as ${alias} } from "@phosphor-icons/react/${iconName}";`;
        }).join('\n');
      });

      return hasMatches ? { code: transformed, map: null } : null;
    },
  };
}

export default defineConfig({
  plugins: [
    phosphorIconsOptimizer(),
    figmaAssetResolver(),
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
  ],
  optimizeDeps: {
    exclude: ['@phosphor-icons/react'],
  },
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
    },
  },

  // File types to support raw imports. Never add .css, .tsx, or .ts files to this.
  assetsInclude: ['**/*.svg', '**/*.csv'],
  build: {
    target: 'esnext',
    cssMinify: true,
    minify: 'esbuild',
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router'],
          'vendor-motion': ['motion'],
        },
      },
    },
  },
})
