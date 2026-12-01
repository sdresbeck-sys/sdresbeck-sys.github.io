window.PROJECTS = [
  {
    slug: "ai-calling-system",
    title: "AI lead calling and follow up system",
    short: "Voice and text agents that call every new lead within a minute.",
    stat: ["40 hrs", "of cold calling replaced each week"],
    company: "Simple Sell Home Buyers",
    role: "Marketing Specialist and Automation Architect",
    year: "2024 to 2026",
    tools: "Vapi, Twilio, ElevenLabs, GoHighLevel, Make, Zapier, Google Ads",
    challenge: [
      "New leads from Google Ads were waiting hours for a call back, and most of them went cold before anyone reached them. Calling every lead by hand took a full 40 hour work week."
    ],
    approach: [
      "I built the whole system alone, with no engineering support. A form fill flows from Google Ads through Zapier into GoHighLevel, and Make starts a Vapi voice agent over Twilio with an ElevenLabs voice.",
      "The agent qualifies the seller, answers questions from a knowledge base, and books the appointment with a calendar tool call. Transcripts, summaries, and lead status are written back to the CRM. Anyone who misses the call gets text, email, and call follow up over several days, and the agent hands off to a person when a call needs one.",
      "I tuned timing, interruptions, response length, and local pronunciation against real call recordings until it sounded like a person, not a script."
    ],
    results: [["40 hrs", "of manual calling replaced each week"], ["< 1 min", "from form to first call"], ["100+", "calls handled each month"], ["5%", "of callers flagged it as AI"]],
    extra: { text: "Read the full conversation design, with the call flow and a sample dialog", href: "conversation-design.html" }
  },
  {
    slug: "narrated-video",
    title: "Faster, cheaper narrated video",
    short: "A five model video pipeline, rebuilt to cut wait time by almost two thirds.",
    stat: ["12x", "faster final render"],
    company: "Cloudhands (MyFamilyStory)",
    role: "AI Workflow Designer, founding team",
    year: "2026",
    tools: "Claude, ElevenLabs, HeyGen, Kling, ffmpeg",
    challenge: [
      "MyFamilyStory turns an old family photo and a few records into a short narrated video. The pipeline chains five models: Claude writes the script, ElevenLabs narrates, HeyGen animates the portrait, Kling adds transitions, and ffmpeg assembles it. Users were waiting 20 minutes for one video."
    ],
    approach: [
      "I profiled every step to find where the time and money went. Four separate video encodes were merged into one ffmpeg pass with no visible change in quality.",
      "When the slowest model hadn't returned after five minutes, a backup request now races it. Code rules reject any invented name, date, or event in the script before it is narrated."
    ],
    results: [["12x", "faster final render, 77.9 s to 6.6 s"], ["20 to 7", "minutes of wait time for users"], ["25%", "lower video cost per clip"]]
  },
  {
    slug: "research-agents",
    title: "Research agents that check their own facts",
    short: "Agents that research a place and decade, then grade their own work.",
    stat: ["14 of 15", "pass the quality check"],
    company: "Cloudhands (MyFamilyStory)",
    role: "AI Workflow Designer, founding team",
    year: "2026",
    tools: "Claude Sonnet, Claude Opus, image generation, vision grading",
    challenge: [
      "Agents research the town where an ancestor lived, plan the scenes, and generate images of how it looked in their decade. Too many results had details from the wrong era, or names and dates that were made up."
    ],
    approach: [
      "I added an AI fact checker that blocks details from the wrong era, code rules that reject invented names and dates, and automatic grading of every image before anyone sees it, with a retry when it fails.",
      "Each step runs on the model tier it needs, and results are cached per town and decade. Unclear places now get a question: \"Carlsbad, 1945\" asks whether you mean California or the Czech Republic."
    ],
    results: [["9 to 14", "of 15 test cases passing"], ["32 of 32", "unclear place names resolved"]]
  },
  {
    slug: "voice-interviewer",
    title: "Real time AI voice interviewer",
    short: "A voice interviewer with memory that writes each conversation into a chapter.",
    stat: ["7 s", "to write a chapter"],
    company: "Cloudhands (MyFamilyStory)",
    role: "AI Workflow Designer, founding team",
    year: "2026",
    tools: "Real time voice model, Claude, PostgreSQL",
    challenge: [
      "People want to tell their family stories, but most won't sit down and write them. The goal was an interviewer that feels like a patient, curious person, not a form."
    ],
    approach: [
      "I designed a real time voice interviewer that remembers earlier sessions, asks follow up questions, and lets people switch between speaking and typing at any time.",
      "Audio goes straight from the browser to the voice model on a short lived key, so there is no audio server to scale. A background worker turns each conversation into a written chapter."
    ],
    results: [["7 s", "to write a chapter"], ["4.5 to 7.0", "usability score after one round of fixes"]]
  },
  {
    slug: "testing-and-cost",
    title: "Testing, model choice, and cost",
    short: "The systems that let a small team ship 16 AI products safely.",
    stat: ["2,700+", "tests on every release"],
    company: "Cloudhands (MyFamilyStory)",
    role: "AI Workflow Designer, founding team",
    year: "2026",
    tools: "Claude Code, Playwright, benchmarks, cost reporting",
    challenge: [
      "With 16 AI products and a small team, every release risked breaking something, and nobody knew what each product cost to run per use."
    ],
    approach: [
      "I benchmark candidate models on real inputs for quality, speed, failure rate, and cost before we use any of them. Every release runs thousands of automated tests and a full rehearsal copy of the product with stand in AI services and injected failures.",
      "I built a cost report that reads each product's models from the code and joins live prices. I also built a 96 voice library after benchmarking 7 voice engines, with final picks made by blind listening."
    ],
    results: [["2,700+", "automated tests on every release"], ["40+", "models benchmarked"], ["2", "products found losing money on every use"], ["96", "custom voices in one release"]]
  }
];
