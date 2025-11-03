import 'package:flutter/material.dart';

import 'package:pet_pulse_luxe_suite/screens/home/home_screen.dart';
import 'package:pet_pulse_luxe_suite/screens/profile/profile_screen.dart';
import 'package:pet_pulse_luxe_suite/screens/records/records_screen.dart';
import 'package:pet_pulse_luxe_suite/screens/reminders/reminders_screen.dart';

class RootShell extends StatefulWidget {
  const RootShell({super.key});

  @override
  State<RootShell> createState() => _RootShellState();
}

class _RootShellState extends State<RootShell> {
  int _currentIndex = 0;

  static final List<Widget> _tabs = <Widget>[
    const HomeScreen(),
    const RemindersScreen(),
    const RecordsScreen(),
    const ProfileScreen(),
  ];

  static const List<NavigationDestination> _destinations = <NavigationDestination>[
    NavigationDestination(
      icon: Icon(Icons.home_outlined),
      selectedIcon: Icon(Icons.home),
      label: 'Home',
    ),
    NavigationDestination(
      icon: Icon(Icons.schedule_outlined),
      selectedIcon: Icon(Icons.schedule),
      label: 'Reminders',
    ),
    NavigationDestination(
      icon: Icon(Icons.folder_outlined),
      selectedIcon: Icon(Icons.folder),
      label: 'Records',
    ),
    NavigationDestination(
      icon: Icon(Icons.person_outline),
      selectedIcon: Icon(Icons.person),
      label: 'Profile',
    ),
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: IndexedStack(
        index: _currentIndex,
        children: _tabs,
      ),
      bottomNavigationBar: NavigationBar(
        selectedIndex: _currentIndex,
        destinations: _destinations,
        onDestinationSelected: (int index) {
          setState(() => _currentIndex = index);
        },
      ),
    );
  }
}
