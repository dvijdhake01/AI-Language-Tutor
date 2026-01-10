// Multi-language dataset used by the client as fallback and local source.
// Matches backend dataset.json structure for convenience.

const DATASET = {
  en: {
    code: 'en',
    name: 'English',
    ttsVoice: 'en-US-Wavenet-D',
    lessons: {
      easy: [
        { id: 'en-e-1', phrase: 'Hello', translation: 'Hello' },
        { id: 'en-e-2', phrase: 'Good morning', translation: 'Good morning' }
      ],
      medium: [
        { id: 'en-m-1', phrase: 'How are you?', translation: 'How are you?' },
        { id: 'en-m-2', phrase: 'Where is the train station?', translation: 'Where is the train station?' }
      ],
      hard: [
        { id: 'en-h-1', phrase: 'Could you please repeat that more slowly?', translation: 'Could you please repeat that more slowly?' },
        { id: 'en-h-2', phrase: 'I would like to make a reservation for tomorrow.', translation: 'I would like to make a reservation for tomorrow.' }
      ]
    },
    quizPool: [
      { phrase: 'Hello', translation: 'Hello' },
      { phrase: 'Good morning', translation: 'Good morning' },
      { phrase: 'How are you?', translation: 'How are you?' },
      { phrase: 'Where is the train station?', translation: 'Where is the train station?' }
    ]
  },

  es: {
    code: 'es',
    name: 'Spanish',
    ttsVoice: 'es-ES-Wavenet-A',
    lessons: {
      easy: [
        { id: 'es-e-1', phrase: 'Hola', translation: 'Hello' },
        { id: 'es-e-2', phrase: 'Buenos días', translation: 'Good morning' }
      ],
      medium: [
        { id: 'es-m-1', phrase: '¿Cómo estás?', translation: 'How are you?' },
        { id: 'es-m-2', phrase: '¿Dónde está la estación?', translation: 'Where is the train station?' }
      ],
      hard: [
        { id: 'es-h-1', phrase: '¿Podría repetir eso más despacio, por favor?', translation: 'Could you please repeat that more slowly?' },
        { id: 'es-h-2', phrase: 'Me gustaría hacer una reserva para mañana.', translation: 'I would like to make a reservation for tomorrow.' }
      ]
    },
    quizPool: [
      { phrase: 'Hola', translation: 'Hello' },
      { phrase: 'Buenos días', translation: 'Good morning' },
      { phrase: '¿Cómo estás?', translation: 'How are you?' },
      { phrase: '¿Dónde está la estación?', translation: 'Where is the train station?' }
    ]
  },

  fr: {
    code: 'fr',
    name: 'French',
    ttsVoice: 'fr-FR-Wavenet-A',
    lessons: {
      easy: [
        { id: 'fr-e-1', phrase: 'Bonjour', translation: 'Hello' },
        { id: 'fr-e-2', phrase: 'Bon matin', translation: 'Good morning' }
      ],
      medium: [
        { id: 'fr-m-1', phrase: 'Comment ça va?', translation: 'How are you?' },
        { id: 'fr-m-2', phrase: 'Où est la gare?', translation: 'Where is the train station?' }
      ],
      hard: [
        { id: 'fr-h-1', phrase: 'Pouvez-vous répéter cela plus lentement, s’il vous plaît?', translation: 'Could you please repeat that more slowly?' },
        { id: 'fr-h-2', phrase: 'Je voudrais faire une réservation pour demain.', translation: 'I would like to make a reservation for tomorrow.' }
      ]
    },
    quizPool: [
      { phrase: 'Bonjour', translation: 'Hello' },
      { phrase: 'Bon matin', translation: 'Good morning' },
      { phrase: 'Comment ça va?', translation: 'How are you?' },
      { phrase: 'Où est la gare?', translation: 'Where is the train station?' }
    ]
  },

  de: {
    code: 'de',
    name: 'German',
    ttsVoice: 'de-DE-Wavenet-A',
    lessons: {
      easy: [
        { id: 'de-e-1', phrase: 'Hallo', translation: 'Hello' },
        { id: 'de-e-2', phrase: 'Guten Morgen', translation: 'Good morning' }
      ],
      medium: [
        { id: 'de-m-1', phrase: 'Wie geht es dir?', translation: 'How are you?' },
        { id: 'de-m-2', phrase: 'Wo ist der Bahnhof?', translation: 'Where is the train station?' }
      ],
      hard: [
        { id: 'de-h-1', phrase: 'Könnten Sie das bitte langsamer wiederholen?', translation: 'Could you please repeat that more slowly?' },
        { id: 'de-h-2', phrase: 'Ich möchte eine Reservierung für morgen vornehmen.', translation: 'I would like to make a reservation for tomorrow.' }
      ]
    },
    quizPool: [
      { phrase: 'Hallo', translation: 'Hello' },
      { phrase: 'Guten Morgen', translation: 'Good morning' },
      { phrase: 'Wie geht es dir?', translation: 'How are you?' },
      { phrase: 'Wo ist der Bahnhof?', translation: 'Where is the train station?' }
    ]
  }
};

export default DATASET;
