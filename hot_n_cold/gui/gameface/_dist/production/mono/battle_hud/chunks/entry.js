import { K as r, Y as e, r as t, s as n } from "./lib.js";
import { i as s, r as o } from "../main/bundle.js";
var i = "Entry_widget_3823495d",
  a = "Entry_cooldown_c7bc2184";
function g() {
  const g = o(),
    u = t(g.cooldownTimer.duration, g.cooldownTimer.startTimestamp);
  return e(s, {
    get state() {
      return g.state();
    },
    mechanicType: "menacing_gaze",
    get hotKey() {
      return g.hotKey();
    },
    get isRunning() {
      return u.isRunning;
    },
    get class() {
      return i;
    },
    get children() {
      return e(r, {
        get when() {
          return g.cooldown();
        },
        get children() {
          return e(n, {
            get class() {
              return a;
            },
            get progress() {
              return u.progress;
            },
            get remaining() {
              return u.remaining;
            },
          });
        },
      });
    },
  });
}
export { g as default };
