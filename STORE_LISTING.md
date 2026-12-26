# Godlight — Store Submission Kit

Copy-paste text and answers for App Store Connect and Google Play Console.

## Shared details

| Field | Value |
| --- | --- |
| App name | Godlight |
| Developer / seller | Level 29 Entertainment |
| Bundle ID / package name | `com.level29ent.godlight` |
| Version | 1.0 (build 1) |
| Category | Games → Simulation (secondary: Strategy) |
| Support URL | https://godlight.app/support |
| Marketing / website URL | https://level29ent.com |
| Privacy policy URL | https://godlight.app/privacy |
| Support email | info@level29ent.com |
| Price | $2.99 paid app |
| In-app purchases | None |
| Ads | None |
| Tracking | None. No advertising identifier and no App Tracking Transparency prompt. |

## Listing text

**Subtitle (Apple, max 30 chars)**
Tend a tiny world of followers

**Short description (Google, max 80 chars)**
Be a gentle god. Bless your followers, grow their village, shape a tiny planet.

**Promotional text (Apple, max 170 chars)**
Shine sunlight, summon rain, and guide your followers from the first hut to a thriving civilization on a tiny 3D planet you can spin in your hand.

**Full description (both stores)**

Become the god of a tiny world.

Godlight is a relaxing god game set on a small 3D planet that you can spin with your finger. Your followers build, farm and pray, and their faith gives you the power to shape their world.

BLESS YOUR PEOPLE
• Shine sunlight to help crops grow and lift spirits
• Summon rain to water farms and forests
• Gently touch followers to inspire them

SHAPE THE WORLD
• Place houses, farms and temples to grow your village
• Guide your civilization through new ages
• Complete objectives to unlock new powers

UNLEASH YOUR WRATH
• Call down lightning, earthquakes and meteors when the mood strikes, but a feared god is not always a loved one

PLAY YOUR WAY
• Spin, zoom and explore your planet
• Cloud saves keep your world safe across devices
• Optional gifts are included, with no ads

Paid once for $2.99. No ads. No in-app purchases. No tracking. Just you and your tiny world.

**Keywords (Apple, max 100 chars, comma-separated, no spaces)**
god,sim,simulation,planet,village,civilization,builder,sandbox,relaxing,idle,followers,world,casual

**What's new (1.0)**
The first release of Godlight. Thanks for playing!

## In-app purchases

None. Godlight is a $2.99 paid download. Do not create the Supporter Pack product.

## App Store Connect answers

**Age rating questionnaire**
- Cartoon or fantasy violence: Infrequent/Mild (lightning, meteors)
- Everything else (realistic violence, sexual content, profanity, drugs, gambling, horror, mature themes): None
- Unrestricted web access: No
- Expected rating: 9+

**App Privacy ("nutrition label")**
- Contact info → Email address: App functionality. Linked to user. Not used for tracking.
- Identifiers → User ID: App functionality. Linked to user. Not used for tracking.
- Advertising identifier: Not collected.
- Advertising data: Not collected.
- Purchases: The $2.99 download is handled by Apple. No in-app purchase history is collected by the app.
- Diagnostics: Not collected.
- Tracking: No. The app does not track users across apps or websites.

**Other**
- Export compliance (encryption): uses only standard HTTPS, so answer "No" to non-exempt encryption.
- Content rights: does not contain third-party content.
- Advertising identifier (IDFA): No.
- Sign-in required for review: No. Players can start as a guest. Optionally provide a demo account.

**Review notes**
Godlight is a $2.99 paid god simulation game with no ads, no in-app purchases, and no tracking. Players can start instantly as a guest; an account is optional and only needed for cloud saves. Optional gifts in the Gifts menu are included and do not show ads. Account deletion: Saves menu → Delete account.

## Google Play Console answers

**Content rating (IARC questionnaire)**
- Category: Game
- Violence: Yes, fantasy/cartoon violence toward non-realistic characters; no blood
- Sexual content, language, controlled substances, gambling: No
- User interaction: No chat or user-to-user communication
- Shares location: No
- Digital purchases: No in-app purchases. The app itself is a $2.99 paid download.
- Expected rating: PEGI 7 / ESRB Everyone 10+

**Data safety**
- Data collected: Email address (account management), User IDs (app functionality)
- Shared with third parties: No advertising sharing. No ads and no ad tracking.
- Encrypted in transit: Yes
- Players can request deletion: Yes, in the app (Saves → Delete account) or by emailing info@level29ent.com
- Account deletion URL: https://godlight.app/support

**Other declarations**
- Contains ads: No
- Target audience: 13 and over (avoids Families policy requirements for ads)
- Advertising ID: No
- App access: All features available without special access
- Government / financial / health app: No

## Graphics checklist

**Apple**
- iPhone 6.9" screenshots (1320 × 2868): ready in `resources/app-store/iphone-6.9in-1320x2868/` (7 images, upload in numbered order)
- iPhone 6.5" screenshots (1284 × 2778): ready in `resources/app-store/iphone-6.5in-1284x2778/` (optional; Apple scales 6.9" if omitted)
- iPad screenshots: not needed. The Xcode target is iPhone-only (`TARGETED_DEVICE_FAMILY = 1`); iPads still run it in iPhone mode
- App icon 1024 × 1024, no transparency (from `resources/icon.png`)
- Regenerate screenshots: `scripts/make-store-screenshots.py` (Pillow + Cinzel font)

**Google**
- App icon 512 × 512 PNG
- Feature graphic 1024 × 500
- Phone screenshots, 2 to 8 images (at least 1080px on the short side)

Suggested screenshot captions:
1. Tend a tiny world
2. Bless your followers with sunlight and rain
3. Build a village that grows through the ages
4. Unleash lightning and meteors
5. Spin your planet in the palm of your hand

## Before you upload

1. Set the price to $2.99 in App Store Connect and Google Play Console. Do not add ads, AdMob, or an in-app purchase.
2. Confirm the listing says paid $2.99, contains ads: No, and tracking: No.
3. iOS: open `ios/App/App.xcworkspace` in Xcode, set your team under Signing, then Product → Archive → Distribute App → App Store Connect.
4. Android: in Android Studio, Build → Generate Signed App Bundle (.aab), keep the keystore safe, and upload it to an internal testing track first.
5. Google Play: new personal developer accounts must run a closed test with at least 12 testers for 14 days before production access.
