# LiDAR scan notes (redline-scan.glb)

File: uploaded as `815a918c-Redline3d.glb` (18.3 MB). Generator: Scaniverse. One textured mesh, 278,902 vertices, 493,126 triangles, one JPEG texture.
Units: meters (glTF). Bounds: X -0.622..0.575 (1.20 m), Y -0.054..0.365 (0.42 m, up), Z -0.903..0.892 (1.79 m).

## Axis mapping (determined from rendered views)

| Scan axis | Vehicle direction | Evidence |
|---|---|---|
| -X | Front of car | Air cleaner box sits ahead of the cam cover's front end (factory location view "Above the Radiator" puts the air cleaner and MAF at the front). Cam cover runs along X. |
| +X | Rear (firewall) | Brake fluid reservoir and washer-fluid cap are at the +X end. |
| -Z | Passenger (right) side | Turbo heat shield, braided turbo oil feed line and the intake duct's turbo inlet are on this side. Right front tire tread visible here. |
| +Z | Driver (left) side | Intake runners, injector/fuel harness, charge pipe to the front of the intake manifold, brake fluid reservoir, coolant surge tank. Driver-side front wheel well liner. |
| +Y | Up | Gravity-aligned by Scaniverse. |

## Landmarks (scan coordinates, meters)

| Landmark | X | Z | Y (top) | Notes |
|---|---|---|---|---|
| Cam cover front end (timing end) | -0.07 | -0.10 | | |
| Cam cover rear end | 0.43 | -0.10 | | ~500 mm long |
| Coil connector row | 0.00..0.33 | -0.16 | 0.268 | 4 coil connectors in a row |
| Cam cover top | | | ~0.26 | |
| Air cleaner box | -0.27 | -0.11 | 0.23 | ahead of engine, roughly on centerline |
| Intake duct, air cleaner to turbo inlet | -0.35..0.10 | -0.40..-0.20 | | crosses ahead of the head to the passenger side |
| Turbo heat shield (dome) | 0.29..0.39 | -0.39..-0.23 | 0.25 | passenger side, rear half |
| Charge pipe into front of intake manifold | -0.40..-0.08 | 0.17..0.24 | | comes from the front, driver side |
| Round component on intake side, rear | 0.30 | 0.12 | | candidate HPFP; confirm against factory location view |
| Brake fluid reservoir | 0.25 | 0.43 | 0.27 | |
| Coolant surge tank | 0.24 | 0.65 | 0.28 | driver side, outboard of the strut tower area |
| Washer fluid cap | 0.37 | 0.79 | | |
| Black box, passenger rear | 0.36..0.52 | -0.69..-0.53 | | candidate underhood fuse block; confirm |

## Use in the model
- Overlay transform: rotate so scan -X maps to model front and scan -Z to model right, then translate so the scanned cam cover top and coil row line up with the modeled cam cover. Fine-tune by eye in the app.
- The mesh edges are distorted (typical for phone LiDAR). Trust the engine-top region, not the outer edges.
- A tire appears beside the passenger side rear of the engine; it does not line up with the driver-side wheel well, so it may be a loose tire next to the car. Not used for positioning.

## Registration and fitting (2026-12-06)

- Final overlay transform: rotate -85.7 degrees about vertical, scale 1000, offset (-119, 230, 20) mm (`src/render/scan.js`).
- Fitted on the four coil connectors (dark blobs at model Z 75, 171, 267, 363) and the flat cam cover top (model Y about 416 to 420).
- Identified with the owner's photos: passenger hose marked ENG = turbo-to-intercooler charge hose (aluminum elbow rises off the compressor); the hose under it from the MAF = intake duct; round cap with a steering-wheel symbol = power steering reservoir; round silver disc at the rear of the intake side = high-pressure fuel pump head (GM 12590703, Bosch F 00H F00 135); thick corrugated harness along the passenger fender = body harness from the fuse block.
- Method: orthographic top-down renders of scan height and model height, per-part comparison (scratch scripts, not part of the app).
