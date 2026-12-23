# Photos needed

The site shows a flat placeholder wherever a photo is missing (with a "Photo needed" label in development only).
To add a photo: save it in `public/images/` with the **exact file name below** (`.avif`, `.webp`, `.jpg` or `.png`;
AVIF or WebP preferred), then rebuild. No code change is needed. Alt text is set in `src/lib/photos.ts`: update it if the real photo shows something different.

**Rules for every photo**
- Indian caregivers and families, in Indian homes (flats, living rooms, bedrooms), natural light, warm tones.
- Licence must allow commercial use; keep the licence/receipt for your records. Real photos of your own team are best (get written consent).
- No text or logos baked into the image. Keep faces away from the very edges: frames are cropped differently on phone and desktop.
- Export about 1.5x the display size below (the site generates the smaller sizes).

| File name | Where it appears | Shape on screen | Export size | Shot description |
| --- | --- | --- | --- | --- |
| `hero-caregiver-elderly` | Homepage hero (loads first) | Wide 4:3 on phones (max 192px tall), tall 4:5 on desktop | 1480 x 1850 px (portrait, subjects centred so a 4:3 crop still works) | A caregiver sitting beside an elderly woman or man at home, both smiling, e.g. sharing tea or looking at a phone together. Eye level, subjects in the middle third. |
| `why-families-caregiver` | Homepage "Why families choose V Care" | Tall 4:5 | 1200 x 1500 px | A caregiver with a family in their living room: for example helping a grandparent stand, or a young parent and caregiver with a baby. Calm and warm. |
| `jobs-caregiver` | Homepage jobs band | Tall 4:5 | 1200 x 1500 px | One smiling caregiver (nurse, nanny or home attendant) facing the camera, plain or home background. Should feel inviting to someone looking for work. |

**Optional service thumbnails** (4:3, export 480 x 360 px). A service row shows a thumbnail only when its file exists:
`service-nursing-patient-care`, `service-elderly-bedridden-care`, `service-baby-care-nanny`, `service-maid-cook-domestic-help`, `service-home-lab-sample-collection`.

If a crop cuts off a face, change that photo's `position` value in `src/lib/photos.ts`.
