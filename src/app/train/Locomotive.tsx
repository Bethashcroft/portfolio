import { Bogie } from "./Carriage";

export function Locomotive() {
  return (
    <div className="loco" aria-hidden="true">
      <svg className="loco-pantograph" viewBox="0 0 120 60" preserveAspectRatio="none">
        <path d="M10 58 L60 22 L28 4 M60 22 L110 58 M18 4 H40" />
      </svg>
      <div className="loco-body">
        <span className="loco-window loco-window--cab" />
        <span className="loco-window loco-window--side" style={{ left: 262 }} />
        <span className="loco-window loco-window--side" style={{ left: 338 }} />
        <span className="loco-window loco-window--side" style={{ left: 414 }} />
        <span className="loco-plate">The Exhibition Train</span>
        <span className="loco-stripe" />
        <span className="loco-number">No. 2020</span>
        <span className="loco-lamp" />
        <span className="loco-grille" />
      </div>
      <Bogie side="left" />
      <Bogie side="right" />
      <span className="gangway" />
    </div>
  );
}
