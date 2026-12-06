# GM DTC list - 2008 Saturn Sky Red Line (2.0L turbo LNF)

Source: Operation CHARM (GM service information), "Diagnostic Trouble Code (DTC) List - Vehicle":
- P Code List: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/Diagnostic%20Trouble%20Code%20Descriptions/Diagnostic%20Trouble%20Code%20%28DTC%29%20List%20-%20Vehicle/P%20Code%20List/
- C Code List: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/Diagnostic%20Trouble%20Code%20Descriptions/Diagnostic%20Trouble%20Code%20%28DTC%29%20List%20-%20Vehicle/C%20Code%20List/ (U codes are on images shared by both pages; there is no separate U Code List page)

Images transcribed (`https://charm.li/images/DM16Q313/gm160/<id>/`): 15103427, 20073462, 20096623, 20116843, 20136117, 20155724, 20178147, 20203015, 20221218, 20242052, 20262759, 20286992, 20310745, 20335401, 20363224, 20385190, 15122688, 15147766, 14325595.
14325595 is on the C Code List page only; only its C rows (C0035-C0045) were taken. Its B rows are out of scope.

Data: `dtc_list.json`. Each entry has `code`, `descriptor`, `procedure_ref`, `engine` and `module` (the "Module That Sets the DTC" column), plus `image_id` and `chart_page_in_charm_tree`.
Text is kept exactly as printed, source typos included. A code whose cell is split by engine or module gets one entry per sub-row (`split_row: true`).

## Counts
- 358 entries for 348 unique codes: P 294, C 23, U 21, PPS manufacturer codes 10.
- Entries by engine: 2.0L 116, both 112, 2.4L 30, transmission 46, other 54.
- Unique codes that apply to the 2.0L (2.0L-only or both): 228. 2.0L-only: 113. 2.4L-only: 26.
- No cell was unreadable, so there are no "unverified" values in `codes`.

## Engine values
- `2.0L` / `2.4L`: the procedure_ref names only that engine. P0691 and P0692 say "(2.0)".
- `both`: the procedure_ref names both engines, or the code is set by the ECM and no engine is named (39 codes, `engine_basis` says which).
- `transmission`: set by the TCM, with no engine named.
- `other`: C codes (EBCM/BCM), U codes (network) and PPS codes.

## Findings to know
- **2.4L-only codes, to leave out for the LNF:** P0054, P0068, P0134, P0171, P0172, P0220, P0230, P0315, P0325, P0340, P0351, P0352, P0353, P0354, P0365, P0454, P0481, P0607, P060D, P1101, P1133, P2120, P2125, P2135, P2A00, P2A01.
- **Split rows:**
  - P0326, P0327 and P0328 each have a 2.0L descriptor ("Knock Sensor (KS) 1 ...") and a 2.4L one ("Knock Sensor (KS) ...").
  - P0562, P0563 and P0601-P0604 each have an ECM row and a TCM row.
  - P062F has an ECM (2.4L) row and a TCM row.
- **Descriptor wording may differ from generic SAE text.** Example: P0652 is "5-Volt Reference 2 Low Voltage", without "Circuit".
- **Source typos, kept as printed:**
  - P0343's descriptor reads "Circuit low voltage", the same as P0342.
  - P0815 and P0816 reference "P816".
  - The procedure_refs for P0133, P2195, P2196 and P2297 contain "2297" with no P.
  - P0606's second alternative has no engine label.
- **P0115** appears only as a TCM-set row, under the automatic-transmission procedure.
- **U0100** lists the TCM as the module that sets it. **U0101** lists the ECM. **U0073** lists the ECM, Radio and RCDLR.
- **C0561** ("System Disabled Information Stored") is set by the EBCM.
- **ECM codes with no engine named and no chart page in this vehicle's CHARM tree:** P1174, P1400, P1516, P1682. Their status for the LNF is uncertain.
- **2.4L-only in the list, but a chart page exists in this tree:** P0351-P0354.

## Gap in the list, and supplementary codes
The list images go straight from P0115 to P0133, so P0116-P0132 are missing from the list.
CHARM also has chart pages for codes that are not in the list. These 36 entries are kept separately in `supplementary_from_chart_pages`.
Each descriptor there is taken from the chart page's own "DTC Descriptors" text. Examples:
- P0116-P0119 (ECT)
- P0121-P0123 (TP sensor 1)
- P0128
- P0130-P0132
- P029D/P02A1/P02A5/P02A9 (injector leak)
- P0450, P0497, P0501, P0625, P1630, P1876, P2534, U0198, C0299, C0750-C0775, C1100 symptoms

How `engine` is set for these:
- `2.0L` only when the chart's procedure title matches a list procedure_ref that names the 2.0L engine. That is P0130-P0132 and P0605.
- P0120 matches the TCM procedure, so it is `transmission`.
- All other P codes here are `unverified`.
- P0605's descriptor is `unverified`: its shared chart page does not list one.
