import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import 'package:pet_pulse_luxe_suite/state/app_state.dart';

class ProfileScreen extends StatefulWidget {
  const ProfileScreen({super.key});

  @override
  State<ProfileScreen> createState() => _ProfileScreenState();
}

class _ProfileScreenState extends State<ProfileScreen> {
  late TextEditingController _apiKeyController;

  @override
  void initState() {
    super.initState();
    final apiKey = context.read<AppState>().openAIApiKey ?? '';
    _apiKeyController = TextEditingController(text: apiKey);
  }

  @override
  void dispose() {
    _apiKeyController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Scaffold(
      appBar: AppBar(title: const Text('Profile & settings')),
      body: ListView(
        padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
        children: [
          Container(
            padding: const EdgeInsets.all(20),
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(24),
              color: theme.colorScheme.surface,
              boxShadow: [
                BoxShadow(
                  color: theme.colorScheme.primary.withOpacity(0.08),
                  blurRadius: 18,
                  offset: const Offset(0, 12),
                ),
              ],
            ),
            child: Row(
              children: [
                CircleAvatar(
                  radius: 34,
                  backgroundColor: theme.colorScheme.primary.withOpacity(0.2),
                  child: Icon(Icons.person, size: 32, color: theme.colorScheme.primary),
                ),
                const SizedBox(width: 16),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: const [
                      Text(
                        'Aurora Kensington',
                        style: TextStyle(fontSize: 20, fontWeight: FontWeight.w600),
                      ),
                      SizedBox(height: 4),
                      Text('Concierge tier • Pet Pulse Luxe Member'),
                    ],
                  ),
                ),
                FilledButton.tonalIcon(
                  onPressed: () {},
                  icon: const Icon(Icons.edit_outlined),
                  label: const Text('Manage'),
                ),
              ],
            ),
          ),
          const SizedBox(height: 24),
          Text('Emergency assistant', style: theme.textTheme.titleLarge),
          const SizedBox(height: 12),
          Text(
            'Provide an OpenAI API key to enable live emergency guidance. '
            'Keys are stored locally on your device and never uploaded.',
            style: theme.textTheme.bodyMedium,
          ),
          const SizedBox(height: 12),
          TextField(
            controller: _apiKeyController,
            decoration: const InputDecoration(
              labelText: 'OpenAI API key',
              hintText: 'sk-... or sk-proj-...',
            ),
            obscureText: true,
            obscuringCharacter: '•',
            autocorrect: false,
          ),
          const SizedBox(height: 12),
          Align(
            alignment: Alignment.centerRight,
            child: FilledButton(
              onPressed: () {
                context.read<AppState>().updateOpenAIApiKey(_apiKeyController.text);
                ScaffoldMessenger.of(context).showSnackBar(
                  const SnackBar(content: Text('Emergency assistant credentials updated.')),
                );
              },
              child: const Text('Save key'),
            ),
          ),
          const SizedBox(height: 32),
          Text('Concierge preferences', style: theme.textTheme.titleLarge),
          const SizedBox(height: 12),
          _PreferenceTile(
            icon: Icons.spa_outlined,
            title: 'Pampering schedule',
            subtitle: 'Weekly hydrotherapy & monthly aromatherapy sessions',
          ),
          _PreferenceTile(
            icon: Icons.directions_car_filled_outlined,
            title: 'Transport partner',
            subtitle: 'Chauffeured pet transport with climate controlled cabins',
          ),
          _PreferenceTile(
            icon: Icons.home_outlined,
            title: 'Home concierge',
            subtitle: 'Private chef feedings on Tuesdays & Thursdays',
          ),
        ],
      ),
    );
  }
}

class _PreferenceTile extends StatelessWidget {
  const _PreferenceTile({
    required this.icon,
    required this.title,
    required this.subtitle,
  });

  final IconData icon;
  final String title;
  final String subtitle;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Container(
      margin: const EdgeInsets.symmetric(vertical: 10),
      padding: const EdgeInsets.all(18),
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(20),
        color: theme.colorScheme.surfaceVariant.withOpacity(0.6),
      ),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Icon(icon, size: 28),
          const SizedBox(width: 16),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title, style: theme.textTheme.titleMedium),
                const SizedBox(height: 6),
                Text(subtitle),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
