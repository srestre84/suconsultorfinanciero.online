import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    base: '/',
    build: {
        rollupOptions: {
            output: {
                manualChunks(id) {
                    if (id.includes('node_modules')) {
                        if (id.includes('firebase')) {
                            return 'firebase-vendor';
                        }
                        return 'react-vendor';
                    }
                    if (id.includes('src/data/blogData')) {
                        return 'blog-data';
                    }
                    if (id.includes('src/data/notesData')) {
                        return 'notes-data';
                    }
                }
            }
        }
    }
});
