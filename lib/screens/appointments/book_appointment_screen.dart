import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import 'package:pet_pulse_luxe_suite/models/appointment.dart';
import 'package:pet_pulse_luxe_suite/state/app_state.dart';

class BookAppointmentScreen extends StatelessWidget {
  const BookAppointmentScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final appointments = context.select<AppState, List<Appointment>>(
      (state) => state.appointments.toList()
        ..sort((a, b) => a.dateTime.compareTo(b.dateTime)),
    );

    return Scaffold(
      appBar: AppBar(title: const Text('Book appointment')),
      body: ListView(
        padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 12),
        children: [
          const Text(
            'Concierge partners',
            style: TextStyle(fontSize: 20, fontWeight: FontWeight.w600),
          ),
          const SizedBox(height: 12),
          ..._clinicOptions.map(
            (clinic) => _ClinicCard(option: clinic),
          ),
          const SizedBox(height: 24),
          const Text(
            'Upcoming visits',
            style: TextStyle(fontSize: 20, fontWeight: FontWeight.w600),
          ),
          const SizedBox(height: 12),
          if (appointments.isEmpty)
            const Text('No visits scheduled yet. Use the concierge above to book.'),
          for (final appointment in appointments)
            _AppointmentTile(appointment: appointment),
        ],
      ),
    );
  }
}

class _ClinicOption {
  const _ClinicOption({
    required this.name,
    required this.description,
    required this.address,
    required this.icon,
    required this.availability,
    required this.speciality,
  });

  final String name;
  final String description;
  final String address;
  final IconData icon;
  final String availability;
  final String speciality;
}

const List<_ClinicOption> _clinicOptions = <_ClinicOption>[
  _ClinicOption(
    name: 'Lumina Veterinary Atelier',
    description: 'Holistic medical spa with in-suite hydrotherapy and rehabilitation gym.',
    address: '251 Aurora Blvd, Penthouse 4',
    icon: Icons.waves,
    availability: 'Same-day luxury concierge available',
    speciality: 'Preventative care & regenerative medicine',
  ),
  _ClinicOption(
    name: 'The Velvet Paw Hospital',
    description: '24/7 emergency and critical care with private recovery suites.',
    address: '19 Kingsley Row, Upper East District',
    icon: Icons.local_hospital,
    availability: 'Emergency intake within 15 minutes',
    speciality: 'Emergency medicine & trauma response',
  ),
  _ClinicOption(
    name: 'Pawprint Veterinary Studio',
    description: 'Boutique general practice with nutrition lab and teleconsults.',
    address: '88 Coastal Drive, Suite 300',
    icon: Icons.science_outlined,
    availability: 'Next-day appointments guaranteed',
    speciality: 'Wellness plans & chronic care',
  ),
];

class _ClinicCard extends StatelessWidget {
  const _ClinicCard({required this.option});

  final _ClinicOption option;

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
            children: [
              CircleAvatar(
                radius: 32,
                backgroundColor: theme.colorScheme.primary.withOpacity(0.12),
                child: Icon(option.icon, size: 28, color: theme.colorScheme.primary),
              ),
              const SizedBox(width: 16),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      option.name,
                      style: theme.textTheme.titleLarge,
                    ),
                    const SizedBox(height: 6),
                    Text(option.speciality),
                  ],
                ),
              ),
            ],
          ),
          const SizedBox(height: 16),
          Text(option.description),
          const SizedBox(height: 12),
          Row(
            children: [
              const Icon(Icons.place_outlined, size: 18),
              const SizedBox(width: 8),
              Expanded(child: Text(option.address)),
            ],
          ),
          const SizedBox(height: 8),
          Row(
            children: [
              const Icon(Icons.schedule, size: 18),
              const SizedBox(width: 8),
              Expanded(child: Text(option.availability)),
            ],
          ),
          const SizedBox(height: 16),
          Align(
            alignment: Alignment.centerRight,
            child: FilledButton.icon(
              onPressed: () => _showBookingDialog(context, option),
              icon: const Icon(Icons.phone_outlined),
              label: const Text('Request concierge call'),
            ),
          ),
        ],
      ),
    );
  }

  void _showBookingDialog(BuildContext context, _ClinicOption option) {
    showDialog<void>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Concierge request sent'),
        content: Text(
          'Your dedicated care team will reach out to ${option.name} to secure the best '
          'available slot. Expect a follow-up call within minutes.',
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(),
            child: const Text('Close'),
          ),
        ],
      ),
    );
  }
}

class _AppointmentTile extends StatelessWidget {
  const _AppointmentTile({required this.appointment});

  final Appointment appointment;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Container(
      margin: const EdgeInsets.symmetric(vertical: 10),
      padding: const EdgeInsets.all(18),
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(20),
        color: theme.colorScheme.surfaceVariant.withOpacity(0.5),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            appointment.title,
            style: theme.textTheme.titleMedium,
          ),
          const SizedBox(height: 8),
          Row(
            children: [
              const Icon(Icons.person_outline, size: 18),
              const SizedBox(width: 8),
              Text(appointment.vetName),
            ],
          ),
          const SizedBox(height: 4),
          Row(
            children: [
              const Icon(Icons.schedule_outlined, size: 18),
              const SizedBox(width: 8),
              Text('${appointment.dateTime.day}/${appointment.dateTime.month} '
                  'at ${TimeOfDay.fromDateTime(appointment.dateTime).format(context)}'),
            ],
          ),
          const SizedBox(height: 4),
          Row(
            children: [
              const Icon(Icons.place_outlined, size: 18),
              const SizedBox(width: 8),
              Expanded(child: Text(appointment.location)),
            ],
          ),
          const SizedBox(height: 8),
          Text(appointment.reason),
        ],
      ),
    );
  }
}
