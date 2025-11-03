import 'dart:convert';

import 'package:http/http.dart' as http;

class EmergencyAssistantService {
  EmergencyAssistantService({http.Client? client, required String? apiKey})
      : _client = client ?? http.Client(),
        _apiKey = apiKey;

  final http.Client _client;
  final String? _apiKey;

  Future<String> requestGuidance(String prompt) async {
    final question = prompt.trim();
    if (question.isEmpty) {
      return 'Let me know what happened and I\'ll walk you through first aid and when to escalate.';
    }

    if (_apiKey == null) {
      return _fallbackResponse(question);
    }

    try {
      final response = await _client.post(
        Uri.parse('https://api.openai.com/v1/responses'),
        headers: <String, String>{
          'Content-Type': 'application/json',
          'Authorization': 'Bearer $_apiKey',
        },
        body: jsonEncode(<String, dynamic>{
          'model': 'gpt-4o-mini',
          'input':
              'You are an emergency veterinary assistant providing calm, clear first aid guidance. '
                  'Keep steps concise, include when to contact emergency services, and suggest follow-up care. '
                  'User question: $question',
        }),
      );

      if (response.statusCode == 200) {
        final Map<String, dynamic> body = jsonDecode(response.body) as Map<String, dynamic>;
        final dynamic output = body['output'];
        if (output is List && output.isNotEmpty) {
          final dynamic first = output.first;
          if (first is Map<String, dynamic>) {
            final dynamic content = first['content'];
            if (content is List && content.isNotEmpty) {
              final dynamic text = content.first;
              if (text is Map<String, dynamic> && text['text'] is String) {
                return text['text'] as String;
              }
            }
          }
        }
      }
    } catch (_) {
      // Ignore network errors and fall back to local guidance.
    }

    return _fallbackResponse(question);
  }

  String _fallbackResponse(String prompt) {
    final lower = prompt.toLowerCase();
    if (lower.contains('bleed') || lower.contains('wound')) {
      return 'Apply gentle pressure with sterile gauze for 3-5 minutes. Keep your pet calm and elevate the '
          'injured area if possible. If bleeding does not stop within 10 minutes, contact your emergency vet or '
          'head to the nearest urgent care partner. Use a clean wrap to secure the dressing before transport.';
    }
    if (lower.contains('choke') || lower.contains('airway')) {
      return 'Check the mouth for visible obstructions and remove only if easily reachable. For small pets, apply '
          'firm back blows between the shoulder blades; for large pets, perform abdominal thrusts just behind the '
          'ribcage. If breathing does not return immediately, start rescue breaths and proceed to emergency care.';
    }
    if (lower.contains('heat') || lower.contains('overheat')) {
      return 'Move your pet to a cool area, offer small sips of room-temperature water, and dampen paws with cool '
          'but not icy cloths. Monitor temperature every few minutes. If above 103°F (39.4°C), contact the emergency '
          'vet concierge while continuing active cooling en route.';
    }
    return 'Keep your pet stable and note any changes in breathing, alertness, or mobility. Begin basic first aid '
        'as appropriate and, if symptoms escalate, contact our emergency concierge to coordinate immediate care.';
  }
}
