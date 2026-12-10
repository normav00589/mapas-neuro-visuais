import { useState, type CSSProperties } from "react";
import { ChevronsLeftRight } from "lucide-react";
import fluoxetina from "@/assets/fluoxetina_mapa_visual_da_sinapse.webp";
import fluoxetinaAvif from "@/assets/fluoxetina_mapa_visual_da_sinapse.avif";

export function StudyComparison() {
  const [position, setPosition] = useState(50);

  return (
    <figure className="study-comparison" style={{ "--reveal": `${position}%` } as CSSProperties}>
      <div className="study-comparison-labels" aria-hidden="true">
        <span>Texto corrido</span><span>Mapa visual</span>
      </div>
      <div className="study-comparison-frame">
        <picture className="contents">
          <source srcSet={fluoxetinaAvif} type="image/avif" />
          <img src={fluoxetina} alt="Mapa visual de fluoxetina: classe ISRS, transportador SERT e recaptação de serotonina"
            width={475} height={672} loading="lazy" decoding="async" fetchPriority="low" draggable={false} />
        </picture>
        <div className="study-comparison-before">
          <div className="study-comparison-paper">
            <p className="study-comparison-kicker">Psicofarmacologia · Material de estudo</p>
            <h4>Fluoxetina e a recaptação de serotonina</h4>
            <p>A fluoxetina é um inibidor seletivo da recaptação de serotonina, da classe dos ISRS.</p>
            <p>Seu alvo é o transportador de serotonina, chamado de SERT. Ao bloqueá-lo, reduz a recaptação e aumenta a disponibilidade de serotonina na fenda sináptica.</p>
            <p>O mecanismo relaciona o medicamento, o transportador e o resultado na sinapse: bloqueio do SERT, menor recaptação e mais serotonina disponível.</p>
            <p>A ação no transportador não deve ser confundida com o efeito terapêutico, que não costuma ser instantâneo.</p>
          </div>
        </div>
        <div className="study-comparison-divider" aria-hidden="true">
          <span><ChevronsLeftRight size={26} strokeWidth={2.5} /></span>
        </div>
        <input className="study-comparison-input" type="range" min={0} max={100} step={1} value={position}
          aria-label="Comparar texto corrido com mapa visual"
          aria-valuetext={`${position}% de texto corrido e ${100 - position}% de mapa visual`}
          onChange={(event) => setPosition(Number(event.target.value))} />
      </div>
    </figure>
  );
}
