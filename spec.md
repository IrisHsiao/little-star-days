# App Specification

## Overview
This app helps parents, daycare teachers, and caregivers plan safe daily activities for toddlers ages 1-5, record how each child responds, and turn completed activities into a playful constellation map. The app should feel whimsical and kid-friendly, but the workflow should stay practical for adults using it on a phone or tablet. Developmental information is used for activity matching and observation only; the app must not claim to diagnose developmental delay.

## Product Principles
- Activity planning should be fast: the user can get 5 suggested activities, choose 3-5, and adjust them without friction.
- Records should capture both completion and child response, not just whether the activity happened.
- Suggestions should respect age, safety constraints, environment, weather, and caregiver notes.
- Visual reward should reinforce consistency: completed activities add stars, streaks create glow or special effects.
- The app should avoid dangerous activities, harmful locations, animal-related activities, and activities that may harm the environment or place.

## Activity Categories
Use these categories to organize the activity library and color-code the constellation:
- Language & Communication
- Social & Emotional
- Gross Motor
- Fine Motor
- Cognitive & Problem Solving
- Creative & Sensory
- Self-Help & Daily Living

The activity library should be grouped by age bands:
- 1-2 years
- 2-3 years
- 3-5 years

Milestone descriptions and activity examples should be checked against reliable child-development sources before implementation, such as CDC developmental milestone and positive parenting guidance. The app should present them as general guidance, not medical advice.

## Content Reference Starting Points
- CDC Positive Parenting Tips: Toddlers 1-2 years - https://www.cdc.gov/child-development/positive-parenting-tips/toddlers-1-2-years.html
- CDC Positive Parenting Tips: Toddlers 2-3 years - https://www.cdc.gov/child-development/positive-parenting-tips/toddlers-2-3-years.html
- CDC Positive Parenting Tips: Preschoolers 3-5 years - https://www.cdc.gov/child-development/positive-parenting-tips/preschooler-3-5-years.html
- CDC Learn the Signs. Act Early milestones - https://www.cdc.gov/act-early/milestones/

## Tier 1 - Core Features (Must Have)
- [ ] First-time child profile setup: user enters child name, birthday, sex, height, and weight.
- [ ] Child selection: user can choose an existing child before planning or reviewing activities.
- [ ] Date selection: user can choose today or a future date up to one month ahead.
- [ ] Activity suggestions: app randomly suggests 5 age-appropriate activities based on the child's age.
- [ ] Activity selection: user chooses 3-5 activities for the selected child and date.
- [ ] Activity replacement: user can swap an unsuitable suggested activity for another safe alternative.
- [ ] Constraint input: user can enter simple constraints, such as indoor only, no stairs, language delay concern, limited space, or rainy weather.
- [ ] Daily activity checklist: user marks activities as planned, completed, skipped, or replaced.
- [ ] Response recording: for each activity, user records how much the child liked it and how well the child participated.
- [ ] Daily progress indicator: a progress bar or ring shows completion percentage for the selected date.
- [ ] Local persistence: child profiles, selected activities, completion status, and response records survive refresh using localStorage.
- [ ] Mobile-friendly layout: the app works in a default mobile browser on phones and tablets.

## Tier 2 - Enhancements (Add After Tier 1 Is Solid)
- [ ] Constellation map: completed activities add stars to an HTML canvas or SVG sky.
- [ ] Activity color coding: star colors match activity categories.
- [ ] Star connections: completed activities on the same day connect with faint lines.
- [ ] Streak counters: each recurring activity or category shows a streak count when completed across consecutive days.
- [ ] Weekly review: user can view the last 7 days and see how the constellation grew day by day.
- [ ] Better constraint matching: when an activity conflicts with a constraint, the app explains why and suggests an alternative.
- [ ] Multi-child review: user can switch between children without losing the selected date or view.

## Tier 3 - Polish (If Time Allows)
- [ ] Twinkling star animations that feel gentle and do not distract from the daily workflow.
- [ ] Streak glow effects or flame-like highlights for long-running streaks.
- [ ] Empty states with playful illustration-style messaging when no child, no date plan, or no completed activities exist.
- [ ] Edit history cues showing when an activity was replaced or skipped.
- [ ] Responsive visual polish based on the reference images: bright blue sky, soft yellow stars, rounded friendly shapes, and light space-themed decoration.
- [ ] Offline-first feel: all saved data remains usable without network access.

## Tier 4 - Stretch (Aspirational)
- [ ] Interactive star tooltips showing child name, activity, category, date, completion status, and child response.
- [ ] Named constellation milestones, such as unlocking a named pattern after a 7-day streak.
- [ ] PNG export of the child's constellation.
- [ ] Ambient starfield background.
- [ ] Optional gentle audio chime on activity completion, with sound off by default.
- [ ] Basic observation trends by category, such as which activity types the child enjoys most or avoids most.

## User Flow
1. First-time user opens the app and sees a child profile setup screen.
2. User enters child information, saves the profile, and lands on today's activity planner.
3. Returning user selects a child, then selects a date.
4. App calculates the child's age from birthday and suggests 5 activities for that age band.
5. User reviews the suggestions, adds constraints if needed, and chooses 3-5 activities for the day.
6. If an activity does not fit the child or environment, user replaces it with a safer alternative.
7. During or after the day, user marks each activity as completed, skipped, or replaced.
8. For completed activities, user records enjoyment and participation level.
9. Daily progress updates immediately.
10. Completed activities add stars to the constellation view.
11. User can open the weekly review to compare activity completion and constellation growth across recent days.

## Visual Direction
The app should feel playful, whimsical, and safe for a toddler-focused product, while still being clear for adult caregivers.

Use the gathered references as direction:
- Deep or bright blue space backgrounds.
- Soft yellow and white stars.
- Cute rounded star shapes and gentle constellation lines.
- Light, friendly illustration style rather than a serious medical dashboard.
- Space-themed decoration should support the experience, not hide the planning workflow.

Avoid dark, intimidating, clinical, or overly complex screens. The primary screen should make today's child, date, activities, and progress immediately visible.

## Data Model Notes
- Child profile: id, name, birthday, sex, height, weight.
- Activity: id, title, category, ageBand, description, estimatedDuration, materials, environmentTags, safetyNotes, contraindications.
- Daily plan: childId, date, selectedActivityIds, replacements, statuses.
- Activity record: activityId, status, enjoymentRating, participationRating, caregiverNotes, completedAt.
- Star record: childId, date, activityId, category, position, color, streakValue.

## Safety & Content Rules
- Do not include animal-related activities.
- Do not include activities involving dangerous places, unsupervised water, traffic, sharp tools, choking hazards, climbing risks, fire, heat, chemicals, or heavy objects.
- Do not suggest activities that damage the environment, public spaces, or private property.
- Include adult supervision expectations for every activity.
- When constraints indicate a delay, limitation, or safety concern, provide gentler alternatives rather than labeling the child.
- Do not tell users that a child has or does not have developmental delay. Use wording like "You may want to discuss this pattern with a pediatrician or qualified specialist."

## Edge Cases
- No child profile exists: show setup screen before planner.
- Birthday creates an age outside 1-5: block activity suggestions and explain supported age range.
- Missing birthday: allow saving draft profile, but require birthday before generating activities.
- User selects more than 5 or fewer than 3 activities: disable save and show a clear limit message.
- Selected date is more than one month in the future: prevent selection.
- User adds constraints that remove all matching activities: show safe fallback activities and explain that no exact match was found.
- localStorage is unavailable or full: keep current session usable and warn that data may not persist.
- Activity is completed then unchecked: remove or update the related star and progress count.
- Multiple children share the same date: keep plans and constellation records separate by child.
- Very small mobile screen: activity cards stack vertically, progress remains visible, and controls do not overlap.
- Long child names or activity titles: truncate or wrap cleanly without breaking layout.
- No completed activities in weekly review: show an encouraging empty constellation state.
- User refreshes mid-edit: preserve last saved data; unsaved edits can be lost unless autosave is added later.

## Open Questions
- Should height and weight be required, or optional profile details?
- Should the app support only one caregiver on one device, or multiple caregivers later?
- Should milestone references be shown directly in the UI, or kept only as internal activity metadata?
- What rating scale should be used for enjoyment and participation: 1-5, emoji faces, or simple low/medium/high?
- Should activities repeat across days, or should the app prioritize variety?
- Should the weekly review focus on completion, child response, milestone category balance, or all three?
