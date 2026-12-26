interface ImportMetaEnv { readonly PUBLIC_GOATCOUNTER?: string }
interface ImportMeta { readonly env: ImportMetaEnv }
interface Window { goatcounter?: { count?: (v: { path: string; title?: string; event?: boolean }) => void } }
