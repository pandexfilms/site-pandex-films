"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// Vídeo de fundo do Vimeo com capa. A capa aparece na hora; o vídeo entra por cima
// só quando começa a tocar, então a tela nunca fica preta esperando o player.
export function BackgroundVideo({ vimeoId, poster }: { vimeoId: string; poster: string }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const fallback = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const listen = () =>
      frame.current?.contentWindow?.postMessage(
        JSON.stringify({ method: "addEventListener", value: "timeupdate" }),
        "https://player.vimeo.com",
      );
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== "https://player.vimeo.com" || e.source !== frame.current?.contentWindow) return;
      let data = e.data;
      if (typeof data === "string") {
        try {
          data = JSON.parse(data);
        } catch {
          return;
        }
      }
      if (data?.event === "ready") listen();
      // o player do Vimeo responde ao "timeupdate" com o nome antigo do evento, "playProgress"
      if ((data?.event === "playProgress" || data?.event === "timeupdate") && data?.data?.seconds > 0) setPlaying(true);
    };
    window.addEventListener("message", onMessage);
    listen(); // o player pode ter ficado pronto antes deste efeito
    return () => {
      window.removeEventListener("message", onMessage);
      clearTimeout(fallback.current);
    };
  }, []);

  // Se o player carregar e não avisar que está tocando, mostra o vídeo mesmo assim.
  const onLoad = () => {
    clearTimeout(fallback.current);
    fallback.current = setTimeout(() => setPlaying(true), 6000);
  };

  return (
    <>
      <Image src={poster} alt="" fill priority sizes="max(100vw, 178vh)" className="object-cover" />
      <iframe
        ref={frame}
        onLoad={onLoad}
        src={`https://player.vimeo.com/video/${vimeoId}?background=1&autoplay=1&loop=1&muted=1&quality=1080p`}
        className={`pointer-events-none absolute left-1/2 top-1/2 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2 transition-opacity duration-700 ${
          playing ? "opacity-100" : "opacity-0"
        }`}
        allow="autoplay; fullscreen"
        title="Vídeo de fundo"
        tabIndex={-1}
        aria-hidden
      />
    </>
  );
}
