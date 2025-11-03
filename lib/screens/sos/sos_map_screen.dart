import 'package:flutter/material.dart';

class SosMapScreen extends StatelessWidget {
  const SosMapScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Emergency network map')),
      body: ListView(
        padding: const EdgeInsets.all(20),
        children: const [
          _SosLocationTile(
            name: 'Velvet Paw Hospital',
            address: '19 Kingsley Row, Upper East District',
            eta: '6 min drive',
            phone: '+1 (212) 555-0194',
            status: 'Emergency intake available',
          ),
          _SosLocationTile(
            name: 'Lumina Veterinary Atelier',
            address: '251 Aurora Blvd, Penthouse 4',
            eta: '12 min drive',
            phone: '+1 (212) 555-0119',
            status: 'Concierge team on standby',
          ),
          _SosLocationTile(
            name: 'Harborfront Animal Urgent Care',
            address: '88 Coastal Drive, Suite 300',
            eta: '18 min drive',
            phone: '+1 (646) 555-0177',
            status: 'Surgery ward available',
          ),
          _SosLocationTile(
            name: 'Metropolitan Exotic Specialists',
            address: '402 Skyline Avenue, Level 9',
            eta: '25 min drive',
            phone: '+1 (917) 555-0146',
            status: 'Avian & exotic ICU ready',
          ),
        ],
      ),
    );
  }
}

class _SosLocationTile extends StatelessWidget {
  const _SosLocationTile({
    required this.name,
    required this.address,
    required this.eta,
    required this.phone,
    required this.status,
  });

  final String name;
  final String address;
  final String eta;
  final String phone;
  final String status;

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
            blurRadius: 16,
            offset: const Offset(0, 10),
          ),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              CircleAvatar(
                radius: 24,
                backgroundColor: theme.colorScheme.primary.withOpacity(0.15),
                child: Icon(Icons.location_on, color: theme.colorScheme.primary),
              ),
              const SizedBox(width: 16),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(name, style: theme.textTheme.titleMedium),
                    const SizedBox(height: 4),
                    Text(address),
                  ],
                ),
              ),
            ],
          ),
          const SizedBox(height: 12),
          Row(
            children: [
              const Icon(Icons.timer_outlined, size: 18),
              const SizedBox(width: 8),
              Text(eta),
            ],
          ),
          const SizedBox(height: 6),
          Row(
            children: [
              const Icon(Icons.phone_outlined, size: 18),
              const SizedBox(width: 8),
              Text(phone),
            ],
          ),
          const SizedBox(height: 6),
          Chip(
            label: Text(status),
            avatar: const Icon(Icons.local_hospital_outlined, size: 16),
          ),
          const SizedBox(height: 12),
          FilledButton(
            onPressed: () => _showDispatchDialog(context, name),
            child: const Text('Dispatch transport'),
          ),
        ],
      ),
    );
  }

  void _showDispatchDialog(BuildContext context, String location) {
    showDialog<void>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Transport requested'),
        content: Text(
          'A luxury transport unit is en route to your location and will transfer your pet to '
          '$location. You will receive live ETA updates shortly.',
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
