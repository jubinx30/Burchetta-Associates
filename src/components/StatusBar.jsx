import { Wifi, Signal, BatteryFull } from 'lucide-react';

export function StatusBar() {
  return (
    <div className="ios-status-bar">
      <span className="ios-time">9:41</span>
      <div className="ios-icons" aria-hidden="true">
        <Signal size={14} strokeWidth={2.4} />
        <Wifi size={14} strokeWidth={2.4} />
        <BatteryFull size={17} strokeWidth={2.2} />
      </div>
    </div>
  );
}
