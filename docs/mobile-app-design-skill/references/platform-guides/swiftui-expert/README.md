# SwiftUI Expert: native code guidance

Use only when the task actually involves SwiftUI source. For visual reviews without SwiftUI code, use [Apple Design](../apple-design/README.md) instead. A web app that looks like an iPhone app is still a web app.

- First-party source: [Apple SwiftUI documentation](https://developer.apple.com/documentation/swiftui). Verify that an API works with the app's minimum OS before recommending it, or describe the fallback.
- Community workflow: [Antoine van der Lee's SwiftUI Expert, reviewed SKILL.md](https://github.com/AvdLee/SwiftUI-Agent-Skill/blob/62bd760f005093d1e2e4de5db156e456a5f96400/skills/swiftui-expert-skill/SKILL.md). Read the matching topic for state, view structure, lists, navigation, animation, or accessibility. For example, when a list feels slow, inspect which views update when data changes before suggesting a refactor. Don't claim a performance improvement without a measurement.
- The upstream package includes [optional Instruments profiling tools](https://github.com/AvdLee/SwiftUI-Agent-Skill/blob/62bd760f005093d1e2e4de5db156e456a5f96400/skills/swiftui-expert-skill/references/trace-recording.md). This skill does not run them. System-wide traces can capture activity from unrelated apps; profiling is a separate task, not part of a design or code review by default.
