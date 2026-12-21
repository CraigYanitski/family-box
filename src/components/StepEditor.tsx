import type { Step, StepType } from '../utils/stepParsing'

type SectionType = 'ingredient' | 'instruction'

type SectionItem = Record<SectionType, string>

//interface SectionDict {
//  item: string
//  title: string
//  note: string
//}

const INGREDIENT_LABELS: SectionItem = {
  step: 'Ingredient',
  title: 'Section',
  note: 'Note',
}

const INSTRUCTION_LABELS: SectionItem = {
  step: 'Step',
  title: 'Section',
  note: 'Note',
}

const INGREDIENT_PLACEHOLDERS: SectionItem = {
  step: '1 tsp. salt',
  title: 'Base',
  note: 'Can substitute salt for sugar',
}

const INSTRUCTION_PLACEHOLDERS: SectionItem = {
  step: 'Preheat the oven to 350°F',
  title: 'Prep',
  note: 'Chill dough overnight',
}

const STEP_TITLE: Record<SectionType, string> = {
  ingredient: 'Ingredients',
  instruction: 'Instructions',
}

const STEP_LABELS: Record<SectionType, SectionItem> = {
  ingredient: INGREDIENT_LABELS,
  instruction: INSTRUCTION_LABELS,
}

const STEP_PLACEHOLDERS: Record<SectionType, SectionItem> = {
  ingredient: INGREDIENT_PLACEHOLDERS,
  instruction: INSTRUCTION_PLACEHOLDERS,
}

interface Props {
  label: SectionType
  lines: Step[]
  onChange: (index: number, line: Step) => void
  onAdd: () => void
  onRemove: (index: number) => void
}

export default function StepEditor({ label, lines, onChange, onAdd, onRemove }: Props) {
  return (
    <div className="field">
      <label>{STEP_TITLE[label]}</label>
      <div className="list-editor">
        {lines.map((line, i) => (
          <div className="step-editor-row" key={i}>
            <select
              className="step-editor-row__type"
              value={line.type}
              onChange={(e) => onChange(i, { type: e.target.value as StepType, text: line.text })}
            >
              {(Object.keys(STEP_LABELS[label]) as StepType[]).map((t) => (
                <option key={t} value={t}>
                  {STEP_LABELS[label][t]}
                </option>
              ))}
            </select>
            <textarea
              rows={line.type === 'step' ? 2 : 1}
              placeholder={STEP_PLACEHOLDERS[label][line.type]}
              value={line.text}
              onChange={(e) => onChange(i, { type: line.type, text: e.target.value })}
            />
            <button
              type="button"
              className="icon-btn"
              onClick={() => onRemove(i)}
              disabled={lines.length === 1}
              aria-label={`Remove ${label} ${i + 1}`}
            >
              ×
            </button>
          </div>
        ))}
      </div>
      <button type="button" className="btn btn--ghost" onClick={onAdd} style={{ alignSelf: 'flex-start' }}>
        + Add line
      </button>
    </div>
  )
}
