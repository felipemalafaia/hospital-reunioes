import { Suspense } from "react";

import { PrototipoDasTelas } from "./PrototipoDasTelas";

/**
 * PROTÓTIPO DESCARTÁVEL do PRD #2475 (ADR 0119). Não é código de produção e
 * nunca vai para a main: mora na branch prototype/2475-telas-nsp, só para o
 * diretor ver as telas na cópia local, com dados fictícios e sem banco.
 */
export default function Page() {
  return (
    <Suspense fallback={null}>
      <PrototipoDasTelas />
    </Suspense>
  );
}
