# AVA Music v1.2

English UI, Persian/English commands, no AVA account or paid API required. Open the HTTPS GitHub Pages app in Safari and follow the six-step interactive guide, or open Settings → Interactive setup.

## QA performed
- 16 static/logic checks: JS syntax parsed separately; Persian sample, wake phrase, previous/next, English request, empty input, Unicode, alias, deduplication, confidence ranking, ambiguous/single-word/wrong-result protection, unique DOM IDs, references, six-step guide.
- 14 mocked DOM flow checks: first launch, tab rendering, guide navigation, simulated microphone permission granted and released, typed practice, simulated audio playback, standalone status, shortcut page, completion persistence, repeat setup, and denied-permission instructions.
- These are not real browser or iPhone hardware tests. GitHub Pages reachability and external catalog streaming remain unverified. Safari speech recognition may not support Persian in all configurations. No always-on microphone or automatic iOS permission grants. Web sources open search links; no automated scraping or full web playback. Audius catalog availability depends on its public API. 

## Real-device acceptance
1. Open in Safari via HTTPS, complete the tutorial and check both granted and denied microphone paths.
2. Speak Persian and compare the actual transcript to the request; use keyboard dictation or text if unavailable.
3. Play the original built-in audio test, then a real available Audius track; test pause, seek, queue, and lock-screen playback.
4. Install to Home Screen; repeat the microphone and audio tests in standalone mode.
5. Create Open AVA in Shortcuts and train Vocal Shortcuts; verify launch both unlocked and locked (OS may require unlocking/tapping).
6. Search an Iranian song in Persian and romanized text; if unavailable, verify external links and absence of false playback claims.
