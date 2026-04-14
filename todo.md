# Project TODO

- [x] Install Socket.IO (server + client)
- [x] DB schema for sessions and votes
- [x] Socket.IO server integration with Express
- [x] Bilingual slide content data (7 slides, EN + ZH)
- [x] Socket.IO event handlers (join, vote, slide navigation, reveal)
- [x] tRPC endpoints for session management (via Socket.IO)
- [x] Teacher control panel: slide navigation (advance/retreat)
- [x] Teacher control panel: QR code display for student access
- [x] Teacher control panel: student list with join/vote counts
- [x] Teacher control panel: voting results bar/pie charts (hidden until reveal button pressed)
- [x] Student interface: name entry to join session
- [x] Student interface: real-time slide content synced with teacher
- [x] Student interface: vote on options (only on options slide)
- [x] Student interface: submitted confirmation (no results shown)
- [x] Bilingual toggle (ZH/EN) on both teacher and student interfaces
- [x] High-contrast, clean, professional design for projection
- [x] Mobile-optimized student interface
- [x] Session management supporting up to 100 concurrent students
- [x] Persistent session for student rejoin on disconnect
- [x] Reveal slide (Slide 7) with real company identities
- [x] Vitest tests for core functionality

## Design Change: Teacher = Full Presentation, Student = Voting Only
- [x] Teacher panel: full-screen presentation with all slide content (intro, context, options, pros/cons, reveal)
- [x] Teacher panel: embedded slide controls (advance/back) as overlay or bottom bar
- [x] Teacher panel: QR code displayed on presentation (e.g. corner or dedicated area)
- [x] Teacher panel: voting results (bar/pie charts) shown on teacher reveal button press
- [x] Student interface: remove all slide content viewing
- [x] Student interface: show only name entry + voting options + submitted confirmation
- [x] Student interface: when teacher advances to next decision point, students see next options
- [x] Update Socket.IO events to match new simplified student flow
- [x] Update tests for new architecture (21 tests passing)

## Multi-Decision-Point Expansion (DP1 redesign + DP2-4)
- [x] Rewrite DP1 slide content with conflict-driven stakeholder options (bilingual)
- [x] Add DP2 slides: Choosing the Right ESG Metrics (bilingual, conflict-driven)
- [x] Add DP3 slides: Handling Uncontrollable Shocks / Crisis Dilemma (bilingual, conflict-driven)
- [x] Add DP4 slides: Dealing with High-Stakes Metrics / Safety & Fatalities (bilingual, conflict-driven)
- [x] Update Socket.IO server for multi-round voting (4 decision points, independent vote tracking)
- [x] Update TeacherPanel for multi-DP navigation (advance between decision points)
- [x] Update StudentView for multi-round voting (new options per decision point)
- [x] Ensure bilingual toggle covers all new content
- [x] Update tests for multi-round voting architecture (21 tests passing)
- [x] Progressive click-to-reveal animation on all slides (each click reveals next content block)
- [x] Deploy to production

## User Requested Changes (Round 2)
- [x] Reorder decision points: 4-2-1-3 (Safety first, then Metrics, then Weighting, then Crisis)
- [x] Simplify options slides: concise core descriptions only, no pros/cons overlap
- [x] Rename company to Atlas Industries with concise abstract background
- [x] Deploy to production (Public visibility: esgpaycase-vuscsphx.manus.space)

## Reveal Slide Enrichment
- [x] Re-read case PDFs for specific real-world details (names, dates, numbers, events)
- [x] Search for and download relevant news images (company logos, executives, events)
- [x] Enrich DP1 reveal slide (Safety/Fatalities - Barrick Gold) with full narrative and images
- [x] Enrich DP2 reveal slide (ESG Metrics - Schneider Electric) with full narrative and images
- [x] Enrich DP3 reveal slide (ESG Weighting - Bamboo Logistics/Schneider) with full narrative and images
- [x] Enrich DP4 reveal slide (Crisis/Shocks - Schneider Electric) with full narrative and images
- [x] Maintain progressive reveal format and bilingual support for all reveal slides
- [x] Deploy updated version to production (Public visibility: esgpaycase-vuscsphx.manus.space)

## Fact-Checking & Corrections
- [x] Re-read all 6 PDFs and extract verified facts for each reveal slide
- [x] Fix Bamboo Logistics: Singapore (not Hong Kong), correct name Bamboo Bridge Logistics, founded 1994, 200 employees, design case (no confirmed outcome)
- [x] Verify all Barrick Gold / Randgold facts: merger US$18.3B, Jan 2 2019, Mark Bristow CEO, 50/50 is teaching note recommendation not confirmed, LTIFR adjusted to 0 for safety metric only
- [x] Verify all Schneider Electric facts: STI 80/20 (not 50/50), LTIP 75/25, 4 external agencies (Sustainalytics, RobecoSAM, Vigeo Eiris, Asset4), DP4 chose Option C (revised financial targets July 2020, kept ESG targets)
- [x] Fix any other inaccuracies found across all 4 reveal slides
- [x] Deploy corrected version to production
