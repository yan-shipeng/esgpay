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
