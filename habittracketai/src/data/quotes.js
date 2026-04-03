export const QUOTES = [
  { text: "Disiplin, şu an istediğin ile en çok istediğin arasında seçim yapmaktır.", author: "Abraham Lincoln" },
  { text: "Başarı, her gün tekrarlanan küçük çabaların toplamıdır.", author: "Robert Collier" },
  { text: "Öne geçmenin sırrı başlamaktır.", author: "Mark Twain" },
  { text: "Aşırı olmana gerek yok, sadece tutarlı ol.", author: "Bilinmiyor" },
  { text: "Mükemmellik değil, ilerleme.", author: "Bilinmiyor" },
  { text: "Tek kötü antrenman, yapılmayan antremandır.", author: "Bilinmiyor" },
  { text: "Küçük günlük gelişmeler, uzun vadede inanılmaz sonuçlar getirir.", author: "Bilinmiyor" },
  { text: "Motivasyonla ilgili değil, disiplinle ilgili.", author: "Bilinmiyor" },
  { text: "Tutarlılık, sıradanlığı mükemmelliğe dönüştürür.", author: "Bilinmiyor" },
  { text: "Bir gün mü, yoksa birinci gün mü? Sen karar ver.", author: "Bilinmiyor" },
  { text: "Geleceğin, yarın değil bugün yaptıklarınla şekillenir.", author: "Robert Kiyosaki" },
  { text: "Her gün yaptıkların, arada bir yaptıklarından daha önemlidir.", author: "Gretchen Rubin" },
  { text: "Yedi kere düş, sekiz kere kalk.", author: "Japon Atasözü" },
  { text: "Şampiyonlar doğru yapana kadar oynamaya devam eder.", author: "Billie Jean King" },
  { text: "Günleri sayma, günleri değerli kıl.", author: "Muhammed Ali" },
  { text: "Bugün hissettiğin acı, yarın hissedeceğin güç olacak.", author: "Bilinmiyor" },
  { text: "Kazananlar sıkı çalışmayı benimser.", author: "Lou Holtz" },
  { text: "Sen tekrar tekrar yaptığın şeysin.", author: "Aristoteles" },
  { text: "Bahanelerinden güçlü ol.", author: "Bilinmiyor" },
  { text: "Yapabileceğine inan, yarı yoldasın demektir.", author: "Theodore Roosevelt" },
  { text: "Her uzman bir zamanlar acemiydi.", author: "Helen Hayes" },
  { text: "Yetenek çalışmadığında, çalışkanlık yeteneği yener.", author: "Tim Notke" },
  { text: "Mücadele, istemediğin günleri de kapsar.", author: "Bilinmiyor" },
  { text: "Sabırlı ol ve sürece güven.", author: "Bilinmiyor" },
  { text: "Seni zorlamıyorsa, seni değiştirmez.", author: "Fred DeVito" },
  { text: "Kendini zorla, çünkü kimse senin için yapmayacak.", author: "Bilinmiyor" },
  { text: "Bağlılık, yapacağını söylediğin şeye sadık kalmaktır.", author: "Bilinmiyor" },
  { text: "Eylem, tüm başarıların temel anahtarıdır.", author: "Pablo Picasso" },
  { text: "Bugün daha güçlü olmak için başka bir şans.", author: "Bilinmiyor" },
  { text: "Efsaneni inşa et. Her seferinde bir alışkanlık.", author: "HabitTracker" },
];

export function getDailyQuote() {
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
  return QUOTES[dayOfYear % QUOTES.length];
}
