enum MessageAuthor { user, assistant }

class EmergencyMessage {
  EmergencyMessage({
    required this.author,
    required this.content,
    required this.timestamp,
  });

  final MessageAuthor author;
  final String content;
  final DateTime timestamp;
}
