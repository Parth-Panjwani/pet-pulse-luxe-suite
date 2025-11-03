import 'package:flutter/material.dart';
import 'package:characters/characters.dart';
import 'package:provider/provider.dart';

import 'package:pet_pulse_luxe_suite/models/pet.dart';
import 'package:pet_pulse_luxe_suite/state/app_state.dart';

class RecordsScreen extends StatelessWidget {
  const RecordsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Health records')),
      body: Consumer<AppState>(
        builder: (context, state, _) {
          final pets = state.pets;
          if (pets.isEmpty) {
            return const Center(child: Text('Add your pet to view their medical records.'));
          }
          return ListView.builder(
            padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
            itemCount: pets.length,
            itemBuilder: (context, index) {
              final pet = pets[index];
              return _PetRecordCard(pet: pet);
            },
          );
        },
      ),
    );
  }
}

class _PetRecordCard extends StatelessWidget {
  const _PetRecordCard({required this.pet});

  final Pet pet;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Container(
      margin: const EdgeInsets.symmetric(vertical: 12),
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(24),
        color: theme.colorScheme.surface,
        boxShadow: [
          BoxShadow(
            color: theme.colorScheme.primary.withOpacity(0.08),
            blurRadius: 20,
            offset: const Offset(0, 16),
          ),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            crossAxisAlignment: CrossAxisAlignment.center,
            children: [
              CircleAvatar(
                radius: 32,
                backgroundColor: theme.colorScheme.primary.withOpacity(0.2),
                child: Text(
                  pet.name.characters.first,
                  style: theme.textTheme.titleLarge?.copyWith(color: theme.colorScheme.primary),
                ),
              ),
              const SizedBox(width: 16),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(pet.name, style: theme.textTheme.titleLarge),
                    const SizedBox(height: 4),
                    Text('${pet.species} • ${pet.breed}'),
                    const SizedBox(height: 4),
                    Text('Age ${pet.ageYears} years • ${pet.weightKg.toStringAsFixed(1)} kg'),
                  ],
                ),
              ),
            ],
          ),
          if (pet.notes != null) ...[
            const SizedBox(height: 16),
            Text('Concierge notes', style: theme.textTheme.titleMedium),
            const SizedBox(height: 8),
            Text(pet.notes!),
          ],
          if (pet.medications.isNotEmpty) ...[
            const SizedBox(height: 16),
            Text('Medications', style: theme.textTheme.titleMedium),
            const SizedBox(height: 8),
            Wrap(
              spacing: 8,
              runSpacing: 8,
              children: pet.medications
                  .map((med) => Chip(
                        avatar: const Icon(Icons.medication_outlined, size: 16),
                        label: Text(med),
                      ))
                  .toList(),
            ),
          ],
          if (pet.vaccinations.isNotEmpty) ...[
            const SizedBox(height: 16),
            Text('Vaccinations', style: theme.textTheme.titleMedium),
            const SizedBox(height: 8),
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: pet.vaccinations
                  .map(
                    (vaccine) => ListTile(
                      contentPadding: EdgeInsets.zero,
                      leading: const Icon(Icons.verified_outlined),
                      title: Text(vaccine),
                    ),
                  )
                  .toList(),
            ),
          ],
          if (pet.upcomingVisits.isNotEmpty) ...[
            const SizedBox(height: 16),
            Text('Upcoming visits', style: theme.textTheme.titleMedium),
            const SizedBox(height: 8),
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: pet.upcomingVisits
                  .map(
                    (visit) => ListTile(
                      contentPadding: EdgeInsets.zero,
                      leading: const Icon(Icons.calendar_month_outlined),
                      title: Text(visit),
                    ),
                  )
                  .toList(),
            ),
          ],
        ],
      ),
    );
  }
}
