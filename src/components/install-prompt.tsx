"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Download, Share, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const DISMISS_KEY = "pcp-install-dismissed-v1";

type InstallEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: string }>;
};

function subscribe() {
  return () => {};
}

function isStandalone() {
  return window.matchMedia("(display-mode: standalone)").matches || Boolean((navigator as Navigator & { standalone?: boolean }).standalone);
}

function isIosDevice() {
  return /iphone|ipad|ipod/i.test(navigator.userAgent);
}

export function InstallPrompt() {
  const standalone = useSyncExternalStore(subscribe, isStandalone, () => true);
  const ios = useSyncExternalStore(subscribe, isIosDevice, () => false);
  const dismissed = useSyncExternalStore(
    subscribe,
    () => window.localStorage.getItem(DISMISS_KEY) === "1",
    () => true,
  );
  const [deferred, setDeferred] = useState<InstallEvent | null>(null);
  const [hidden, setHidden] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setDeferred(event as InstallEvent);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
    const timer = window.setTimeout(() => setReady(true), ios ? 1200 : 1800);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("beforeinstallprompt", onPrompt);
    };
  }, [ios]);

  const visible = !(standalone || dismissed || hidden || !ready);

  useEffect(() => {
    document.body.classList.toggle("install-open", visible);
    return () => document.body.classList.remove("install-open");
  }, [visible]);

  if (!visible) return null;

  function dismiss() {
    window.localStorage.setItem(DISMISS_KEY, "1");
    setHidden(true);
  }

  return (
    <div className="install-banner" role="dialog" aria-label="Install app">
      <div className="install-banner-inner">
        <button type="button" className="install-close" aria-label="Dismiss install prompt" onClick={dismiss}>
          <X className="size-4" />
        </button>
        <div className="install-copy">
          <p className="install-kicker">Install on your phone</p>
          <h2>Add Principle Life to your home screen</h2>
          {ios ? (
            <p>
              Tap <Share className="inline-icon" aria-label="Share" /> Share, then <strong>Add to Home Screen</strong>.
            </p>
          ) : deferred ? (
            <p>Keep the identity document, family books, and daily tracker on your home screen.</p>
          ) : (
            <p>
              Use the browser menu to install the app, or the install icon in the desktop address bar.
            </p>
          )}
        </div>
        <div className="install-actions">
          {deferred ? (
            <Button
              type="button"
              onClick={async () => {
                await deferred.prompt();
                const choice = await deferred.userChoice;
                if (choice.outcome === "accepted") setHidden(true);
                setDeferred(null);
              }}
            >
              <Download className="size-4" />
              Install app
            </Button>
          ) : null}
          <Button type="button" variant="outline" className="install-dismiss" onClick={dismiss}>
            Not now
          </Button>
        </div>
      </div>
    </div>
  );
}
