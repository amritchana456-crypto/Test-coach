# Lightbox

## In the clip
The open surface shows artwork and previous/next controls against a dark background.

## Instructions for the agent
Use for enlarging a photo or exercise-form image. If modal, retain the shared keyboard and focus behavior; give named Close/Previous/Next controls as well as optional swipe. Label position, such as 2 of 6, and preserve a meaningful caption. Keep private client images authorized and out of shared demo assets. Show a labeled error if media fails.

## Checks
Test single and multiple photos, endpoint controls, zoom, Back, touch and keyboard, load failure, and returning focus to the opened thumbnail.

**References:** Compose [shadcn/ui Dialog](https://ui.shadcn.com/docs/components/base/dialog) with a standard image and accessible previous/next controls. A slideshow effect alone is not a lightbox.

[Back to the modal chooser](../../README.md).
