import { withBase } from '../components/withBase';

export type FaqAnswerPart = string | { text: string; href: string };

export interface FaqItem {
  id: string;
  question: string;
  answer: FaqAnswerPart[];
}

export const faqItems: FaqItem[] = [
  {
    id: 'faq-include-game',
    question: 'Does NXAevora include the game?',
    answer: [
      'No. NXAevora contains no game files. You must own the game and dump it yourself: decrypted RomFS, ExeFS and control.nacp, with the base game and the v1.1.1 update. Do not ask for game files and do not share them.',
    ],
  },
  {
    id: 'faq-play-now',
    question: 'Can I play it now?',
    answer: [
      'You can try a nightly build, but NXAevora is in alpha and has no stable release. Expect crashes and differences from the game. ',
      { text: 'Download', href: withBase('/download/') },
      ' has the build and the steps.',
    ],
  },
  {
    id: 'faq-emulator',
    question: 'How is this different from an emulator?',
    answer: [
      'The code of the game is recompiled ahead of time with ',
      { text: 'ScarletNX', href: 'https://github.com/scarletnx/ScarletNX' },
      ', a static recompiler, and runs with no emulation of the CPU. NXAevora adds the framework for native execution, runtime changes and patches to the game code.',
    ],
  },
  {
    id: 'faq-systems',
    question: 'Which systems are supported?',
    answer: [
      'Windows 11 x64, with a GPU that supports Vulkan 1.3. Linux x64 and macOS are planned.',
    ],
  },
  {
    id: 'faq-game-version',
    question: 'Which game version do I need?',
    answer: [
      'Version 1.1.1. Use the ExeFS of the v1.1.1 update and the RomFS with the update applied.',
    ],
  },
  {
    id: 'faq-ai',
    question: 'Is AI used to develop NXAevora?',
    answer: [
      'Yes, AI is the primary means of development. Human maintainers decide the direction of the project, verify that it works, review and approve the changes and manage the project.',
    ],
  },
  {
    id: 'faq-nintendo',
    question: 'Is NXAevora affiliated with Nintendo?',
    answer: [
      'No. NXAevora is an independent project. It is not affiliated with or endorsed by Nintendo, The Pokemon Company or Game Freak. See ',
      { text: 'Legal', href: withBase('/legal/') },
      '.',
    ],
  },
  {
    id: 'faq-help',
    question: 'How can I help?',
    answer: [
      'Report a bug with an ',
      { text: 'issue', href: 'https://github.com/nxaevora/NXAevora/issues/new/choose' },
      ', or send a ',
      { text: 'pull request', href: 'https://github.com/nxaevora/NXAevora/pulls' },
      '. Read ',
      { text: 'CONTRIBUTING', href: 'https://github.com/nxaevora/NXAevora/blob/main/CONTRIBUTING.md' },
      ' first.',
    ],
  },
];
