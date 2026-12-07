import { EventEmitter } from "node:events";
import type { Writable } from "node:stream";
import { StrictMode } from "react";
import { renderToPipeableStream } from "react-dom/server";
import { StaticRouter } from "react-router";
import App from "@/app/App";

/**
 * Gera o HTML de uma rota (usado no build por scripts/postbuild.mjs). Espera as páginas carregadas sob demanda.
 * O destino copia cada pedaço na hora em que chega, porque o React reaproveita o mesmo buffer entre pedaços.
 * Os bytes nulos removidos no fim vêm de um bug do React 18: quando um caractere acentuado não cabe no fim do
 * buffer de 2 KB, ele envia o buffer inteiro, com os bytes que sobraram zerados (ex.: "al\0ém").
 */
export function render(url: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const parts: Buffer[] = [];
    const sink = Object.assign(new EventEmitter(), {
      write(chunk: Uint8Array | string) { parts.push(Buffer.from(chunk)); return true; },
      end() { resolve(Buffer.concat(parts).toString("utf8").replace(/\0/g, "")); },
    });
    const stream = renderToPipeableStream(
      <StrictMode>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </StrictMode>,
      { onAllReady: () => stream.pipe(sink as unknown as Writable), onShellError: reject, onError: reject },
    );
  });
}
