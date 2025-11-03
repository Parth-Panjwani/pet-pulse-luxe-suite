enum ReminderType { medication, grooming, appointment, activity }

class Reminder {
  Reminder({
    required this.id,
    required this.title,
    required this.description,
    required this.type,
    required this.time,
    this.completed = false,
  });

  final String id;
  final String title;
  final String description;
  final ReminderType type;
  final DateTime time;
  bool completed;
}
