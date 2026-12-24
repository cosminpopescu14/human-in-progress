---
example: true
title: What would change my mind?
date: "2026-12-23"
tags: [Engineering, Mindset]
status: Growing
---

When I suspect a memory leak, I like to write down one question before opening a profiler.

> If the load drops back to normal, what do I expect the live heap to do?

If it settles near the old baseline after a few collections, I'd look at allocation pressure first. If it keeps climbing across repeated runs, I'd start looking at which objects are sticking around and what's holding on to them.
