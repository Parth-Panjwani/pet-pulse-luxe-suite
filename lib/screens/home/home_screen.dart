import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import 'package:pet_pulse_luxe_suite/models/article.dart';
import 'package:pet_pulse_luxe_suite/models/appointment.dart';
import 'package:pet_pulse_luxe_suite/screens/appointments/book_appointment_screen.dart';
import 'package:pet_pulse_luxe_suite/screens/emergency/emergency_assistant_screen.dart';
import 'package:pet_pulse_luxe_suite/screens/learn/learn_screen.dart';
import 'package:pet_pulse_luxe_suite/screens/shop/shop_screen.dart';
import 'package:pet_pulse_luxe_suite/screens/sos/sos_map_screen.dart';
import 'package:pet_pulse_luxe_suite/state/app_state.dart';
import 'package:pet_pulse_luxe_suite/widgets/section_header.dart';

import 'widgets/quick_action_card.dart';

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final state = context.watch<AppState>();
    final Appointment? nextAppointment = state.nextAppointment;
    final List<Article> featuredArticles = state.articles.take(3).toList();

    return SafeArea(
      child: CustomScrollView(
        slivers: [
          SliverAppBar(
            floating: true,
            snap: true,
            title: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: const [
                Text('Welcome back,'),
                SizedBox(height: 2),
                Text(
                  'Pet Pulse Luxe Suite',
                  style: TextStyle(fontWeight: FontWeight.w600, fontSize: 14),
                ),
              ],
            ),
            actions: [
              IconButton(
                icon: const Icon(Icons.map_outlined),
                tooltip: 'View SOS map',
                onPressed: () => Navigator.of(context).push(
                  MaterialPageRoute<void>(
                    builder: (_) => const SosMapScreen(),
                  ),
                ),
              ),
            ],
          ),
          SliverToBoxAdapter(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Padding(
                  padding: const EdgeInsets.fromLTRB(20, 12, 20, 16),
                  child: _NextAppointmentCard(appointment: nextAppointment),
                ),
                SizedBox(
                  height: 210,
                  child: ListView(
                    scrollDirection: Axis.horizontal,
                    padding: const EdgeInsets.symmetric(horizontal: 12),
                    children: [
                      QuickActionCard(
                        icon: Icons.medical_services_outlined,
                        title: 'Emergency Vet',
                        subtitle: 'AI triage & on-call connections',
                        onTap: () => Navigator.of(context).push(
                          MaterialPageRoute<void>(
                            builder: (_) => const EmergencyAssistantScreen(),
                          ),
                        ),
                      ),
                      QuickActionCard(
                        icon: Icons.calendar_month,
                        title: 'Book Visit',
                        subtitle: 'Curated luxury partner clinics',
                        onTap: () => Navigator.of(context).push(
                          MaterialPageRoute<void>(
                            builder: (_) => const BookAppointmentScreen(),
                          ),
                        ),
                      ),
                      QuickActionCard(
                        icon: Icons.spa_outlined,
                        title: 'Luxe Shop',
                        subtitle: 'Hand-picked wellness essentials',
                        onTap: () => Navigator.of(context).push(
                          MaterialPageRoute<void>(
                            builder: (_) => const ShopScreen(),
                          ),
                        ),
                      ),
                      QuickActionCard(
                        icon: Icons.auto_stories_outlined,
                        title: 'Wellness Library',
                        subtitle: 'Expert advice & enrichment tips',
                        onTap: () => Navigator.of(context).push(
                          MaterialPageRoute<void>(
                            builder: (_) => const LearnScreen(),
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
                const SectionHeader(title: 'Featured guidance'),
                ...featuredArticles.map(
                  (article) => _ArticlePreview(article: article),
                ),
                const SectionHeader(title: '24/7 emergency readiness'),
                Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 20),
                  child: _EmergencyHighlight(
                    onTap: () => Navigator.of(context).push(
                      MaterialPageRoute<void>(
                        builder: (_) => const EmergencyAssistantScreen(),
                      ),
                    ),
                  ),
                ),
                const SizedBox(height: 24),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _NextAppointmentCard extends StatelessWidget {
  const _NextAppointmentCard({required this.appointment});

  final Appointment? appointment;

  @override
  Widget build(BuildContext context) {
    final colorScheme = Theme.of(context).colorScheme;
    if (appointment == null) {
      return Container(
        padding: const EdgeInsets.all(20),
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(24),
          gradient: LinearGradient(
            colors: [
              colorScheme.primary.withOpacity(0.08),
              colorScheme.secondary.withOpacity(0.08),
            ],
          ),
        ),
        child: Row(
          children: [
            Icon(Icons.calendar_today, color: colorScheme.primary),
            const SizedBox(width: 16),
            const Expanded(
              child: Text('No upcoming appointments scheduled.'),
            ),
          ],
        ),
      );
    }

    final formattedDate = '${appointment!.dateTime.day}/${appointment!.dateTime.month} '
        'at ${TimeOfDay.fromDateTime(appointment!.dateTime).format(context)}';

    return Container(
      padding: const EdgeInsets.all(24),
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(28),
        gradient: LinearGradient(
          colors: [
            colorScheme.primary.withOpacity(0.15),
            colorScheme.secondary.withOpacity(0.12),
          ],
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
        ),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text(
                appointment!.title,
                style: Theme.of(context).textTheme.titleLarge,
              ),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                decoration: BoxDecoration(
                  color: appointment!.statusColor(DateTime.now()).withOpacity(0.15),
                  borderRadius: BorderRadius.circular(16),
                ),
                child: Text(
                  'Upcoming',
                  style: TextStyle(
                    color: appointment!.statusColor(DateTime.now()),
                    fontWeight: FontWeight.w600,
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 12),
          Row(
            children: [
              const Icon(Icons.schedule_outlined),
              const SizedBox(width: 8),
              Text(formattedDate),
            ],
          ),
          const SizedBox(height: 8),
          Row(
            children: [
              const Icon(Icons.location_on_outlined),
              const SizedBox(width: 8),
              Expanded(child: Text(appointment!.location)),
            ],
          ),
          const SizedBox(height: 8),
          Row(
            children: [
              const Icon(Icons.person_outline),
              const SizedBox(width: 8),
              Text('With ${appointment!.vetName}'),
            ],
          ),
          const SizedBox(height: 16),
          Text(
            appointment!.reason,
            style: Theme.of(context).textTheme.bodyMedium,
          ),
        ],
      ),
    );
  }
}

class _ArticlePreview extends StatelessWidget {
  const _ArticlePreview({required this.article});

  final Article article;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final colorScheme = theme.colorScheme;
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 8),
      child: Container(
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(24),
          color: theme.colorScheme.surface,
          boxShadow: [
            BoxShadow(
              color: colorScheme.primary.withOpacity(0.08),
              blurRadius: 18,
              offset: const Offset(0, 16),
            ),
          ],
        ),
        child: Padding(
          padding: const EdgeInsets.all(20),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Chip(label: Text(article.category)),
                  Text('${article.readTimeMinutes} min read'),
                ],
              ),
              const SizedBox(height: 12),
              Text(
                article.title,
                style: theme.textTheme.titleLarge,
              ),
              const SizedBox(height: 8),
              Text(
                article.summary,
                style: theme.textTheme.bodyMedium,
              ),
              const SizedBox(height: 12),
              Align(
                alignment: Alignment.centerRight,
                child: TextButton(
                  onPressed: () => Navigator.of(context).push(
                    MaterialPageRoute<void>(
                      builder: (_) => LearnScreen(initialArticle: article),
                    ),
                  ),
                  child: const Text('Read more'),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _EmergencyHighlight extends StatelessWidget {
  const _EmergencyHighlight({required this.onTap});

  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final colorScheme = theme.colorScheme;
    return GestureDetector(
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.all(24),
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(28),
          gradient: LinearGradient(
            colors: [
              colorScheme.tertiary.withOpacity(0.85),
              colorScheme.primary.withOpacity(0.75),
            ],
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
          ),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: const [
            Text(
              'Emergency AI Vet',
              style: TextStyle(
                color: Colors.white,
                fontSize: 20,
                fontWeight: FontWeight.w700,
              ),
            ),
            SizedBox(height: 12),
            Text(
              'Instant triage guidance, first aid tutorials, and concierge routing '
              'to luxury emergency partners.',
              style: TextStyle(
                color: Colors.white,
                height: 1.4,
              ),
            ),
            SizedBox(height: 16),
            Chip(
              backgroundColor: Colors.white24,
              label: Text(
                'Available 24/7',
                style: TextStyle(color: Colors.white),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
