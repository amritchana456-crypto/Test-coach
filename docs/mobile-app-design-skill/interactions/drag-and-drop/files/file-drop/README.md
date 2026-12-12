# File Drop

## In the clip
A file lands in an upload area, then the video illustrates an uploaded state. It doesn't demonstrate a real network upload.

## When to use it
Let a coach attach a training PDF or a client attach an allowed check-in image. On phones make Choose files the primary control; a drag zone is optional on devices where it works.

## Instructions for the agent
Use a labeled standard file input, optionally with a drop zone for external files. Accept only file drops at the intended zone; handle dragover and drop, then send both input and drop through the same validation and upload path. Treat accept filters as hints; validate type/size on the server too. Show selected names, pending, valid measured progress when available, completion only after storage succeeds, and remove/cancel/retry. Use mock data in demos; keep real client attachments private.

## Acceptance checks
Try canceled picker, unsupported and oversized files, same file twice, mixed valid/invalid batch where allowed, interrupted upload, retry, and storage failure. On a phone verify the file picker alone completes the task.

## Component references
[MDN file drag and drop](https://developer.mozilla.org/en-US/docs/Web/API/HTML_Drag_and_Drop_API/File_drag_and_drop) and [shadcn/ui Input](https://ui.shadcn.com/docs/components/base/input) for the picker. Magic UI File Tree and React Bits Folder are visual references, not uploaders.

[Back to drag, drop, and swipe](../../README.md) for shared accessibility, touch, and state checks.
