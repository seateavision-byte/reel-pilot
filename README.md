# Reel Pilot — AI Content Repurposing Assistant

**Live demo:** built and running as a Claude artifact (see screenshot below) — paste this file into a Claude.ai conversation, or push it into your own React app with your own Anthropic API key.

## The problem

For 4+ years I've manually repurposed long-form video and lecture content into short-form
clips for YouTube Shorts, Instagram Reels, and TikTok — first for Todd Capital Group (grew the
channel from under 10K to 20K+ subscribers), then for The Trading Channel (a channel that has
since surpassed 2.8M subscribers, where I personally edited 170+ of its 423 videos).

That process is repetitive in the same way every time: watch/read the long-form piece, find the
2-3 most "clippable" moments, write a hook, write a platform-specific caption, pick hashtags,
decide a posting cadence. It's a job that's part judgment, part pattern.

## What I built

**Reel Pilot** is a small AI-powered tool that takes a transcript excerpt (or a plain
description of a video) and a set of target platforms, and returns:

- 2 "clippable" hook moments, each with a short note on why it would work as a clip
- Platform-specific captions for Instagram Reels, YouTube Shorts, and TikTok
- A relevant hashtag set per clip
- A one-line posting cadence recommendation

It doesn't replace the judgment call on which moments matter most — but it removes the blank-page
problem of writing the first draft of hooks and captions, which is usually the slowest part.

## Tech stack

- **React** for the interface
- **Claude (Anthropic API)** for the actual content generation — the app sends the transcript
  and a JSON-schema instruction to Claude and parses the structured response
- **Tailwind** for styling, matching my personal brand palette (the same dark/coral/teal/violet
  system I used on my LinkedIn banner, for consistency across my materials)

## How it works (architecture note)

The interface sends a prompt to Claude requesting a strict JSON shape back (clip hooks, captions
per platform, hashtags, posting plan), then parses and renders that JSON into cards. This is a
deliberate pattern — rather than asking the model for free text and trying to scrape it, the
prompt itself defines the data contract, which makes the output reliable enough to render directly
into UI components.

One honest limitation: this demo calls the Anthropic API directly from the browser, which works
inside Claude.ai's artifact preview environment (it handles the API key for you) but is **not**
how you'd ship this to real users — in a production version, that API call needs to go through a
small backend or serverless function so the API key is never exposed client-side. That's the next
thing I'd build if I took this further.

## What I'm learning

This is part of a deliberate push to pair my content/operations background with the analytical and
scripting foundation I built during my Data Science training (Advanced Excel, Power BI, SQL,
Python) — by learning to prototype real, working tools with AI rather than only consuming AI
output. I built this collaboratively with Claude: describing the workflow I wanted to automate,
iterating on the prompt design and JSON schema until the output was reliable, and learning the
React/API patterns needed to wire it together.

Next steps I'm exploring: a version that accepts an actual video file and auto-transcribes it
first, and a lightweight backend so this could be a real, shareable tool rather than a demo.

## About me

Ezemeka Chidera — Virtual Assistant / Social Media Manager / Video Editor, remote, Lagos, Nigeria.

- Portfolio (video editing, brand: Seateavision): instagram.com/seateavision
- LinkedIn: linkedin.com/in/chidera-ezemeka-92427ba6
