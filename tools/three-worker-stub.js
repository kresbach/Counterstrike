// Minimale „three“-Schnittstelle für den Textur-Thread (nur Farben und Konstanten, kein Renderer)
export { Color } from '../node_modules/three/src/math/Color.js';
export { SRGBColorSpace, LinearSRGBColorSpace, RepeatWrapping } from '../node_modules/three/src/constants.js';
export class CanvasTexture { constructor() { throw new Error('nicht im Thread'); } }
export class Texture { constructor() { throw new Error('nicht im Thread'); } }
