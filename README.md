# Anti-Wham
Spicetify Extension to block the song Last Christmas by WHAM! from playing based on the game <a href="https://whamageddon.com" target="_blank" >Whammageddon</a>.

---
<img width="401" height="505" alt="Screenshot 2026-12-14 163202" src="https://github.com/user-attachments/assets/6e1b2a1a-83a7-4a9c-af50-d90a858c21cf" />


## Features
* **Zero-Second Queue Protection:** Scans your upcoming queue (`Spicetify.Queue`) and skips right before the previous track ends so you don't hear a single note.
* **Instant Fallback Skip:** Immediately skips if the track somehow starts playing directly (e.g., clicking a link or playlist item).
* **Custom Notifications:** Displays a toast notification in Spotify whenever it saves you from elimination.

---

## Installation

### Prerequisites
* Desktop version of Spotify (not the Microsoft Store version)
* [Spicetify](https://spicetify.app) installed and applied

### Option 1: One-Line Command (Recommended)
Replace `YOUR_USERNAME` and `YOUR_REPO` in the commands below with your GitHub username and repository name, then run the command for your OS.

**Windows (PowerShell):**
```powershell
iwr -useb "https://githubusercontent.com" -OutFile "\$(spicetify path userdata)\Extensions\anti-wham.js"; spicetify config extensions anti-wham.js; spicetify apply
```

**macOS / Linux (Terminal):**
```bash
curl -fsSL "https://githubusercontent.com" -o "\$(spicetify path userdata)/Extensions/anti-wham.js" && spicetify config extensions anti-wham.js && spicetify apply
```

### Option 2: Manual Install
1. Download `anti-wham.js` from this repository.
2. Move the file into your Spicetify `Extensions` folder (run `spicetify path userdata` in your terminal to find the exact location).
3. Run the following commands in your terminal:
   ```bash
   spicetify config extensions anti-wham.js
   spicetify apply
   ```

---

## Customization

### Block Covers & Remixes Too
By default, the script follows official Whamageddon rules (allowing covers and only blocking the original Wham! recording). To block **all** versions of "Last Christmas":
1. Open `anti-wham.js`.
2. Change the `isWhamTrack` return statement to:
   ```javascript
   return title.includes("last christmas");
   ```
3. Run `spicetify apply` to update.

---

## Uninstall
To remove the extension after December 24th, run:
```bash
spicetify config extensions anti-wham.js-
spicetify apply
```

---

## Disclaimer
Use at your own risk! While queue scanning blocks almost all transitions before audio plays, manually clicking directly on the song or playing on another device (like your phone) via Spotify Connect cannot be intercepted by a desktop extension.
