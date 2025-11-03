class Article {
  Article({
    required this.id,
    required this.title,
    required this.summary,
    required this.category,
    required this.readTimeMinutes,
    required this.imageAsset,
  });

  final String id;
  final String title;
  final String summary;
  final String category;
  final int readTimeMinutes;
  final String imageAsset;
}
