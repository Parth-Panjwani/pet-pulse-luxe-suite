# Pet Pulse Luxe Suite (Flutter)

Pet Pulse Luxe Suite is a Flutter reimagining of the original concierge pet-care experience. The mobile-first app delivers a unified hub for luxury wellness routines, concierge bookings, emergency AI triage, and curated lifestyle guidance for modern pet parents.

## Features

- **Home concierge hub** with next appointment overview, curated quick actions, and emergency readiness highlights.
- **Emergency AI vet assistant** for first-aid triage, concierge escalation, and OpenAI-powered guidance (with graceful offline fallbacks).
- **Reminders dashboard** to track medications, grooming rituals, and bespoke activities with quick creation flows.
- **Health records vault** showcasing medications, vaccinations, and concierge notes for every pet in the household.
- **Wellness library** filled with luxury-focused articles and interactive learning coming soon.
- **Luxe boutique** featuring hand-picked products with concierge reservation support.
- **Emergency network map** to coordinate transport and locate partner hospitals in critical moments.

## Getting started

1. [Install Flutter](https://docs.flutter.dev/get-started/install) and run `flutter doctor` to ensure your environment is ready.
2. Clone the repository and fetch dependencies:

   ```sh
   git clone <your-git-url>
   cd pet-pulse-luxe-suite
   flutter pub get
   ```

3. Launch the application on your preferred device or emulator:

   ```sh
   flutter run
   ```

The project targets Flutter 3.4+ and uses Material 3 styling by default.

## Configuring the emergency assistant

To enable real-time responses from OpenAI, pass your API key at runtime:

```sh
flutter run --dart-define=OPENAI_API_KEY=sk-your-key
```

Alternatively, open the **Profile & settings** tab inside the app and paste your key into the emergency assistant section. Keys are stored locally on the device and never checked into source control.

Without a key, the assistant still responds with curated emergency guidance and concierge escalation messaging.

## Project structure

```
lib/
├── app.dart                # Application entry and theme wiring
├── main.dart               # Flutter bootstrap
├── features/
│   └── emergency/          # AI emergency assistant service and controller
├── models/                 # Core data models (pets, reminders, shop items, etc.)
├── navigation/             # Bottom navigation shell
├── screens/                # Feature screens (home, reminders, records, etc.)
├── state/                  # AppState provider with seed data and mutations
├── theme/                  # Color and typography configuration
└── widgets/                # Reusable UI widgets
```

## Contributing

- Follow the lint rules defined in `analysis_options.yaml`.
- Run `flutter analyze` and `flutter test` before submitting changes.
- Keep sensitive keys out of version control. Use `--dart-define` or runtime entry for credentials.

## License

This project is provided for demonstration purposes and does not include production credentials or third-party integrations.
