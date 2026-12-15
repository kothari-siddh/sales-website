declare module 'vanta/src/vanta.net.js' {
  interface Palette {
    color: number;
    backgroundColor: number;
  }
  export interface NetEffect {
    setOptions(options: Palette): void;
    resize(): void;
    destroy(): void;
  }
  export default function net(options: Palette & {
    el: HTMLElement;
    THREE: typeof import('three');
    points: number;
    spacing: number;
    maxDistance: number;
    showDots: boolean;
    mouseControls: boolean;
    touchControls: boolean;
    gyroControls: boolean;
    minWidth: number;
    minHeight: number;
    scale: number;
    scaleMobile: number;
  }): NetEffect;
}
