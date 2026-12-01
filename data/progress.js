// FluoroGuard progress log. Edit this file to update the Progress section.
// Only add things that actually happened. Use status "done" or "next".
// date: "YYYY-MM-DD" (or "YYYY-MM" if the day isn't known). Newest first.

window.PROGRESS = {
  timeline: [
    { date: "2026-12-01", status: "done", title: "Simplified the prototype parts list",
      body: "Replaced threaded plumbing with nested food-grade buckets, homebrew spigots and push-on tubing. No fabrication beyond drilling a few holes." },
    { date: "2026-11-28", status: "done", title: "Wrote the prototype build guide",
      body: "A 12 L raw-water bucket, 7 L crushed-brick bed and first-rinse waste outlet, plus the sampling plan for fluoride and aluminium." },
    { date: "2026-11-03", status: "done", title: "Designed the nitrate module (untested)",
      body: "Same gravity stack with a sealed nitrate-selective resin cartridge, for California well owners. Every number is a planning assumption until bench tests." },
    { date: "2026-11-03", status: "done", title: "Settled the core architecture",
      body: "One shared system (risk score, phone reader, capacity tracker, verify step) with two deployments: Rajasthan fluoride and Santa Clara County nitrate." },
    { date: "2026-10", label: "Before Nov 2026", status: "done", title: "Submitted to the International Youth Environmental Challenge",
      body: "Video entry describing the full loop for Rajasthan schools." },
    { date: "2026-10", status: "done", title: "Finished the lean canvas",
      body: "Decided the app is for schools and field workers, who send families recharge reminders." }
  ],
  next: [
    { title: "Clean-water run of the prototype filter", body: "Check for leaks and measure flow with uncoated brick." },
    { title: "Calibrate the phone reader", body: "Photograph SPADNS tests at known fluoride levels and compare against a lab method." },
    { title: "Brick coating trial", body: "Compare coated and uncoated brick in small columns, with lab checks for fluoride and aluminium." },
    { title: "Test the risk score", body: "Hide 20% of public test results and see how well the score predicts them." }
  ],
  competitions: [
    { name: "Conrad Challenge", focus: "Full system and business model", status: "In progress" },
    { name: "Diamond Challenge", focus: "Capacity tracker and economics", status: "In progress" },
    { name: "ExploraVision", focus: "A filter sensor that reports its own capacity", status: "In progress" },
    { name: "Samsung Solve for Tomorrow", focus: "Risk score and phone reader, local wells", status: "In progress" },
    { name: "Blue Ocean", focus: "Nitrate cartridge for well owners", status: "In progress" },
    { name: "IYEC", focus: "Full loop, Rajasthan", status: "Submitted" }
  ]
};
