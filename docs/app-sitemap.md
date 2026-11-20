# App Sitemap

This sitemap describes the single Expo / React Native Android app in the offline
hypertension follow-up MVP. It maps user-facing screens, not web URLs. The web app remains
the separate Astro + React frontend.

## Navigation tree

- **Home / role choice**
  - Patient or caregiver
    - Patient list
      - Patient summary
        - Reading history
        - Add blood-pressure reading
        - Send record
          - Choose one patient's record and history
          - Confirm receiving device
          - Transfer progress
          - Send result / retry
  - BHW
    - Patient list
      - Patient summary
        - Reading history
        - Add blood-pressure reading
        - Add visit note
        - RHU/YAKAP summary
          - Export summary as CSV
      - Receive record
        - Nearby device discovery
        - Sender and patient confirmation
        - Transfer preview
        - Confirm import
        - Import receipt

## Shared screen behavior

- **Patient summary** shows the local patient label, dated reading history, and who measured
  and entered each reading. It links to the RHU/YAKAP summary.
- **Add reading** captures systolic and diastolic values, measurement time, measurer,
  recorder, and an optional note. Save locally and show the new entry in history while
  offline.
- **Transfer preview** shows the patient, sender, entry counts, and duplicate entries
  before import. The BHW must explicitly confirm import.
- **Transfer failure** offers retry or cancel. Failed or invalid imports leave existing
  data unchanged; duplicate IDs are skipped and existing entries are not overwritten.
- **RHU/YAKAP summary** is a review/export screen. It does not send data directly to an
  RHU or clinic.

## MVP boundaries

- One patient record per transfer, initiated by the user and confirmed by the receiver.
- Patient data stays local except during an explicitly confirmed device-to-device transfer.
- No sign-in, cloud sync, background sync, clinical advice, or direct RHU integration.
- Use synthetic demo records with a generated local ID; do not collect a national ID.
