# ECM and inline connector pinouts: 2008 Saturn Sky Red Line (LNF)

Source: Operation CHARM (GM service information), Repair and Diagnosis tree. Machine-readable data: `pinouts_ecm_inline.json`, with one object per pin row, the source URL and image ids for each table, part info, and a face-view description.
All values were read by eye from zoomed page images. No cell was unreadable, so none is marked "unverified".

## Connectors transcribed

| id | Title (as printed) | Tag | Rows | Source page |
|---|---|---|---|---|
| ECM-X1 | Engine Control Module (ECM) X1 (LNF) | LNF | 78 (covers pins 1-96) | Component Connector End Views / Powertrain Management, images 1525901639, 1525918233, 1525935067 |
| ECM-X2 | Engine Control Module (ECM) X2 (LNF) | LNF | 52 (covers pins 1-58) | same page, images 1525941034, 1525957463 |
| X100 | X100 Engine Harness to the Instrument Panel Body Harness | rows tagged LNF/LE5/MA5/M82 | 36 | Connectors By Number/X100 - X199/X100 |
| X101 | X101 Engine Harness to Transmission Harness (M82) | M82 = automatic (applies to our 5L40-E) | 20 | .../X101 |
| X120 | X120 Instrument Panel Body Harness to the Forward Lamp Harness | rows tagged LNF/JL9 | 16 | .../X120 |
| X122 | X122 Forward Lamp Harness to the Outside Air Temperature Sensor Harness (SKY) | SKY | 2 | .../X122 |
| X160 | X160 Engine Harness to the Fuel Injector Jumper Harness (LE5) | LE5 only. Not on our car; included because it was requested | 8 | .../X160 |
| X162 | X162 Engine Harness to the Fuel Injector Jumper Harness (LNF) | LNF | 12 | .../X162 |
| X207 | X207 Instrument Panel Body Harness to the Console Harness (M82) | M82 (PRNDL, shift lock) | 11 | X200 - X299/X207 |
| X400 | X400 Instrument Panel Body Harness to the Rear Lamp Harness | carries circuits 24 and 20, which also appear on ECM X2-18 and X2-52 | 4 | X400 - X499/X400 |
| X401 | X401 Instrument Panel Body Harness to Digital Radio Receiver (U2K) | U2K. Included only because it carries LS GMLAN serial data | 8 | .../X401 |
| X406 | X406 Instrument Panel Body Harness to Chassis Harness | fuel pump, fuel level, FTP and EVAP vent | 8 | .../X406 |
| X408 | X408 Chassis Harness to Instrument Panel Body Harness | rear wheel speed sensors (JL9), rear lamps | 8 | .../X408 |

The "Multiple Junction Connector/" pages are exact duplicates of the "Connectors By Number/" pages (same images).
The following were screened out as non-engine: X102, X103, X110, X111, X208, X216, X218, X316, X317, X405, X407, X500, X501, X505 and X600 (lamps, SIR, HVAC, seats, doors).

## How the inline tables are laid out

Every inline page has two face drawings, two "Connector Part Information" blocks and a table with two column groups (Pin/Wire/Circuit/Function twice).
GM does not label which group belongs to which harness. The JSON keeps them as `left_table`/`right_table` and `halves.left`/`halves.right`.
In each pair the left half is the F (female) housing and the right half is the M (male) housing. The exceptions are X100, whose right half says only "40-Way GT 150, 280 Series Sealed", and X122, where both halves are printed "2-Way F".

## View convention

- No page in this manual says outright whether end views show the mating face or the wire side. Pages searched are listed in the JSON.
- The headings are only "Component Connector End Views" and "Inline Harness Connector End Views".
- From "Probing Electrical Connectors" (quoted in the JSON): front = "mating side (front)", back = "harness side (back)". The same page says not to backprobe "a sealed (Weather Pack(R)) connector, less than a 280 series Metri-Pack connector, a Micro-Pack connector, or a flat wire (dock and lock) connector". The ECM connectors are "Sealed" and most engine inline connectors are sealed.
- My inference, not stated by GM: the drawings show mating faces. They show seal rings, latches, and pin blades on the M halves, and each pair is drawn as left-right mirror images. To get a wire-side (backprobe) view, mirror the end view about its vertical axis.

## Surprises and discrepancies (recorded exactly as printed)

1. **X162 pin 8**: the engine side prints `1.0 D-BU` for circuit 4902. ECM X1-29 prints `1.0 D-BU/WH` for the same circuit. Both cells were checked at 3x zoom.
2. **X162 jumper side**: every injector wire on the jumper harness is `1.0 TN`, and 808, 598 and 2918 are all `0.5 GY`. Colors change across X162.
3. **X101**: the transmission side uses plain `GN`, `BU` and `RD` with no L-/D- prefix, and colors differ from the engine side on every used pin. Pin 2 (circuit 1786) is named "Ignition Lock Cylinder Control Actuator Signal", but ECM X2-17 calls circuit 1786 "Transmission Park/Neutral Signal 1".
4. **X100 B3 right**: the function text has a footnote marker "(1)". No footnote text appears on the page.
5. **X100 D4-D5** say "Not Available", not "Not Used". In the left drawing those two cavities are not drawn.
6. **X100 D1, D2**: each cavity has two option-dependent sub-rows (LNF + MA5 vs LE5 + MA5). Both are kept as separate pin objects.
7. **ECM X2 "Service:"** is printed with no value.
8. **ECM X2-48**: a `0.35 TN` wire is listed as "5-Volt Reference 3" (circuit 1274). X100 A3 matches it.
9. **Option tags on ECM X2**: MA5 (manual trans) on pins 40, 52 and 53; pin 37 is a manual clutch sensor with no tag; C60 on pins 11, 39 and 44. On an automatic, the MA5 entries likely do not apply.
10. **X400** is the only pair where the two halves are not drawn mirrored. Both show 1 at left and 4 at right, with the left housing's latch at the bottom.
11. **ECM X1 face**: only pins 1, 24, 73 and 96 are called out. The numbering of the two inner rows is not shown and is not asserted.
12. **Cross-check**: the X100, X406 and X162 circuits and colors match the ECM tables everywhere except item 1.
