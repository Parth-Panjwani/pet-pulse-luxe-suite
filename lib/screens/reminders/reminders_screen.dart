import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import 'package:pet_pulse_luxe_suite/models/reminder.dart';
import 'package:pet_pulse_luxe_suite/state/app_state.dart';

class RemindersScreen extends StatelessWidget {
  const RemindersScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Care reminders')),
      body: Consumer<AppState>(
        builder: (context, state, _) {
          final reminders = state.reminders.toList()
            ..sort((a, b) => a.time.compareTo(b.time));
          if (reminders.isEmpty) {
            return const Center(
              child: Text('No reminders yet. Tap the + button to create one.'),
            );
          }
          return ListView.builder(
            padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 12),
            itemCount: reminders.length,
            itemBuilder: (context, index) {
              final reminder = reminders[index];
              return _ReminderTile(reminder: reminder);
            },
          );
        },
      ),
      floatingActionButton: FloatingActionButton.extended(
        onPressed: () => _showCreateReminderSheet(context),
        icon: const Icon(Icons.add_task),
        label: const Text('Add reminder'),
      ),
    );
  }

  void _showCreateReminderSheet(BuildContext context) {
    showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      builder: (context) => const _CreateReminderSheet(),
    );
  }
}

class _ReminderTile extends StatelessWidget {
  const _ReminderTile({required this.reminder});

  final Reminder reminder;

  IconData _iconForType(ReminderType type) {
    switch (type) {
      case ReminderType.medication:
        return Icons.vaccines_outlined;
      case ReminderType.grooming:
        return Icons.spa_outlined;
      case ReminderType.appointment:
        return Icons.event_available_outlined;
      case ReminderType.activity:
        return Icons.sports_kabaddi_outlined;
    }
  }

  Color _chipColor(BuildContext context, ReminderType type) {
    final scheme = Theme.of(context).colorScheme;
    switch (type) {
      case ReminderType.medication:
        return scheme.primary;
      case ReminderType.grooming:
        return scheme.secondary;
      case ReminderType.appointment:
        return scheme.tertiary;
      case ReminderType.activity:
        return scheme.error;
    }
  }

  String _labelForType(ReminderType type) {
    switch (type) {
      case ReminderType.medication:
        return 'Medication';
      case ReminderType.grooming:
        return 'Grooming';
      case ReminderType.appointment:
        return 'Appointment';
      case ReminderType.activity:
        return 'Activity';
    }
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final state = context.read<AppState>();
    return Container(
      margin: const EdgeInsets.symmetric(vertical: 10),
      padding: const EdgeInsets.all(18),
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(20),
        color: theme.colorScheme.surfaceVariant.withOpacity(0.5),
      ),
      child: Row(
        children: [
          Icon(_iconForType(reminder.type), size: 28),
          const SizedBox(width: 16),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  reminder.title,
                  style: theme.textTheme.titleMedium,
                ),
                const SizedBox(height: 4),
                Text(reminder.description),
                const SizedBox(height: 8),
                Wrap(
                  spacing: 12,
                  runSpacing: 6,
                  children: [
                    Chip(
                      label: Text(_labelForType(reminder.type)),
                      backgroundColor: _chipColor(context, reminder.type).withOpacity(0.1),
                      labelStyle: TextStyle(color: _chipColor(context, reminder.type)),
                    ),
                    Chip(
                      label: Text(
                        TimeOfDay.fromDateTime(reminder.time).format(context),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
          Checkbox(
            value: reminder.completed,
            onChanged: (_) => state.toggleReminderCompletion(reminder.id),
          ),
        ],
      ),
    );
  }
}

class _CreateReminderSheet extends StatefulWidget {
  const _CreateReminderSheet();

  @override
  State<_CreateReminderSheet> createState() => _CreateReminderSheetState();
}

class _CreateReminderSheetState extends State<_CreateReminderSheet> {
  final GlobalKey<FormState> _formKey = GlobalKey<FormState>();
  final TextEditingController _titleController = TextEditingController();
  final TextEditingController _descriptionController = TextEditingController();
  ReminderType _type = ReminderType.medication;
  DateTime _time = DateTime.now().add(const Duration(hours: 2));

  @override
  void dispose() {
    _titleController.dispose();
    _descriptionController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final viewInsets = MediaQuery.of(context).viewInsets;
    return Padding(
      padding: EdgeInsets.only(bottom: viewInsets.bottom),
      child: SingleChildScrollView(
        padding: const EdgeInsets.fromLTRB(20, 24, 20, 32),
        child: Form(
          key: _formKey,
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                'Create reminder',
                style: Theme.of(context).textTheme.titleLarge,
              ),
              const SizedBox(height: 16),
              DropdownButtonFormField<ReminderType>(
                value: _type,
                decoration: const InputDecoration(labelText: 'Type'),
                items: ReminderType.values
                    .map(
                      (type) => DropdownMenuItem<ReminderType>(
                        value: type,
                        child: Text(type.name[0].toUpperCase() + type.name.substring(1)),
                      ),
                    )
                    .toList(),
                onChanged: (value) {
                  if (value != null) {
                    setState(() => _type = value);
                  }
                },
              ),
              const SizedBox(height: 12),
              TextFormField(
                controller: _titleController,
                decoration: const InputDecoration(labelText: 'Title'),
                validator: (value) => value == null || value.trim().isEmpty
                    ? 'Please provide a title'
                    : null,
              ),
              const SizedBox(height: 12),
              TextFormField(
                controller: _descriptionController,
                decoration: const InputDecoration(labelText: 'Description'),
                minLines: 2,
                maxLines: 4,
              ),
              const SizedBox(height: 12),
              _DateSelector(
                initialDate: _time,
                onDateSelected: (value) => setState(() => _time = value),
              ),
              const SizedBox(height: 20),
              Align(
                alignment: Alignment.centerRight,
                child: FilledButton(
                  onPressed: () {
                    if (_formKey.currentState?.validate() ?? false) {
                      final reminder = Reminder(
                        id: 'rem-${DateTime.now().millisecondsSinceEpoch}',
                        title: _titleController.text.trim(),
                        description: _descriptionController.text.trim(),
                        type: _type,
                        time: _time,
                      );
                      context.read<AppState>().addReminder(reminder);
                      Navigator.of(context).pop();
                    }
                  },
                  child: const Text('Save reminder'),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _DateSelector extends StatelessWidget {
  const _DateSelector({required this.initialDate, required this.onDateSelected});

  final DateTime initialDate;
  final ValueChanged<DateTime> onDateSelected;

  @override
  Widget build(BuildContext context) {
    final dateText = '${initialDate.day}/${initialDate.month}/${initialDate.year}';
    final timeText = TimeOfDay.fromDateTime(initialDate).format(context);
    return Row(
      children: [
        Expanded(
          child: OutlinedButton.icon(
            onPressed: () async {
              final date = await showDatePicker(
                context: context,
                initialDate: initialDate,
                firstDate: DateTime.now().subtract(const Duration(days: 1)),
                lastDate: DateTime.now().add(const Duration(days: 365)),
              );
              if (date != null) {
                onDateSelected(
                  DateTime(date.year, date.month, date.day, initialDate.hour, initialDate.minute),
                );
              }
            },
            icon: const Icon(Icons.calendar_today),
            label: Text(dateText),
          ),
        ),
        const SizedBox(width: 12),
        Expanded(
          child: OutlinedButton.icon(
            onPressed: () async {
              final time = await showTimePicker(
                context: context,
                initialTime: TimeOfDay.fromDateTime(initialDate),
              );
              if (time != null) {
                onDateSelected(
                  DateTime(initialDate.year, initialDate.month, initialDate.day, time.hour, time.minute),
                );
              }
            },
            icon: const Icon(Icons.access_time),
            label: Text(timeText),
          ),
        ),
      ],
    );
  }
}
