export interface Distortion {
  id: string;
  name: string;
  plain: string;
  ask: string[];
}

export const distortions: Distortion[] = [
  { id: "all-or-nothing", name: "All-or-nothing", plain: "Seeing things as perfect or a total failure, with nothing in between.", ask: ["Is there a middle ground?", "How would I rate this on a scale instead of pass or fail?"] },
  { id: "catastrophizing", name: "Catastrophizing", plain: "Jumping to the worst possible outcome.", ask: ["What is most likely to happen?", "If the worst did happen, how would I cope?"] },
  { id: "mind-reading", name: "Mind reading", plain: "Assuming you know what others think, usually something negative.", ask: ["What evidence do I have for what they think?", "What else could explain how they acted?"] },
  { id: "fortune-telling", name: "Fortune telling", plain: "Predicting that things will go badly as if it were certain.", ask: ["Have my predictions been right before?", "What would I say to a friend who predicted this?"] },
  { id: "emotional-reasoning", name: "Emotional reasoning", plain: "Treating a feeling as proof: it feels true, so it must be.", ask: ["Is this a fact or a feeling?", "What would I conclude if I set the feeling aside?"] },
  { id: "should", name: "“Should” statements", plain: "Rigid rules about how you or other people must behave.", ask: ["Who made this rule?", "What would a kinder version of this rule sound like?"] },
  { id: "overgeneralizing", name: "Overgeneralizing", plain: "Treating one event as a pattern that always happens.", ask: ["Is this always true, or just this time?", "What are the exceptions?"] },
  { id: "personalizing", name: "Personalizing", plain: "Blaming yourself for things that were not entirely up to you.", ask: ["What else contributed?", "Which part was actually mine?"] },
  { id: "mental-filter", name: "Mental filter", plain: "Focusing on one negative detail and missing the rest.", ask: ["What else happened that I am overlooking?", "What would a neutral observer notice?"] },
  { id: "discounting", name: "Discounting the positive", plain: "Dismissing good things as luck or as not counting.", ask: ["What would I say if someone else had this success?", "Why would this not count?"] },
  { id: "labeling", name: "Labeling", plain: "Calling yourself a harsh name instead of describing what happened.", ask: ["What actually happened, without the label?", "Would I use that label for a friend?"] },
];

export const distortionById: Record<string, Distortion> = Object.fromEntries(distortions.map((d) => [d.id, d]));

export function distortionNames(ids: string[] | undefined): string[] {
  return (ids ?? []).map((id) => distortionById[id]?.name).filter((n): n is string => !!n);
}
