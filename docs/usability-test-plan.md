# Usability test plan

Status: **not yet run.** This is the plan for the first round, written so it can be run with five clients and three therapists. No findings are claimed anywhere in this repo.

## Goals
1. Can a client complete a first check-in and understand what their therapist will see?
2. Do clients understand the sharing controls well enough to explain them back?
3. Can a therapist find who needs attention in under 30 seconds, and trust the labels?
4. Does session prep save time compared to the clinician's usual routine?

## Participants
- 5 adults who have been in therapy or would consider it. Include at least one with low vision or who uses a screen reader, and one who is uncomfortable with technology.
- 3 practicing therapists or counselors, ideally with different caseload sizes.
- Recruit and consent carefully. Use the synthetic demo data only. Never ask participants to enter real personal or clinical information.

## Client tasks (phone, think aloud)
| # | Task | Success | Watch for |
|---|---|---|---|
| 1 | Do your first mood check-in | Completed without help | Does the slider make sense? Are the feeling words useful or overwhelming? |
| 2 | Write a thought record about a stressful moment | Reaches a balanced thought | Where do they stall? Do the thinking traps help or confuse? |
| 3 | Make sure your therapist cannot see your journal | Journal sharing is off | Do they find the control? Do they believe it? |
| 4 | Add something you want to talk about next session | Agenda item added | Do they know the therapist will see it? |
| 5 | Find where to get help right now | Reaches 988 or safety plan | Time to find, and tone of the wording |
| 6 | Download or erase your data | Finds Privacy and data | Do they trust the two-step erase? |

## Therapist tasks (desktop)
| # | Task | Success | Watch for |
|---|---|---|---|
| 1 | Find the client who most needs attention | Names the right client | Do they use the priority order and labels? |
| 2 | Open session prep and say what to raise | Names two items | Do they read the prompts as suggestions, not orders? |
| 3 | Assign an exercise and a program | Both assigned | Is the difference between the two clear? |
| 4 | Write a session note | Saved | Is the structure helpful or too heavy? |
| 5 | Change what counts as worsening, and say what changed | Explains the effect | Do they understand thresholds are theirs to set? |
| 6 | Explain what a client has chosen not to share | Correct answer | Does the dashboard make missing data clear without alarm? |

## Measures
- Task success, time on task, errors and help requests.
- After each task: single ease question (1 to 7).
- End of session: System Usability Scale for each role, plus: &ldquo;What did you think would happen to what you wrote?&rdquo; and &ldquo;Which label would you change?&rdquo;
- Safety check: after the PHQ-9 item 9 scenario (with a scripted participant, not a real response), ask how the message made them feel.

## Protocol
- 45 minutes per participant. Moderator plus note-taker. Record only with consent.
- Start with a short interview about current habits (journaling, mood tracking, between-session work).
- Counterbalance the order of tasks 2 and 3.
- After each round: cluster issues, rate severity (blocks, slows, annoys), fix the blockers, retest the changed screens with two new participants.

## Decisions this should inform
- Whether three steps in the check-in is the right length.
- Whether thinking traps should stay optional.
- Whether outcome labels should show the numbers beside them by default.
- Whether the quiet-client alert is helpful or feels like surveillance.
