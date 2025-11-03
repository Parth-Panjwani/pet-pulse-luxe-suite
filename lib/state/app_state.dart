import 'dart:collection';

import 'package:flutter/material.dart';

import 'package:pet_pulse_luxe_suite/models/appointment.dart';
import 'package:pet_pulse_luxe_suite/models/article.dart';
import 'package:pet_pulse_luxe_suite/models/pet.dart';
import 'package:pet_pulse_luxe_suite/models/reminder.dart';
import 'package:pet_pulse_luxe_suite/models/shop_item.dart';

class AppState extends ChangeNotifier {
  AppState({String? initialApiKey})
      : _openAIApiKey = _normalize(initialApiKey ?? const String.fromEnvironment('OPENAI_API_KEY'));

  final List<Pet> _pets = [];
  final List<Reminder> _reminders = [];
  final List<Article> _articles = [];
  final List<ShopItem> _shopItems = [];
  final List<Appointment> _appointments = [];

  String? _openAIApiKey;

  static String? _normalize(String? value) {
    if (value == null) {
      return null;
    }
    final trimmed = value.trim();
    return trimmed.isEmpty ? null : trimmed;
  }

  UnmodifiableListView<Pet> get pets => UnmodifiableListView(_pets);
  UnmodifiableListView<Reminder> get reminders => UnmodifiableListView(_reminders);
  UnmodifiableListView<Article> get articles => UnmodifiableListView(_articles);
  UnmodifiableListView<ShopItem> get shopItems => UnmodifiableListView(_shopItems);
  UnmodifiableListView<Appointment> get appointments => UnmodifiableListView(_appointments);

  String? get openAIApiKey => _openAIApiKey;

  void bootstrap() {
    if (_pets.isNotEmpty) {
      return;
    }

    _pets.addAll(
      [
        Pet(
          id: 'luna',
          name: 'Luna',
          species: 'Dog',
          breed: 'Samoyed',
          ageYears: 4,
          weightKg: 18.4,
          avatarAsset: 'assets/images/luna.png',
          medications: const ['Heartworm preventative', 'Fish oil supplement'],
          vaccinations: const ['Rabies', 'Bordetella'],
          upcomingVisits: const ['Dental cleaning - Oct 12'],
          notes: 'Prefers chilled treats after walks.',
        ),
        Pet(
          id: 'milo',
          name: 'Milo',
          species: 'Cat',
          breed: 'Ragdoll',
          ageYears: 2,
          weightKg: 6.2,
          avatarAsset: 'assets/images/milo.png',
          medications: const ['Probiotic powder'],
          vaccinations: const ['FVRCP Booster'],
          upcomingVisits: const ['Wellness check - Nov 4'],
        ),
      ],
    );

    final now = DateTime.now();
    _appointments.addAll(
      [
        Appointment(
          id: 'apt-1',
          title: 'Wellness Check',
          location: 'Pawprint Veterinary Studio',
          vetName: 'Dr. Ramirez',
          dateTime: now.add(const Duration(days: 2, hours: 3)),
          reason: 'Annual check-up and vaccine booster for Luna.',
        ),
        Appointment(
          id: 'apt-2',
          title: 'Nutrition Consultation',
          location: 'Holistic Pet Care Center',
          vetName: 'Dr. Sharma',
          dateTime: now.add(const Duration(days: 7, hours: 5)),
          reason: 'Meal planning for Milo to support healthy weight.',
        ),
      ],
    );

    _reminders.addAll(
      [
        Reminder(
          id: 'rem-1',
          title: 'Brush Luna',
          description: 'Use the deshedding brush for 10 minutes.',
          type: ReminderType.grooming,
          time: now.add(const Duration(hours: 3)),
        ),
        Reminder(
          id: 'rem-2',
          title: 'Administer probiotic',
          description: 'Sprinkle on Milo\'s dinner before 7pm.',
          type: ReminderType.medication,
          time: now.add(const Duration(hours: 7)),
        ),
        Reminder(
          id: 'rem-3',
          title: 'Schedule spa day',
          description: 'Call Pawfect Retreat for hydrotherapy session.',
          type: ReminderType.activity,
          time: now.add(const Duration(days: 1)),
        ),
      ],
    );

    _articles.addAll(
      [
        Article(
          id: 'art-1',
          title: 'Designing a Luxe Pet Wellness Routine',
          summary:
              'Learn how to blend vet-approved care with spa-inspired pampering to keep your pet thriving.',
          category: 'Wellness',
          readTimeMinutes: 6,
          imageAsset: 'assets/images/article_wellness.png',
        ),
        Article(
          id: 'art-2',
          title: 'Emergency Care Readiness Checklist',
          summary:
              'Prepare for the unexpected with a curated checklist of essentials for at-home emergencies.',
          category: 'Emergency',
          readTimeMinutes: 4,
          imageAsset: 'assets/images/article_emergency.png',
        ),
        Article(
          id: 'art-3',
          title: 'Integrating Enrichment Into Daily Life',
          summary:
              'From smart feeders to scent games, explore stimulating experiences for modern pets.',
          category: 'Lifestyle',
          readTimeMinutes: 5,
          imageAsset: 'assets/images/article_enrichment.png',
        ),
      ],
    );

    _shopItems.addAll(
      [
        ShopItem(
          id: 'shop-1',
          name: 'Calming Aromatherapy Mist',
          description: 'Lavender and chamomile blend designed for pet relaxation rituals.',
          price: 36.0,
          category: 'Spa',
          imageAsset: 'assets/images/shop_aroma.png',
        ),
        ShopItem(
          id: 'shop-2',
          name: 'Smart Hydration Fountain',
          description: 'UV-sterilised circulating water fountain with hydration analytics.',
          price: 149.0,
          category: 'Tech',
          imageAsset: 'assets/images/shop_fountain.png',
        ),
        ShopItem(
          id: 'shop-3',
          name: 'Orthopaedic Lounge Bed',
          description: 'Memory foam cloud with washable velvet cover for restorative naps.',
          price: 219.0,
          category: 'Comfort',
          imageAsset: 'assets/images/shop_bed.png',
        ),
      ],
    );

    notifyListeners();
  }

  Appointment? get nextAppointment {
    final now = DateTime.now();
    final upcoming = _appointments.where((apt) => apt.dateTime.isAfter(now)).toList()
      ..sort((a, b) => a.dateTime.compareTo(b.dateTime));
    return upcoming.isEmpty ? null : upcoming.first;
  }

  void toggleReminderCompletion(String reminderId) {
    final reminder = _reminders.firstWhere(
      (item) => item.id == reminderId,
      orElse: () => throw ArgumentError('Unknown reminder id: $reminderId'),
    );
    reminder.completed = !reminder.completed;
    notifyListeners();
  }

  void addReminder(Reminder reminder) {
    _reminders.add(reminder);
    notifyListeners();
  }

  void updateOpenAIApiKey(String? value) {
    _openAIApiKey = _normalize(value);
    notifyListeners();
  }
}

