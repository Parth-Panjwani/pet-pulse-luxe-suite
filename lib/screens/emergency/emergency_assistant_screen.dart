import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import 'package:pet_pulse_luxe_suite/features/emergency/emergency_assistant_controller.dart';
import 'package:pet_pulse_luxe_suite/features/emergency/emergency_assistant_service.dart';
import 'package:pet_pulse_luxe_suite/models/emergency_message.dart';
import 'package:pet_pulse_luxe_suite/state/app_state.dart';

class EmergencyAssistantScreen extends StatelessWidget {
  const EmergencyAssistantScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<EmergencyAssistantController>(
      create: (context) {
        final apiKey = context.read<AppState>().openAIApiKey;
        final controller = EmergencyAssistantController(
          service: EmergencyAssistantService(apiKey: apiKey),
        );
        controller.seedIntroduction();
        return controller;
      },
      child: const _EmergencyAssistantView(),
    );
  }
}

class _EmergencyAssistantView extends StatefulWidget {
  const _EmergencyAssistantView();

  @override
  State<_EmergencyAssistantView> createState() => _EmergencyAssistantViewState();
}

class _EmergencyAssistantViewState extends State<_EmergencyAssistantView> {
  final TextEditingController _textController = TextEditingController();
  final ScrollController _scrollController = ScrollController();

  @override
  void dispose() {
    _textController.dispose();
    _scrollController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Scaffold(
      appBar: AppBar(
        title: const Text('Emergency AI Vet'),
        actions: [
          IconButton(
            icon: const Icon(Icons.info_outline),
            onPressed: () => _showSafetyDialog(context),
          ),
        ],
      ),
      body: Column(
        children: [
          Expanded(
            child: Consumer<EmergencyAssistantController>(
              builder: (context, controller, _) {
                WidgetsBinding.instance.addPostFrameCallback((_) {
                  if (_scrollController.hasClients) {
                    _scrollController.animateTo(
                      _scrollController.position.maxScrollExtent,
                      duration: const Duration(milliseconds: 300),
                      curve: Curves.easeOut,
                    );
                  }
                });
                final messages = controller.messages;
                return ListView.builder(
                  controller: _scrollController,
                  padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
                  itemCount: messages.length,
                  itemBuilder: (context, index) {
                    final message = messages[index];
                    final isUser = message.author == MessageAuthor.user;
                    return Align(
                      alignment: isUser ? Alignment.centerRight : Alignment.centerLeft,
                      child: Container(
                        constraints: const BoxConstraints(maxWidth: 360),
                        margin: const EdgeInsets.symmetric(vertical: 8),
                        padding: const EdgeInsets.all(16),
                        decoration: BoxDecoration(
                          color: isUser
                              ? theme.colorScheme.primary
                              : theme.colorScheme.surfaceVariant,
                          borderRadius: BorderRadius.circular(22),
                        ),
                        child: Text(
                          message.content,
                          style: TextStyle(
                            color: isUser
                                ? theme.colorScheme.onPrimary
                                : theme.colorScheme.onSurfaceVariant,
                          ),
                        ),
                      ),
                    );
                  },
                );
              },
            ),
          ),
          const Divider(height: 1),
          SafeArea(
            top: false,
            child: Padding(
              padding: const EdgeInsets.fromLTRB(16, 12, 16, 20),
              child: Consumer<EmergencyAssistantController>(
                builder: (context, controller, _) {
                  return Row(
                    children: [
                      Expanded(
                        child: TextField(
                          controller: _textController,
                          minLines: 1,
                          maxLines: 4,
                          decoration: const InputDecoration(
                            hintText: 'Describe the emergency or symptoms',
                          ),
                        ),
                      ),
                      const SizedBox(width: 12),
                      FilledButton.icon(
                        onPressed: controller.isSending
                            ? null
                            : () {
                                final text = _textController.text;
                                _textController.clear();
                                controller.sendMessage(text);
                              },
                        icon: controller.isSending
                            ? const SizedBox(
                                height: 18,
                                width: 18,
                                child: CircularProgressIndicator(strokeWidth: 2),
                              )
                            : const Icon(Icons.send_rounded),
                        label: const Text('Send'),
                      ),
                    ],
                  );
                },
              ),
            ),
          ),
        ],
      ),
    );
  }

  void _showSafetyDialog(BuildContext context) {
    showDialog<void>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Emergency concierge'),
        content: const Text(
          'This assistant provides first aid guidance while our concierge coordinates '
          'with your preferred emergency hospital. If your pet is in immediate danger, '
          'call your local emergency number or head to the nearest clinic.',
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
