/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Clé d'accès Web3Forms (publique par conception). Sans elle, le formulaire ouvre le client mail. */
  readonly VITE_WEB3FORMS_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
