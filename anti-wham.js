(function antiWham() {
    if (!Spicetify?.Player?.data || !Spicetify?.Queue) {
        setTimeout(antiWham, 300);
        return;
    }

    function isWhamTrack(track) {
        if (!track) return false;
        const title = (track.name || track.metadata?.title || "").toLowerCase();
        const artists = track.artists
            ? track.artists.map(a => a.name.toLowerCase())
            : [(track.metadata?.artist_name || "").toLowerCase()];

        // Remove the artist check below if you also want to block covers
        return title.includes("last christmas") && artists.some(a => a.includes("wham!"));
    }

    function checkCurrentAndQueue() {
        // 1. Emergency check on the currently playing track
        if (isWhamTrack(Spicetify.Player.data?.item)) {
            Spicetify.showNotification("Whamageddon saved! Skipping Last Christmas.");
            Spicetify.Player.next();
            return;
        }

        // 2. Pre-emptive check: if Last Christmas is next in queue and current song has < 1.5s left, skip early
        const nextTracks = Spicetify.Queue?.nextTracks || [];
        if (nextTracks.length > 0 && isWhamTrack(nextTracks[0]?.contextTrack)) {
            const remaining = Spicetify.Player.getDuration() - Spicetify.Player.getProgress();
            if (remaining > 0 && remaining <= 1500) {
                Spicetify.showNotification("Blocked Last Christmas in queue before it started!");
                Spicetify.Player.next();
            }
        }
    }

    // Check every 250ms so we catch the end of the previous track before Last Christmas starts
    setInterval(checkCurrentAndQueue, 250);
    Spicetify.Player.addEventListener("songchange", checkCurrentAndQueue);
})();
