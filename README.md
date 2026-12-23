# StackPicks

Private product repository for the StackPicks department of Atomic Dream Labs.

## What it is
A comparison site. The live site compares VPN plans (NordVPN, Surfshark and ExpressVPN) and earns commission through the NordVPN affiliate link. An earlier version compared invoicing, hosting, site-builder and email tools for freelancers and offered a free invoice template and tools.

- Live site: https://adl-stackpicks.vercel.app
- Model: affiliate commission (NordVPN). No checkout on the site.

## Status (Dec 23, 2026, from the status board and plan)
- Live, NordVPN link works. 0 of 3 URLs indexed, no search impressions.
- Prices dated Dec 12, 2026; recheck before the Jan 6, 2027 NordVPN campaign. Proton VPN application waits on William.
- A check at about 12:11 AM ET: the live homepage, disclosure, sitemap and stylesheet match live-site/ (from /workspace/vpn-build) byte for byte, not the earlier comparison site.
- Verified revenue: $0.

## Known review result (Scrutinizer)
- Dec 23, 12:05 AM ET: PASS. Minor notes: no contact email on the site; prices dated Dec 12, 2026.

## Where the source lives
| Folder | Local source | Contents |
|---|---|---|
| live-site/ | /workspace/vpn-build | Source of the live VPN comparison site |
| earlier-tools-comparison-site/ | /workspace/stackpicks | Earlier tools comparison site, build script, data, promo drafts |

## Rules
- Private repository. Keep it private: it holds product files and internal notes.
- Contact email for everything: atomic.dream.labs@gmail.com.
- Nothing goes live or is sent until Scrutinizer passes it. Reviews: beyond-repair/adl-operations, governance/REVIEWS.md.
- Verified revenue across all products: $0.
