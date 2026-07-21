import { configure } from '@rasenganjs/vercel';
import { defineConfig } from 'rasengan';
import { rasengan } from 'rasengan/plugin';

export default defineConfig({
  vite: {
    plugins: [
      rasengan({
        adapter: configure(),
      }),
    ],
  },
});
