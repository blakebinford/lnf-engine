# LNF / Kappa web research: facts the service manual will not have

Scope: GM Ecotec 2.0L turbo DI (RPO LNF) as fitted to the 2008 Saturn Sky Red Line (Kappa: longitudinal engine, RWD, 5L40-E). Research date: 2026-12-06.

Confidence labels:
- **primary**: GM, Saturn, GM Powertrain, GM Racing or GMPP documents, GM service bulletins, OEM service data for a sibling engine (Saab WIS B207)
- **secondary**: trade press, Wikipedia, vendor or parts catalogs
- **anecdotal**: owner forums
- **derived**: my own arithmetic or inference from the cited facts. Check these against the service manual before modelling.

Access notes:
- solsticeforum.com, skyroadster.com, s10forum.com and cobaltss.net block automated fetching (TollBit paywall or HTTP 403). Facts from those sites come from search-engine excerpts of the thread text. Post dates could not be read unless stated, so the thread URL is given instead (thread IDs rise roughly with age).
- GM's own PDF owner's manuals at contentdelivery.ext.gm.com now return 404. A mirror of the 2007 Sky owner's manual (manualsdir.com) was used instead.

---

## 0. Headline findings (read first)

1. **Orientation is CONFIRMED.** The timing chain and accessory drive face forward, and the flywheel and transmission face rearward. The intake manifold is on the **driver (left) side**. The exhaust manifold and turbo are on the **passenger (right) side**. The evidence is in section 3.1.
2. **"Battery in the trunk" is REFUTED for the Sky and Solstice.** GM's own owner's manual puts the battery **under the hood, in the passenger-side rear corner of the engine bay, out of view below or behind the underhood fuse block**. It is removed through the passenger front wheelhouse or fender bracket. Jump-starting uses a remote positive (+) terminal on the underhood fuse block and a remote negative (−) ground bracket at the passenger-side rear of the engine compartment. Details are in section 3.6. The 3D model's context ghosts should move the battery out of the trunk.
3. **The turbo is not integrated with the manifold.** It is a BorgWarner (KKK) K04 twin-scroll ("dual-scroll") unit bolted to a **separate cast stainless-steel twin-scroll exhaust manifold**. The manifold has a round, divided flange.
4. **Hard engine geometry** comes mostly from sibling-engine data (Saab B207 and GM Racing), not from an LNF drawing. The values are: rod length 145.5 mm, deck height about 221 mm, a stack-up that closes to within about 0.5 mm, valves 35.1 / 30.1 mm (Gen I head), and Gen I head height 129.0 mm. Bore spacing of 96 mm is **forum-only**. Cam-centre distance and valve angles were **not found**.

---

## 1. Engine dimensions and internal geometry

### 1.1 Basic LNF specification (GM)

| Item | Value | Source | Date | Conf. |
|---|---|---|---|---|
| Displacement | 1998 cc / 122 cu in | GM Powertrain spec sheet in GM press kit "New Ecotec 2.0-liter Direct Injection Turbo Engine", http://www.autoinfo.jp/release/060101_Solstice_GXP.pdf | 2006-01-01 | primary |
| Bore × stroke | 86 × 86 mm | same | 2006-01-01 | primary |
| Compression ratio | 9.2:1 | same; also Saturn 2008 spec sheet | 2006 / 2008 | primary |
| Block | 319 aluminum, "Gen II" block with enlarged bulkheads and bore walls and a deeper water jacket. The architecture is shared with the 2.4L LE5. | GM press kit (above) | 2006-01-01 | primary |
| Head | 356-T6 aluminum, unique to the LNF because of the DI injector bosses. Injectors sit beneath the intake ports. | GM press kit | 2006-01-01 | primary |
| Intake manifold | cast aluminum | GM spec sheet | 2006-01-01 | primary |
| Exhaust manifold | cast stainless steel | GM spec sheet | 2006-01-01 | primary |
| Crank / rods | forged steel crankshaft, forged steel rods | GM spec sheet | 2006-01-01 | primary |
| Pistons | cast aluminum, oil-galley type, jet-spray cooled, dished crown that deflects fuel toward the spark plug | GM press kit | 2006-01-01 | primary |
| Exhaust valves | Nimonic, sodium-filled | GM spec sheet | 2006-01-01 | primary |
| Valvetrain | DOHC, 4 valves per cylinder, roller finger followers with hydraulic lash adjusters, chain drive, dual continuous cam phasing, twin counter-rotating balance shafts, 58X crank reluctor | GM press kit | 2006-01-01 | primary |
| Firing order | 1-3-4-2 | GM spec sheet | 2006-01-01 | primary |
| Assembly plant | Spring Hill, Tennessee | GM spec sheet; Ward's, https://wardsauto.com/general-motors/gm-rolls-out-di-2l-for-saturn-sky-red-line | 2006-01-01 / 2006-04-03 | primary / secondary |
| Gen II block mass penalty | +2.5 lb (1.1 kg) versus Gen I; coolant capacity +0.5 L | Wikipedia "GM Ecotec engine", https://en.wikipedia.org/wiki/GM_Ecotec_engine | accessed 2026-12-06 | secondary |

### 1.2 Overall envelope and mass

| Item | Value | Source | Date | Conf. |
|---|---|---|---|---|
| Ecotec Gen I overall size | 665 mm long × 642 mm wide × 655 mm high; dry mass 139–150 kg (306–331 lb). Measurement convention not stated (accessories in or out). | Wikipedia "GM Ecotec engine" (Gen I section) | accessed 2026-12-06 | secondary |
| Saab B207 (Ecotec Gen I 2.0T sibling) mass | 149 kg (329 lb) | Saab WIS 9-3 2008, general data, https://saabwisonline.com/9-3-9440/2008/2-engine/4-cyl-petrol-e85/basic-engine/technical-data/general-data | MY2008 data | primary (sibling) |
| LNF bare mass | "307 lb" (139 kg), plus "50 to 75 lb for turbo and plumbing" | fiero.nl forum, user Ravant, https://www.fiero.nl/forum/Forum1/HTML/093896.html | 2014-05-02 | anecdotal |
| LNF "weight 163" (unit not stated, probably kg) | 163 | carsart.net, https://carsart.net/en/engine/LNF | n/a | low (tertiary) |
| Z22SE (L61) mass | 135 kg | mymotorlist, https://mymotorlist.com/engines/opel/z22se/ | n/a | tertiary |

No LNF-specific overall L/W/H was found. For a ghost envelope, use the Gen I 665 × 642 × 655 mm figure and add the turbo, which sits outboard on the passenger side.

### 1.3 Bottom end

| Item | Value | Source | Date | Conf. |
|---|---|---|---|---|
| **Connecting rod centre-to-centre** | **145.5 mm** | Saab WIS B207 connecting-rod data, https://saabwisonline.com/9-3-9440/2008/2-engine/4-cyl-petrol-e85/basic-engine/technical-data/connecting-rods | MY2008 | primary (sibling) |
| Rod length, LNF | "LNF length of 145.5 mm centre to centre (5.704 in)". The inch conversion in the post is wrong; 145.5 mm = 5.728 in. | dfkitcar forum, user Desert Sasqwatch, https://dfkitcar.com/forum/threads/lnf-forged-rods.3711/ | 2022-07-13 | anecdotal |
| Rod length, conflicting value | 5.709 in (145.0 mm) | LNF crate-engine retail listing via search, https://www.coreperformanceinc.com/products/gm-new-2-0l-ecotec-lnf-crate-engine-complete-gm-12649234 (now 404) | n/a | secondary. **CONFLICT**: prefer 145.5 mm |
| Rod big-end bore / small-end bore | 52.118–52.134 mm / 23.012–23.017 mm | Saab WIS B207 | MY2008 | primary (sibling) |
| Crankpin / main journal diameter | 49.000–49.014 mm / 55.994–56.008 mm | Saab WIS B207 crankshaft, https://saabwisonline.com/9-3-9440/2008/2-engine/4-cyl-petrol-e85/basic-engine/technical-data/crankshaft | MY2008 | primary (sibling) |
| Crankshaft overall length | 495.9 ± 0.25 mm | Saab WIS B207 crankshaft | MY2008 | primary (sibling) |
| Piston pin | Ø 23.0 mm × 63 mm long | Saab WIS B207 pistons, https://saabwisonline.com/9-3-9440/2008/2-engine/4-cyl-petrol-e85/basic-engine/technical-data/pistons ; GM LSJ book says turbo and supercharged Ecotec pistons use a "heavy walled 23 mm piston pin" with a 5.6 mm top land | MY2008 / 2006 | primary |
| **Piston compression height (LNF)** | **30.85 mm** (Wiseco WK635M86 forged LSJ/LNF replacement, 86.00 mm bore, 23.00 mm pin, 9.2:1, listed "deck clearance −1.15 mm") | llracing.eu listing, https://www.llracing.eu/spd/WK635M86/Wiseco-Piston-Kit-Opel-Saab-2-0-LSJ-LNF-Z20NHH-4vp | n/a | secondary (aftermarket replica of the OE dimension) |
| **Block deck height (crank centreline to deck)** | **8.700 in = 220.98 mm** (GM Racing Ecotec race block P/N 88958630; Gen I block, prepped from production) | GM Racing "ECOTEC Racing Engine Handbook" (2002-season race engine), attachment at https://www.dfkitcar.com/forum/attachments/ecotec-engine-handbook-pdf.20794/ | c. 2003 | primary (Gen I race block) |
| Deck-height cross-check | 145.5 + 43.0 + 30.85 = 219.35 mm to the crown. Adding the listed 1.15 mm deck clearance gives **≈220.5 mm**, consistent with 220.98 mm. A search excerpt also gave a Z22SE block height of 221 mm (unverified). | derived | — | derived |
| Main-bearing girdle | lost-foam cast aluminum girdle with integral main caps, torque-to-yield fasteners | GM "Get the most from the Ecotec 2.0L LSJ" book (GM ©2006), attachment at https://dfkitcar.com/forum/attachments/ecotec_2-0l_lsj_chap_1-pdf.29471/ | 2006 | primary |
| Liners | pressed-in cast-iron liners; vendor advises against boring the LNF because it weakens the sleeves | GM LSJ book; ZZP Wiseco LNF page, https://zzperformance.com/ecotec/wiseco-forged-lnf-pistons | 2006 / n/a | primary / secondary |
| Stock rod mass, for reference | LSJ stock rod 640 g; LDK 580 g (vendor statement) | ZZP, https://zzperformance.com/products/ecotec-4340-connecting-rods | n/a | secondary |

**Bore spacing**
- **96 mm** is quoted only by forum posters ("same as Nissan KA, 96 mm"), per search excerpts. No GM source was found. **Anecdotal; verify against the service manual or measure a block.**
- Curiosity, not evidence: GM's 2006 LSJ book misprints the LSJ bore as "3.780 in (96 mm)".

### 1.4 Head and valvetrain

| Item | Value | Source | Date | Conf. |
|---|---|---|---|---|
| Valve head diameter, intake / exhaust | **35.1 / 30.1 mm** (±0.15) | Saab WIS B207 valve gear, https://saabwisonline.com/9-3-9440/2008/2-engine/4-cyl-petrol-e85/basic-engine/technical-data/valve-gear | MY2008 | primary (Gen I 2.0T head) |
| Valve stem Ø, intake / exhaust | 5.9625 / 5.953 mm | Saab WIS B207 | MY2008 | primary (sibling) |
| Valve overall length, intake / exhaust | 102.27 / 100.96 mm | Saab WIS B207 | MY2008 | primary (sibling) |
| Valve seat angle | 45°20′ | Saab WIS B207 | MY2008 | primary (sibling) |
| Intake / exhaust, cross-check | GM LSJ book: "35.1 mm intake and 28 mm exhaust". Aftermarket oversizes are Ferrea intake 36.1 (+1 mm) and Supertech exhaust 30.60 (+0.5 mm), implying stock 35.1 / 30.1. **CONFLICT on the exhaust**: GM book 28 vs Saab and aftermarket 30.1. Prefer 30.1. | GM LSJ book (2006); maperformance listings | 2006 / n/a | mixed |
| LNF-specific valve sizes | **Not found.** The LNF head is unique (DI). Assume Gen I sizes as a placeholder. | — | — | — |
| Cylinder head height | **129.0 mm** (Saab B207 Gen I 2.0T head). **The LNF head is different; not confirmed.** | Saab WIS B207 cylinder block page, https://saabwisonline.com/9-3-9440/2008/2-engine/4-cyl-petrol-e85/basic-engine/technical-data/cylinder-block | MY2008 | primary (sibling) |
| Cam journals | 6 per camshaft, Ø 26.935–26.960 mm | Saab WIS B207 camshafts, https://saabwisonline.com/9-3-9440/2008/2-engine/4-cyl-petrol-e85/basic-engine/technical-data/camshafts | MY2008 | primary (sibling) |
| **LNF camshafts** | Intake P/N 12589335: cam lift 6.111 mm, valve lift 10.30 mm, duration 203.6° @ 1 mm, timing 126. Exhaust P/N 12589340: cam lift 6.106 mm, valve lift 10.30 mm, duration 194.0° @ 1 mm, timing −120. The ratio implies a roller-finger-follower rocker ratio of about 1.69 (derived). | GM "ECOtec Camshaft Info Sheet", https://www.crateenginedepot.com/pdfs/ecs.pdf | Nov 2006 | primary |
| Valve springs | the same across all Ecotec variants; B207 free length 42.80 mm | GM cam sheet; Saab WIS | 2006 / 2008 | primary |
| Tappet (HLA) | Ø 11.993 mm | Saab WIS B207 | MY2008 | primary (sibling) |
| Valve angles (included or per side) | **Not found** in any web source. | — | — | — |
| Cam-centre distance | **Not found.** | — | — | — |

### 1.5 Fuel system figures (context)

| Item | Value | Source | Date | Conf. |
|---|---|---|---|---|
| HPFP | cam-driven, off the **intake** camshaft at the **#6 (rear) intake cam cap** | GM bulletin #09-06-01-014 (copy at https://dfkitcar.com/forum/attachments/09-06-01-014-oil-leak-by-high-pressure-fuel-pump-pdf.24210/); PIP4739A, https://static.nhtsa.gov/odi/tsbs/2016/MC-10078758-7690.pdf | 2009-12-03 / 2016-04-07 | primary |
| Rail pressure | up to 2,250 psi (155 bar); about 752 psi (50 bar) at idle; returnless | GM press kit 2006 | 2006-01-01 | primary |
| Rail pressure, conflict | Wikipedia: 450 psi at idle, 2,250 psi at WOT | Wikipedia | accessed 2026-12-06 | secondary |

---

## 2. Turbocharger system

| Item | Value | Source | Date | Conf. |
|---|---|---|---|---|
| Type | "dual-scroll" / "twin-scroll" turbo, lightweight turbine, air-to-air intercooler, up to about 20 psi (1.38 bar) | GM press kit, http://www.autoinfo.jp/release/060101_Solstice_GXP.pdf | 2006-01-01 | primary |
| Maker / frame | BorgWarner (KKK) **K04**. Listing designation "K04-2277DCB437.98GGAXX". BW P/N 53049880059 (≡ 53049700059; alternates 53049880184, 53049880200, 53049880352). GM OE numbers include 12598713, 12618667, 12629924, 12634179, 12643932, 12652494, 12654962, 12658317. Turbine housing 53041009078; actuator 58351104004; water-cooled CHRA. | turboturbos.com listing, https://turboturbos.com/products/53049880059 | n/a | secondary. The listing also wrongly calls it "VTG" and serves several engines; treat the numbers as leads. |
| Stock compressor wheel | 43.20 mm (vendor's comparison for a 47.09 mm upgrade wheel) | turbokits.com / WerksRacing listing via search, https://www.turbokits.com/2007-2010-lnf-2-0t-big-wheel-k04-wr-1-new-turbo-upgrade.html | n/a | secondary |
| **Turbine housing integrated with manifold?** | **No.** GM lists "Exhaust manifolds: cast stainless steel" as a separate item. Owners describe the stock manifold flange as "round with a divider in the middle for the dual-scroll turbo" and say the stock K04 needs the stock manifold. Cobalt and Kappa manifolds are reportedly the same, but turbo mounting height may differ. | GM spec sheet 2006; cobaltss.net thread https://www.cobaltss.net/forums/2-0l-lnf-performance-tech-153/does-stock-turbo-manifold-197766/ ; solsticeforum https://www.solsticeforum.com/threads/lnf-different-exhaust-manifolds.113618/ | 2006 / n/r | primary + anecdotal |
| Wastegate | **Internal** wastegate with a **pneumatic (boost-pressure) actuator**. An ECM-controlled **wastegate (boost-control) solenoid valve is mounted on the underside of the compressor housing**. Its nipple can crack and set P0299/P0101. GM service lists a separate "Turbocharger Wastegate Actuator Replacement" procedure; actuator kit GM 12657023. Forum reports a TSB on actuator-rod adjustment nuts loosening. | PIP4520 (GM, 2008-11-04) reproduced at https://www.chevycobaltforum.com/threads/tsb-lnf-wastegate-actuator.586 (post 2009-07-28); GM 12657023 listing, https://gmpartsgiant.com/parts/gm-actuator-kit-12657023.html | 2008-11-04 | primary (via secondary copy) |
| **Bypass (recirculation) valve** | **Vacuum-operated** compressor bypass valve that returns charge air to the compressor inlet. It is switched by an ECM **"charge air bypass valve solenoid" (GM 12633355) mounted on the intake manifold**; there is a GM "bypass valve vacuum source" tube (12599819). GM text for **front-wheel-drive** LNF cars mentions a supplemental vacuum tank with an integral check valve; it is not stated for Kappa. **Not an electric (Pierburg-type) valve** as far as the sources show. | chevyhhr.net bulletin excerpt (search excerpt); ZZP solenoid page, https://zzperformance.com/products/lnf-ldk-lhu-vacuum-switch-solenoid ; gmpartsdirect 12633355 (2007-10 Solstice 2.0L fitment) | n/r | secondary / anecdotal. Confirm in the service manual. |
| Boost, other figures | Wikipedia: max 20 psi stock. The GMPP Turbo Upgrade Kit (Dec 2008) raised boost 18→21 psi and output to 290 hp / up to 340 lb-ft. A 2008 Red Line road test saw the gauge read 19 psi. autozine says "max 1.2 bar" (**conflict**). | Wikipedia; Grassroots Motorsports, https://grassrootsmotorsports.com/new-cars/2008-saturn-sky ; autozine (2006-09-21), https://autozine.org/Archive/GM/old/Solstice.html | various | secondary |
| Pressure and flow sensors | **MAP** sensor on the intake manifold. **TMAP** (boost pressure and charge temperature) on the "inlet air duct" between the intercooler and the throttle body (Solstice/Sky wire colours: tan, light blue, gray, purple). GMPP kit replaces both. | GMPP "Solstice, Sky, Cobalt and HHR LNF Turbo Upgrade Kit 19212670", instruction 19212711 rev 29-Jul-09 (first issued 15-Sep-08), https://www.crateenginedepot.com/pdfs/19212670_instructions.pdf | 2009-07-29 | primary |
| MAF | in the airbox outlet tube, pre-turbo, on the passenger side; held by two screws to the air-filter housing just before the clamp of the hose to the turbo | solsticeforum excerpts (threads "Name That Sensor", https://solsticeforum.com/forum/f43/name-sensor-58586 ; "turbo chirping", https://www.solsticeforum.com/threads/turbo-chirping.146289/) | n/r | anecdotal |
| Electric brake vacuum pump | Some 2008 Solstice/Sky LNF cars have an "electronic vacuum pump for brake-assist", with separate GMPP calibrations | GMPP 19212711 calibration table | 2009-07-29 | primary |

---

## 3. Kappa (Sky Red Line / Solstice GXP) installation layout

Coordinate convention: driver = left (LHD US car); front = toward the bumper.

### 3.1 Engine orientation (CONFIRMED)

- **Longitudinal engine; mostly behind the front axle.** GM calls the layout "front-mid-engined". The Kappa frame uses two hydroformed steel side rails welded to a boxed transmission tunnel. Source: autozine.org, https://autozine.org/Archive/GM/old/Solstice.html (Solstice review 2005-09-29; GXP section 2006-09-21). GM's 2006 GXP spec sheet says "welded galvanized steel enclosed central tunnel and hydroformed tube". *Secondary / primary.*
- **Intake on the driver side; turbo and exhaust on the passenger side.** An owner states it outright: "On the LNF, the turbo/exhaust is on the passenger side and the intake is on the drivers." Another owner adds that the firewall, ECM, wiring and airflow were designed around "hot on the passenger side". A turbo-bolt installer removed the **passenger** fender liner. Sources: solsticeforum "07 GXP – EFR 6758 Build Complete!", https://www.solsticeforum.com/threads/07-gxp-efr-6758-build-complete.71327/ ; "Another FP 68HTA Turbo Install", https://www.solsticeforum.com/threads/another-fp-68hta-turbo-install.69649/ . *Anecdotal, but consistent with the next three points.*
- **GM owner's manual illustration** (2007 Saturn Sky owner's manual p. 244, "When you open the hood on the 2.0L L4 engine", legend on p. 245; image https://manualsdir.com/manuals/147413/244/background.png ; page https://www.manualsdir.com/manuals/147413/saturn-2007-sky.html?page=244 ; MY2007 manual, 2006 print). *Primary.*
  - The drawing is viewed from the cowl looking forward. The same view for the 2.4L (p. 242) carries a forward arrow pointing to the top of the image.
  - The large turbo inlet and charge hoses with clamps are drawn on the **passenger** side of the "ECOTEC" engine cover.
  - The brake master cylinder (driver-side cowl) sits on the opposite side, which fixes left and right.
- **Head-end hardware agrees.**
  - HPFP: on the intake camshaft at the #6 rear cap (GM bulletin). Owners place it "on the drivers side close to the fire wall".
  - Cam position sensors: the intake CMP is on the driver side and the exhaust CMP on the right, both at the rear of the head near the firewall.
  - Water pump (Ecotec: exhaust side, front): owners place it on the passenger side, "just northwest of the turbo".
- **Derived consistency check.** In FWD Cobalt/HHR the Ecotec has its timing end on the passenger side and the intake manifold facing forward. Rotating that engine 90° so the timing end faces forward puts the intake on the left and the exhaust on the right, which matches everything above.

### 3.2 Underhood items from GM's 2.0L illustration (primary)

Source: 2007 Saturn Sky owner's manual, pp. 244–245 (manualsdir mirror). The positions are read from the drawing.

| Callout | Item | Position in bay |
|---|---|---|
| A | Windshield washer reservoir | driver-side rear corner, next to the cowl |
| B | **Coolant surge tank** and pressure cap | driver side, rear, outboard of the engine. The coolant level sensor is in the tank bottom (forum). |
| C | Brake (and clutch) master cylinder reservoir | driver-side cowl |
| D | **Engine oil dipstick** (yellow loop) | driver (intake) side of the engine, rear half |
| E | **Engine air cleaner / filter box** | ahead of the engine, front centre of the bay, behind the radiator support |
| F | **Engine oil fill cap** | on top of the cam cover at the rear (firewall) end |
| G | Power steering reservoir | passenger side, beside the turbo plumbing |
| H | Remote negative (−) ground | passenger side, rear (out of view) |
| I | **Battery** | **passenger side, rear, below or behind the fuse block (out of view)** |
| J | Remote positive (+) jump terminal | on the underhood fuse block, under a red cover |
| K | **Underhood fuse block** | passenger-side rear corner, next to the cowl |

### 3.3 Charge-air path (anecdotal, consistent with the GM drawing)

- **Intercooler**: air-to-air (GM). It sits **behind the front bumper cover, below the federally mandated front impact beam and directly above a plastic skid plate**, low in the nose. It is bracketed to the car with two screws per side. Removal: front fascia, lower air dam and horn come off, then the core comes out downward with a jack.
  - A small **bottom drain pipe** was added partway through the first model year to collect PCV oil.
  - Stock intercooler pipes are a little under 2.5 in OD.
  - The outlet pipe is close to a radiator-side bracket and an offset crash-beam brace on the driver side.
  - Sources: solsticeforum "INTERCOOLER REPLACEMENT WITH AFTERMARKET…", https://www.solsticeforum.com/threads/intercooler-replacement-with-aftermarket-rpm-motorsports-hann-etc.167046/ ; "Any Way to Better Protect Intercooler?", https://www.solsticeforum.com/threads/any-way-to-better-protect-intercooler.141498/ ; "Dejon Intercooler pipes", https://www.solsticeforum.com/threads/dejon-intercooler-pipes.165831/ ; "GXP intercooler pictures", https://www.solsticeforum.com/forum/f43/gxp-intercooler-pictures-27574/ .
- **Routing**, as an owner traced it:
  1. "great big air box up front"
  2. → tube "around the engine and over to passenger-side turbo intake" (the MAF is in this tube at the airbox outlet)
  3. → compressor outlet "goes to the front and then down to the intercooler"
  4. → the intercooler outlet is on the **driver's** side, and the air goes "back to the motor intake".
  - Source: the same intercooler-replacement thread (above).
- **Driver-side cold pipe to the throttle body.** An aluminium hard pipe runs from the intercooler outlet to a large black rubber **"throttle body elbow"**. The TMAP sits on the cool-side charge tube "coming off the intercooler on the driver's side".
  - The elbow "pops off" when pushed **down**, so it meets the throttle body from below.
  - Removing the elbow and the hard pipe gives access to the starter's top bolt and the crank sensor. Both are at the rear of the block on the driver side.
  - **Derived**: the throttle body is on the driver side, low, toward the **rear** of the LNF intake manifold, and the hard pipe runs rearward along the driver side. This matches the tube drawn along the driver side of the engine in GM's illustration. **Confirm with the service manual.**
  - Sources: solsticeforum "Did your starter just fail?…", https://www.solsticeforum.com/threads/did-your-starter-just-fail-look-in-here-before-you-buy-a-new-one.70538/ (≈2010 per search excerpt); "Replacing crankshaft sensor", https://www.solsticeforum.com/threads/replacing-crankshaft-sensor.169291/ ; "MAP and TEMP sensors for GXP", https://www.solsticeforum.com/threads/map-and-temp-sensors-for-gxp.65452/ .
- **Recirculation**: the bypass valve dumps charge pressure back into the compressor inlet. Owners note there is no atmospheric blow-off valve. Source: solsticeforum "Synapse B.O.V.???", https://www.solsticeforum.com/threads/synapse-b-o-v.130297/ . *Anecdotal.*

### 3.4 Modules and electrical

| Item | Position | Source | Conf. |
|---|---|---|---|
| **ECM** | driver side of the engine bay, rear corner by the firewall/cowl, behind the washer-fluid reservoir. The TCM is beside it. Each is held by a single 10 mm bolt and slides in and out. | solsticeforum "ECM location", http://www.solsticeforum.com/forum/f64/ecm-location-62372/ ; "Help me find the TCM and ECM", https://www.solsticeforum.com/threads/help-me-find-the-tcm-and-ecm.164515/ ; "How To Remove The Ecu", https://www.solsticeforum.com/threads/how-to-remove-the-ecu.52550/ | anecdotal (consistent with each other) |
| Underhood fuse block | passenger-side rear corner (GM K), red flip-top cover with remote + terminal | GM owner's manual p. 245; forum "Jump Start Procedures", https://www.solsticeforum.com/threads/jump-start-procedures.3564/ | primary |
| Body control module | behind the glovebox (passenger side), reached through a large firewall grommet behind the battery, under the engine-bay fuse box | solsticeforum "Running a wire from the engine compartment through the firewall", https://www.solsticeforum.com/threads/running-a-wire-from-the-engine-compartment-through-the-firewall.165663/ | anecdotal |
| Positive battery cable path | one owner: "runs down the passenger side of the car to the front of the engine then across the front of the engine above the pulleys" and down to the starter on the driver side | solsticeforum "Positive Battery Cable Replacement", https://www.solsticeforum.com/threads/positive-battery-cable-replacement.151746/ | anecdotal |

### 3.5 Accessory drive, starter, sensors, oil service

| Item | Position | Source | Conf. |
|---|---|---|---|
| **Generator (alternator)** | front, **driver** side (Ecotec direct-mount accessories are on the intake side) | solsticeforum "Bigger better battery cables?", https://www.solsticeforum.com/threads/bigger-better-battery-cables.62171/ ; GM press kit ("direct-mount accessories") | anecdotal / primary |
| **A/C compressor** | bolted to the block below the generator. It shares the heavier 5-rib belt with the generator, and the generator must come off to remove it → **driver** side, low (derived) | solsticeforum "AC Clutch/Compressor Replacement", https://www.solsticeforum.com/threads/ac-clutch-compressor-replacement.75243/ ; "AC Compressor replace on a budget", https://www.solsticeforum.com/threads/ac-compressor-replace-on-a-budget.142817/ | anecdotal + derived |
| Power steering pump | front of the engine, **passenger** side, on its own small 3-rib belt, Solstice-specific bracket | solsticeforum "Serpentine belt change procedure", https://www.solsticeforum.com/threads/serpentine-belt-change-procedure-how-to.97682/ | anecdotal |
| Water pump / thermostat | Water pump on the passenger side at the front, chain-driven per the Ecotec design. A "water transport pipe" runs along the **right** side of the block to the thermostat housing at the **rear** of the engine, tucked against the firewall. The turbo coolant feed comes from the thermostat housing. | skyroadster "Coolant Flow Path for Redline LNF Engine", https://www.skyroadster.com/threads/coolant-flow-path-for-redline-lnf-engine.42310/ ; solsticeforum "Coolant Flow Path for GXP LNF Engine", https://www.solsticeforum.com/forum/f59/coolant-flow-path-gxp-lnf-engine-74791/ | anecdotal |
| **Starter** | driver side, at the bellhousing, below the intake manifold. The GM service manual says to remove the intake manifold to reach the top 15 mm bolt. The bottom bolt is reached from below. | solsticeforum "Did your starter just fail?…" (above); "Anybody Had To Replace Starter?", https://solsticeforum.com/forum/f11/anybody-had-replace-starter-70116 | anecdotal (quoting the GM service manual) |
| Crank position sensor | under the oil-filter housing, above the starter (driver side, rear) | solsticeforum "Camshaft Position Sensor Location", http://www.solsticeforum.com/forum/f12/camshaft-position-sensor-location-87426/ ; "Replacing crankshaft sensor" (above) | anecdotal |
| **Cam position sensors** | rear face of the head, "real close to the firewall", one at each rear corner: intake CMP on the driver side, exhaust CMP on the passenger side | same threads; "2008 GXP Camshaft Position Sensor", https://www.solsticeforum.com/threads/2008-gxp-camshaft-position-sensor.142369/ | anecdotal |
| Cam phaser (VVT) solenoids | top of the engine toward the **front** | same | anecdotal |
| **HPFP** | driver side, rear of the head, just outside the engine cover, under the cowl. Access needs the wiper arms and cowl panel off. A shield or insulator covers it. | GM bulletin (#6 intake cam cap); skyroadster "How to replace HPFP", https://www.skyroadster.com/forums/f24/how-replace-hpfp-51866/ ; solsticeforum "Replacement of my High Pressure Fuel Pump (HPFP)", https://www.solsticeforum.com/threads/replacement-of-my-high-pressure-fuel-pump-hpfp.141657/ | primary + anecdotal |
| **Oil filter** | cartridge in the Ecotec cast-in housing (GM: "eliminates the need to crawl under the vehicle"). In the Kappa it is reached **from the top, driver side, toward the rear of the engine near the firewall**. Use a 1-1/4 in (32 mm) low-profile socket and a wobble extension. Drain plug (15 mm) is underneath. | GM press kit 2006; solsticeforum "Where the heck is the oil filter for GXP?", http://www.solsticeforum.com/forum/f59/where-heck-oil-filter-gxp-26665/ ; "Oil Filter Change with Pictures", https://www.solsticeforum.com/threads/oil-filter-change-with-pictures.38288/ | primary + anecdotal |
| Dipstick / oil fill | dipstick on the driver side of the engine; fill cap on the rear of the cam cover (GM D and F) | GM owner's manual pp. 244–245 | primary (drawing) |

### 3.6 Battery (premise correction)

- GM's 2007 Sky owner's manual:
  - The 2.0L engine-compartment overview shows callout **I "Battery" (out of view)** in the passenger-side rear corner, beside the underhood fuse block.
  - The battery section (p. 271) refers the reader to the **Engine Compartment Overview** for the battery's location. It does not mention the trunk.
  - Jump starting uses remote +/− terminals: "you will not need to access your battery".
  - Sources: https://www.manualsdir.com/manuals/147413/saturn-2007-sky.html?page=245 and ?page=271 . *Primary.*
- GM service-manual removal procedure, as quoted by owners: remove the passenger front wheelhouse liner, then the front fender rear bracket, then the hold-down. Do not tip the battery more than 40°. Sources: solsticeforum "Battery Replacement Procedures", https://www.solsticeforum.com/threads/battery-replacement-procedures.3539/ ; "Official Battery Removal Procedure with VIDEO", https://www.solsticeforum.com/threads/official-battery-removal-procedure-with-video.65269/ . *Anecdotal, quoting GM.*
- Owners who "relocated the battery to the trunk" were doing an **aftermarket** move: https://www.solsticeforum.com/threads/battery-relocated-to-the-trunk.31583/ .

### 3.7 Context ghosts (chassis)

- The front shock or spring towers are drawn **ahead of** the engine in GM's illustration. This is consistent with a front-mid engine.
- Front suspension is short/long-arm (SLA); rear is independent SLA (GM 2006 spec sheet).
- Frame: two hydroformed side rails plus an enclosed central tunnel (sources in 3.1).

---

## 4. 2008 Saturn Sky Red Line specification

Primary source: Saturn.com "SKY" print-pricing/spec pages, printed 2008-04-20, copy at https://allcarcentral.com/Saturn_pdf/saturn_Sky_2008_specs.pdf . Corroborated by the 2008 Saturn Sky brochure, copy at https://xr793.com/wp-content/uploads/2021/12/2008-Saturn-Sky.pdf . *Primary.*

### Engine

| Item | 2008 Sky Red Line | Conflicts |
|---|---|---|
| Engine description | 2.0L DOHC 16V turbocharged, intercooled, DI; aluminum block; twin balance shafts; VVT on intake and exhaust | — |
| Power | 260 hp @ 5,300 rpm (194 kW) | — |
| Torque | 260 lb-ft @ 2,500–5,200 rpm (352 N·m) | GM 2006 press: 260 lb-ft @ 2,000–5,300. Wikipedia: 2,500–5,250 |
| Max rpm (fuel cut-off) | **6,200** | GM Powertrain 2006 and Cars.com: **6,300** |
| Bore × stroke / CR | 86 × 86 mm / 9.2:1 | — |
| Boost | up to ≈20 psi (1.38 bar), from the GM 2006 press kit | see section 2 |
| Fuel | 87 octane allowed, premium recommended | — |
| Transmission | 5-speed manual standard; 5-speed automatic optional | — |

**5-speed automatic ratios** (GM 2006 GXP spec sheet): 3.42 / 2.21 / 1.60 / 1.00 / 0.75, reverse 3.02, final drive 3.73.

### Vehicle

| Item | 2008 Sky Red Line | Conflicts |
|---|---|---|
| Wheelbase | 95.1 in (2,415 mm) | — |
| Length | 161.1 in (4,092 mm) | Solstice GXP: 157.2 in / 3,992 mm |
| Width | 71.4 in (1,814 mm) | — |
| Height | 50.1 in (1,273 mm) | — |
| Front track | 60.7 in (1,542 mm) | GM 2006 GXP sheet: 1,543 mm |
| Rear track | 61.4 in (1,560 mm) | GM 2006 GXP sheet: 61.5 in / 1,561 mm |
| Curb weight, manual / auto | 3,036 / 3,038 lb | — |
| Weight distribution (F/R) | **53/47** | base Sky 52/48. autozine: GXP/Red Line 54:46 |
| Fuel tank | 13 gal | — |
| Front stabilizer bar | 33.3 mm hollow | — |
| Rear stabilizer bar | 25.4 mm hollow | — |
| Brakes | 11.7 in vented front / 10.9 in solid rear | — |
| Tyres | P245/45R18 | — |
| Steering | 16.4:1, 2.7 turns lock to lock | — |

GM GXP spec sheet referred to above: http://www.autoinfo.jp/release/060101_Solstice_GXP.pdf (2006-01-01).

---

## 5. Reported issues on LNF Kappa cars

### 5.1 P0652 together with P0343 and/or P0368; harness chafe

- **Code meanings** (GM descriptors as reproduced on forums):
  - P0652: 5 V Reference 2 circuit low voltage
  - P0343: intake CMP sensor circuit high voltage
  - P0368: exhaust CMP sensor circuit high voltage
  - Sources: chevyhhr.net "List of Diagnostic Trouble Codes for 2008-2010 HHR", https://www.chevyhhr.net/forums/problems-service-repairs-42/list-diagnostic-trouble-codes-2008-2010-hhr-14259/ ; cobaltss.net "Cobalt/G5 master DTC list", https://www.cobaltss.net/forums/problems-service-maintenance-69/cobalt-g5-master-dtc-list-221411/ . *Secondary/anecdotal.*
- **Shared reference bus.** A GM-style DTC table on the Cobalt forum maps **5 V reference 2 to APP sensor 1, the intake and exhaust CMP sensors, and (in some tables) the fuel rail pressure sensor**. A Solstice thread notes that "those sensors that are throwing the codes are all attached to the same 5V reference bus".
  - **Derived**: one short to ground on 5 V ref 2 would set P0652 together with both CMP "high" codes.
  - Both CMP sensors and the HPFP sit together at the rear of the head under the cowl (section 3.5). That puts the harness run at the rear of the head near the HPFP as a plausible chafe point. **This is inference; no GM document tying the three codes to chafe at the HPFP was found.**
  - Sources: solsticeforum "DTC Codes P0652 & P2128", https://www.solsticeforum.com/threads/dtc-codes-p0652-p2128.168817/ (2007 GXP); "Camshaft position Sensor ??", https://www.solsticeforum.com/threads/camshaft-position-sensor.158929/ . *Anecdotal.*
- **Owner reports of harness damage** (anecdotal):
  - Main harness "rubbing on a pully" caused a cascade of codes; a torn wire explained an intermittent fault. Source: "Error P0368", https://www.solsticeforum.com/threads/error-p0368.44874/ .
  - GXP injector harness rubbing on the block caused a misfire; fixed by sleeving it with split 1 in hose. Source: "Once again that misfire code", https://www.solsticeforum.com/threads/once-again-that-misfire-code.77601/ .
  - A weak battery or jump-starting can also set P0652.
- **GM bulletins found:**
  - **PIP4469D**: 2009 Saturn Sky / Pontiac Solstice / Chevrolet HHR. P0011 and/or P0014 (cam position system performance); the technician may have replaced the ECM with no change. Component listed as "Electrical System: Wiring". Dated 2009-08-01, updated 2010-07-26. NHTSA copy not posted. Source: https://m.carcomplaints.com/Saturn/Sky/2009/tsbs/tsb-pip-4469d.shtml . *Secondary listing of a primary document.*
  - **18-NA-307** (April 2023, 2015-22 Colorado/Canyon 2.5L LCV, a later Ecotec): engine harness chafing on the edge of the camshaft cover or cylinder head sets CMP codes (P0014/P0365/P0366) and a 5 V reference code (P06A3). Fix: tape the harness with PET tape and tie-strap it away. Source: https://static.nhtsa.gov/odi/tsbs/2023/MC-10235583-0001.pdf . *Primary, but a different vehicle and engine. It is an analogy only.*
  - No Kappa-specific GM bulletin for P0652 + P0343/P0368 was found.

### 5.2 Oil leak at the HPFP (GM, primary)

- **#09-06-01-014**, "Oil Leak by High Pressure Fuel Pump (Reseal Camshaft Cap)", 2009-12-03.
  - Applies to 2007-09 Cobalt SS, HHR SS, Solstice GXP, **SKY Redline**, 2008-09 Opel GT and 2008 Daewoo G2X, all with LNF.
  - Fix: reseal the **#6 intake camshaft rear cap**.
  - Parts: new HPFP O-ring 12600313, pump-to-head gasket 12595951, HP fuel pipe 12615401, cam cover gasket 12609291. Labour time 2.6 h.
  - Source: https://dfkitcar.com/forum/attachments/09-06-01-014-oil-leak-by-high-pressure-fuel-pump-pdf.24210/
- **PIP4739A**, 2016-04-07: the same condition for 2007-10 Solstice GXP / Sky Redline. Source: https://static.nhtsa.gov/odi/tsbs/2016/MC-10078758-7690.pdf

### 5.3 C0561 on these cars

- C0561 is an EBCM code, "System Disabled Information Stored". It is a **secondary** code. The EBCM disables traction/stability control when the ECM reports it cannot support torque reduction (engine DTCs, misfires, ETC/5 V-reference faults, low voltage). The driver sees "Service Stability/Traction".
- Owners say to fix the other codes first.
- Sources:
  - solsticeforum "Not Sure What this code is", https://www.solsticeforum.com/threads/not-sure-what-this-code-is.32416/
  - "BCM replacement + programming = success!", https://www.solsticeforum.com/threads/bcm-replacement-programming-success.161837/
  - skyroadster "Co561 code", https://www.skyroadster.com/threads/co561-code.101795/
  - chevyhhr "Codes P0011 and C0561", https://www.chevyhhr.net/forums/problems-service-repairs-42/codes-p0011-c0561-32841/
  - GM bulletin confirming that C0561 in the EBCM produces the "Service Stability" message on another vehicle: https://static.nhtsa.gov/odi/tsbs/2012/MC-10112526-9999.pdf (primary, different vehicle)
- *Anecdotal for Kappa.*

### 5.4 Other LNF Kappa issues seen

- **PIP4520** (2008-11-04): low boost and/or P0299/P0101 from a cracked wastegate-solenoid nipple on the underside of the compressor housing. Replace the solenoid, not the turbo. Applies to 2007-09 Solstice GXP / Sky Redline. Source: https://www.chevycobaltforum.com/threads/tsb-lnf-wastegate-actuator.586 . *Primary via secondary copy.*
- **PIP5285** (2015): no Stage-1 turbo upgrade kit for 2010 Solstice GXP / Sky Redline. Source: https://static.nhtsa.gov/odi/tsbs/2015/MC-10114473-9999.pdf . *Primary; listed in search results, not opened.*

---

## 6. Gaps and next steps for the service-manual team

- **Not found on the web**:
  - LNF overall L/W/H
  - authoritative bore spacing (only a forum figure of 96 mm)
  - LNF-specific head height
  - LNF valve sizes and valve angles
  - cam-centre distance
  - exact LNF throttle-body orientation
  - generator and A/C compressor exact heights
- **Please confirm from the service manual**:
  - throttle body at the rear, driver side, low (section 3.3)
  - generator and A/C on the driver side
  - 5 V ref 2 sensor list for the LNF Kappa (APP1, CMP intake, CMP exhaust, FRP?)
  - battery location (expect passenger-side rear of the engine bay)
- **Recommended modelling values**:

| Item | Value | Basis |
|---|---|---|
| Rod length | 145.5 mm | Saab WIS B207 |
| Deck height | 221.0 mm | GM Racing handbook |
| Compression height | 30.85 mm | Wiseco LNF replica |
| Pin diameter | 23 mm | Saab WIS / GM LSJ book |
| Valve heads, intake / exhaust | 35.1 / 30.1 mm | Saab WIS B207 (Gen I head) |
| Valve lift | 10.3 mm | GM cam sheet (LNF) |
| Head deck-to-cam-cover base | about 129 mm | Saab WIS B207 (Gen I head) |
| Bore spacing | 96 mm, **flagged**, until the service manual or a measurement confirms it | forum only |
