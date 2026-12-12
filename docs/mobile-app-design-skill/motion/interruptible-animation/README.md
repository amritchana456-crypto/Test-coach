# Interruptible animation

Let the next user action take effect while the previous animation runs. If a person taps Day, Week, then Month quickly, the indicator should head from its current visible position toward Month, not finish a queue of old moves. Keep one current state and prevent old completion callbacks from resetting it. Don't disable safe taps just to let a decoration finish. Keep the final state readable without animation.

Test rapid taps in both directions, cancellation or Back when relevant, and reduced motion.