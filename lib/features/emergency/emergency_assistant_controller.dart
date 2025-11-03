import 'package:flutter/material.dart';

import 'package:pet_pulse_luxe_suite/features/emergency/emergency_assistant_service.dart';
import 'package:pet_pulse_luxe_suite/models/emergency_message.dart';

class EmergencyAssistantController extends ChangeNotifier {
  EmergencyAssistantController({required EmergencyAssistantService service})
      : _service = service;

  final EmergencyAssistantService _service;
  final List<EmergencyMessage> _messages = <EmergencyMessage>[];
  bool _isSending = false;

  List<EmergencyMessage> get messages => List.unmodifiable(_messages);
  bool get isSending => _isSending;

  Future<void> sendMessage(String content) async {
    if (content.trim().isEmpty || _isSending) {
      return;
    }
    _isSending = true;
    notifyListeners();

    final userMessage = EmergencyMessage(
      author: MessageAuthor.user,
      content: content.trim(),
      timestamp: DateTime.now(),
    );
    _messages.add(userMessage);
    notifyListeners();

    final response = await _service.requestGuidance(content);
    _messages.add(
      EmergencyMessage(
        author: MessageAuthor.assistant,
        content: response,
        timestamp: DateTime.now(),
      ),
    );
    _isSending = false;
    notifyListeners();
  }

  void seedIntroduction() {
    if (_messages.isNotEmpty) {
      return;
    }
    _messages.add(
      EmergencyMessage(
        author: MessageAuthor.assistant,
        content:
            'I\'m your emergency care guide. Tell me what\'s happening and I\'ll provide immediate first aid '
            'steps while connecting you to our on-call concierge when needed.',
        timestamp: DateTime.now(),
      ),
    );
    notifyListeners();
  }
}
