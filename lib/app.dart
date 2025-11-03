import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import 'package:pet_pulse_luxe_suite/navigation/root_shell.dart';
import 'package:pet_pulse_luxe_suite/state/app_state.dart';
import 'package:pet_pulse_luxe_suite/theme/app_theme.dart';

class PetPulseApp extends StatelessWidget {
  const PetPulseApp({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider(
      create: (_) => AppState()..bootstrap(),
      child: MaterialApp(
        title: 'Pet Pulse Luxe Suite',
        theme: AppTheme.buildTheme(Brightness.light),
        darkTheme: AppTheme.buildTheme(Brightness.dark),
        themeMode: ThemeMode.system,
        home: const RootShell(),
      ),
    );
  }
}
