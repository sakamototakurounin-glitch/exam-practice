export type SubjectId = 'classical-mechanics' | 'linear-algebra' | 'calculus' | 'mathematical-physics';
export type Category = 'past' | 'exercise';

export interface Subject {
  id: SubjectId; name: string; summary: string;
  /** 過去問の一覧の下に出す参考の PDF。label はボタンの文字、file は public/pdfs/ からの相対パス */
  references?: SourcePdf[];
}

/**
 * 本文の1ブロック。
 * - 文字列: 文章。$...$ は行内数式、$$...$$ は別行数式、**...** は太字、
 *   [[判読不能]] / [[判読不能:補足]] は読めない箇所の明示。改行はそのまま改行になる。
 * - figure: public/figures/ からの相対パスの図。
 */
export type Block = string | { figure: string; alt: string; caption?: string };

export interface Answer {
  /** pdf = 元PDFにある解答、supplement = PDFに解答がなく後から作成したもの */
  source: 'pdf' | 'supplement';
  /** 解答（結論） */
  result?: Block[];
  /** 途中式 */
  steps?: Block[];
  /** 解説 */
  note?: Block[];
}

export interface Problem {
  /** セット内で一意。学習記録のキーになるため、公開後は変えない */
  id: string;
  /** 番号（大問1、(1)、問2.1 など）。元の「問題1」「問1」「1」は「大問1」にそろえる */
  label: string;
  topic?: string;
  /** 配点・出題日など、見出しに添える情報 */
  info?: string;
  /** 期末対策としての重要度。演習の大問だけに付く */
  stars?: 1 | 2;
  body: Block[];
  /** 問題に添えられた定理・基本事項。折りたたんで表示する */
  reference?: { title: string; body: Block[] };
  answer?: Answer;
  /** 小問。入れ子にできる */
  parts?: Problem[];
}

/** PDF の1ページ、またはその一部。top・bottom はページの上端からの % */
export interface PdfPart { page: number; top?: number; bottom?: number; label?: string }
export interface SourcePdf {
  label: string;
  /** public/pdfs/ からの相対パス */
  file: string;
  /** 開始ページ */
  page?: number;
  /** 表示する部分。なければ全ページ */
  parts?: PdfPart[];
}

interface SetBase {
  /** ファイル名から付く。全体で一意。学習記録のキーになるため、公開後は変えない */
  id: string;
  subject: SubjectId;
  title: string;
  /** 授業名（物理数学1B など） */
  course?: string;
  sources?: SourcePdf[];
  /** 全問に共通する前文・注意書き */
  preface?: Block[];
  problems: Problem[];
  sample?: boolean;
}
export interface PastSet extends SetBase { category: 'past'; /** 資料に年度がなければ省略 */ year?: number; /** 試験区分 */ exam: string }
export const EXERCISE_KINDS = ['宿題', '小テスト', '授業演習', '参考問題'] as const;
export type ExerciseKind = (typeof EXERCISE_KINDS)[number];
export interface ExerciseSet extends SetBase {
  category: 'exercise';
  kind: ExerciseKind;
  /** 内容（検索と、問題ページの見出しに使う） */
  unit?: string;
  /** 授業回（なければ省略） */
  session?: number;
}
export type ProblemSet = PastSet | ExerciseSet;

export interface Formula { name: string; tex: string; vars: [symbol: string, meaning: string][]; condition: string }
export interface FormulaUnit { unit: string; formulas: Formula[] }
