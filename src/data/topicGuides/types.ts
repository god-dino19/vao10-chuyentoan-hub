import type { LabId, TargetTrack } from '../../utils/studyEngine';

export interface WorkedStep {
  expr: string;        // Exact math expression / geometric statement (clean KaTeX)
  why: string;         // Plain Vietnamese: WHY do we do this exact step?
  warn?: string;       // Optional red/amber alert for common slip at this exact line
}

export interface FalseTriggerTrap {
  cue: string;
  whyTrap: string;
  doInstead: string;
}

export interface PracticeHintItem {
  problem: string;
  hint1: string;       // Hướng mở bài
  hint2: string;       // Bổ đề / phép đặt / kẻ thêm hình
  solution: string;    // Lời giải & barem chi tiết
  level: 'Sở HN' | 'Cận Chuyên' | 'KHTN';
}

export interface LinkedLabRef {
  labId: LabId;
  presetId: string;
  label: string;
}

export interface TopicEasyGuide {
  topicId: string;
  targetTrack: TargetTrack;
  intuition15s: string;       // 2-4 crisp sentences: intuitive picture / tiny-number example BEFORE formula
  whyFormulaWorks: string;    // 2-4 lines deriving/proving WHY the core rule is true (no blind memorization)
  triggers: string[];         // 3-5 concrete exam cues: "Đề cho X / hỏi Y → nghĩ tới Z"
  preconditions: string[];    // Mandatory checks BEFORE applying (ĐKXĐ, a>0, a≠0, vẽ đủ trường hợp...)
  falseTriggers: FalseTriggerTrap[];
  keyLemmas: string[];        // Core formulas / lemmas in crisp KaTeX
  workedExample: {
    title: string;
    problem: string;
    steps: WorkedStep[];      // 3-6 explicit zero-skip micro-steps
    finalCheck: string;       // Verification / ĐKXĐ / equality-case sanity check
  };
  rubricTraps: string[];      // 3-5 specific 0.25–0.5đ deduction traps unique to this topic
  examScaling: {
    soHaNoi: string;          // How Sở HN asks this & how to lock guaranteed points
    chuyenKhtn: string;       // How KHTN twists/hardens this for separator points
  };
  practiceHints: PracticeHintItem[];
  linkedLab?: LinkedLabRef;
}
