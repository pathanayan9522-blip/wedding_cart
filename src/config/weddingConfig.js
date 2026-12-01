/**
 * ============================================================================
 *  WEDDING INVITATION CONFIGURATION FILE
 * ============================================================================
 *  Edit all wedding details, countdown target, venue map link, music file,
 *  WhatsApp share message, and gallery photos here without touching components.
 */

export const weddingConfig = {
  couple: {
    bride: 'Saniya',
    groom: 'Uzaif',
    displayNames: 'Saniya & Uzaif',
  },

  blessing: {
    arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    transliteration: 'In the name of Allah, the Most Gracious, the Most Merciful',
  },

  cover: {
    badge: "You're Invited!",
    instruction: 'Scratch to Reveal Your Invitation',
    openButtonText: 'Tap to Open Invitation',
    scratchThresholdPercent: 55, // Auto-reveal threshold (~55%)
  },

  invitation: {
    heading: 'Together with our families',
    subtitle: 'Request the pleasure of your company at their wedding celebration.',
    ceremonyTag: 'Nikah & Walima Celebration',
  },

  /**
   * Editable Wedding Details
   * Replace these sample values with your exact date, day, time, venue, and address.
   */
  details: {
    weddingDate: 'December 13, 2026',       // e.g. [ADD DATE]
    weddingDay: 'Sunday',                   // e.g. [ADD DAY]
    weddingTime: '10:00 AM Onwards',        // e.g. [ADD TIME]
    weddingVenue: 'The Rose Gold Pavilion', // e.g. [ADD VENUE]
    fullAddress: '123 Gulmohar Avenue, Royal Garden Estate, Mumbai 400001', // e.g. [ADD ADDRESS]

    // ISO 8601 date-time string used by the live countdown timer (YYYY-MM-DDTHH:mm:ss)
    countdownTargetISO: '2026-12-13T10:00:00',

    // Optional direct Google Maps link. Leave empty ('') to auto-generate from venue + fullAddress.
    googleMapsUrl: '',
  },

  /**
   * Schedule highlights shown beneath the main details (optional & editable)
   */
  events: [
    {
      title: 'Nikah Ceremony',
      time: '10:00 AM',
      note: 'Sacred vows & Duas with close family and elders',
    },
    {
      title: 'Wedding Feast',
      time: '12:30 PM',
      note: 'A joyful afternoon of warmth, feasts, and heartfelt blessings',
    },
  ],

  /**
   * Photo Gallery
   * Drop new photos inside `public/images/` and update the `src` paths below.
   */
  gallery: [
    {
      id: 1,
      src: '/images/couple-arch.jpg',
      alt: 'Saniya and Uzaif under a blush pink floral arch with golden lanterns',
      caption: 'Written in the Stars',
      tag: 'Forever Begins',
    },
    {
      id: 2,
      src: '/images/henna-roses.jpg',
      alt: 'Bridal henna hands holding blush pink garden roses with champagne ribbon',
      caption: 'Mehndi & Blush Blooms',
      tag: 'Bridal Grace',
    },
    {
      id: 3,
      src: '/images/rings-silk.jpg',
      alt: 'Wedding rings resting on pleated blush pink silk with rose petals and pearls',
      caption: 'Two Hearts, One Promise',
      tag: 'The Rings',
    },
    {
      id: 4,
      src: '/images/nikah-stage.jpg',
      alt: 'Luxury Nikah stage adorned with blush pink roses and golden Islamic arch',
      caption: 'An Evening of Elegance',
      tag: 'The Celebration',
    },
  ],

  /**
   * Background Music
   * - Leave `audioUrl` empty ('') to use the built-in romantic Web Audio harp & piano melody.
   * - Or place an MP3 in `public/audio/wedding.mp3` and set `audioUrl: '/audio/wedding.mp3'`.
   * Note: Audio never autoplays before user interaction.
   */
  music: {
    audioUrl: '',
    labelOn: 'Music On',
    labelOff: 'Music Off',
  },

  /**
   * WhatsApp Sharing Configuration
   */
  whatsapp: {
    buttonText: 'Share Invitation',
    buildMessage: (siteUrl) =>
      `✨ *You're Invited!* ✨\n\nTogether with our families, *${weddingConfig.couple.bride} ❤️ ${weddingConfig.couple.groom}* joyfully invite you to celebrate their wedding!\n\n📅 *Date:* ${weddingConfig.details.weddingDate} (${weddingConfig.details.weddingDay})\n⏰ *Time:* ${weddingConfig.details.weddingTime}\n📍 *Venue:* ${weddingConfig.details.weddingVenue}\n\nOpen your interactive luxury invitation card here:\n${siteUrl}\n\n_Your presence will make our celebration even more special._`,
  },

  closing: {
    message: 'Your presence will make our celebration even more special.',
    signature: 'With Love, Saniya & Uzaif',
  },

  finalInvitation: {
    eyebrow: 'Ek Dil Se Nishtha',
    heading: 'Fupi Ki Shadi Mein Jarur Aana',
    message: 'Aapki muskurahat, aashirwad aur saath humare liye is khushi ko aur bhi khaas bana dega.',
    dateLabel: 'Phir milenge',
    date: '13 December 2026',
    signature: 'Aapki apni Saniya & Uzaif',
  },
};

/**
 * Helper to resolve the Google Maps URL from config
 */
export function getGoogleMapsLink() {
  const { googleMapsUrl, weddingVenue, fullAddress } = weddingConfig.details;
  if (googleMapsUrl && googleMapsUrl.trim().length > 0) {
    return googleMapsUrl;
  }
  const query = [weddingVenue, fullAddress].filter(Boolean).join(', ');
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
