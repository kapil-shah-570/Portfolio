import { Mail, MessageCircle, Phone, Send } from "lucide-react";
import { Scene3D } from "./Scene3D";

/**
 * A 3D envelope on a loop: the flap opens, a letter rises out and settles back.
 * Contact chips float around it at different depths and a paper plane loops past.
 */
export function Envelope3D({ name = "there" }: { name?: string }) {
  return (
    <Scene3D className="env3d" intensity={14}>
      <div className="env3d-stage" data-stage aria-hidden="true">
        <div className="env3d-glow" />
        <div className="env3d-float">
          <div className="env3d-env">
            <div className="env3d-back" />
            <div className="env3d-letter">
              <b>Hi {name},</b>
              <i /><i /><i className="is-short" />
              <span className="env3d-sign">Let’s build something great</span>
            </div>
            <div className="env3d-pocket" />
            <span className="env3d-stamp">NP</span>
            <div className="env3d-flap" />
          </div>
        </div>
        <span className="env3d-chip env3d-chip-1"><Mail size={14} /> Email</span>
        <span className="env3d-chip env3d-chip-2"><MessageCircle size={14} /> WhatsApp</span>
        <span className="env3d-chip env3d-chip-3"><Phone size={14} /> Call</span>
        <span className="env3d-plane"><Send size={20} /></span>
        <div className="env3d-shadow" />
      </div>
    </Scene3D>
  );
}
