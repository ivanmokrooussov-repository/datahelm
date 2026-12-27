import { absUrl } from "./schema.ts";

/** Captioned CSV cleaner demo added on 27 December 2026. The file has no audio track. */
export const csvCleanerDemo = {
  heading: "Watch the CSV cleaner",
  summary:
    "This 49-second captioned demo has no audio. It pastes a small CSV whose cells have extra spaces and a repeated Ada, Paris row, leaves the delimiter boxes empty so a comma is used, turns on trim and remove duplicates, and runs the cleaner. The result keeps the header plus Ada, Paris and Lin, Lima, and one duplicate row is removed. The clip then shows that the paste stays on this device, and that the result can be copied or downloaded.",
  videoPath: "/videos/datahelm-csv-cleaner-demo.mp4",
  posterPath: "/videos/datahelm-csv-cleaner-demo.jpg",
  uploadDate: "2026-12-27",
  duration: "PT49S",
  width: 1280,
  height: 852,
  pagePath: "/tools/csv-cleaner/",
} as const;

export function csvCleanerDemoJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: csvCleanerDemo.heading,
    description: csvCleanerDemo.summary,
    thumbnailUrl: absUrl(csvCleanerDemo.posterPath),
    uploadDate: csvCleanerDemo.uploadDate,
    duration: csvCleanerDemo.duration,
    contentUrl: absUrl(csvCleanerDemo.videoPath),
    embedUrl: absUrl(csvCleanerDemo.pagePath),
    width: csvCleanerDemo.width,
    height: csvCleanerDemo.height,
  };
}
