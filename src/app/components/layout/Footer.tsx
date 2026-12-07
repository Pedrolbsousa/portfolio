import { FiArrowUp } from "react-icons/fi";
import Brand from "./Brand";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-row" data-scroll-reveal>
        <Brand />
        <small className="eyebrow">© {new Date().getUTCFullYear()} Pedro Lima</small>
        <a className="text-link" href="#inicio">Voltar ao topo <FiArrowUp aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
