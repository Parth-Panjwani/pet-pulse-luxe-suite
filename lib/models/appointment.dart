import 'package:flutter/material.dart';

class Appointment {
  Appointment({
    required this.id,
    required this.title,
    required this.location,
    required this.vetName,
    required this.dateTime,
    required this.reason,
    this.notes,
  });

  final String id;
  final String title;
  final String location;
  final String vetName;
  final DateTime dateTime;
  final String reason;
  final String? notes;

  Color statusColor(DateTime now) {
    if (dateTime.isBefore(now)) {
      return Colors.grey;
    }
    final diff = dateTime.difference(now);
    if (diff.inHours <= 6) {
      return Colors.orange;
    }
    return Colors.green;
  }
}
