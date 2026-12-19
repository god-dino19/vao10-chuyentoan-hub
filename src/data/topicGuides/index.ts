import type { TopicEasyGuide } from './types';
import { TOPIC_GUIDES_BATCH_1 } from './batch1';
import { TOPIC_GUIDES_BATCH_2 } from './batch2';
import { TOPIC_GUIDES_BATCH_3 } from './batch3';
import { TOPIC_GUIDES_BATCH_4 } from './batch4';

export type {
  TopicEasyGuide,
  WorkedStep,
  FalseTriggerTrap,
  PracticeHintItem,
  LinkedLabRef,
} from './types';

export const TOPIC_GUIDES: Record<string, TopicEasyGuide> = {
  ...TOPIC_GUIDES_BATCH_1,
  ...TOPIC_GUIDES_BATCH_2,
  ...TOPIC_GUIDES_BATCH_3,
  ...TOPIC_GUIDES_BATCH_4,
};

export function getTopicGuide(topicId: string): TopicEasyGuide | null {
  return TOPIC_GUIDES[topicId] ?? null;
}

export const TOPIC_GUIDE_IDS = Object.keys(TOPIC_GUIDES);
