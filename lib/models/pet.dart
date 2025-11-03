class Pet {
  Pet({
    required this.id,
    required this.name,
    required this.species,
    required this.breed,
    required this.ageYears,
    required this.weightKg,
    required this.avatarAsset,
    this.notes,
    this.medications = const [],
    this.vaccinations = const [],
    this.upcomingVisits = const [],
  });

  final String id;
  final String name;
  final String species;
  final String breed;
  final int ageYears;
  final double weightKg;
  final String avatarAsset;
  final String? notes;
  final List<String> medications;
  final List<String> vaccinations;
  final List<String> upcomingVisits;
}
