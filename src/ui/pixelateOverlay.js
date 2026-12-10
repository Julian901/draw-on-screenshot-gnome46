import St from 'gi://St';
export class PixelateLayer {
    constructor() { this.actor = null; this.available = false; }
    build() { this.actor = new St.Widget({reactive: false, visible: false}); return this.actor; }
    sync() {}
    refreshSource() {}
    hide() {}
    destroy() { this.actor?.destroy(); this.actor = null; }
}
