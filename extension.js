import * as Main from 'resource:///org/gnome/shell/ui/main.js';


export default class NoOverlayRunDialog {
    // Runs when the extension is loaded (e.g., at login)
    enable() {
        Main.openRunDialog();

        if (Main.runDialog) {
            Main.runDialog._lightbox.set_opacity(0);
            Main.runDialog.close();
        }
    }

    // Runs when the extension is turned off or the session ends
    disable() {
        Main.openRunDialog();

        if (Main.runDialog) {
            Main.runDialog._lightbox.set_opacity(255);
            Main.runDialog.close();
        }
    }
}
