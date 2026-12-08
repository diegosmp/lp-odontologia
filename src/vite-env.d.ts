interface ImportMetaEnv {
  readonly VITE_WHATSAPP_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

declare module '*.css'
